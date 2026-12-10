package id.sayuti.hub.download

import android.app.Service
import android.content.Context
import android.content.Intent
import android.os.Environment
import android.os.IBinder
import android.util.Log
import androidx.core.content.ContextCompat
import id.sayuti.hub.data.DownloadStatus
import id.sayuti.hub.data.DownloadStore
import id.sayuti.hub.data.DownloadTask
import id.sayuti.hub.data.DownloadedFile
import id.sayuti.hub.data.HttpClients
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.ensureActive
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import okhttp3.Request
import java.io.File
import java.io.FileNotFoundException
import java.net.SocketTimeoutException
import java.net.UnknownHostException
import javax.net.ssl.SSLException

class DownloadService : Service() {

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)
    private val jobs = mutableMapOf<Long, Job>()
    private var foregroundStarted = false
    private var lastNotificationAt = 0L

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_START -> handleStart(intent)
            ACTION_CANCEL -> handleCancel(intent)
        }
        return START_NOT_STICKY
    }

    private fun handleStart(intent: Intent) {
        val appId = intent.getLongExtra(EXTRA_APP_ID, -1L)
        val url = intent.getStringExtra(EXTRA_URL)
        if (appId <= 0L || url.isNullOrBlank()) {
            stopIfIdle()
            return
        }
        if (jobs.containsKey(appId)) return

        val title = intent.getStringExtra(EXTRA_TITLE) ?: "Aplikasi"
        val fileName = intent.getStringExtra(EXTRA_FILE_NAME) ?: "aplikasi.apk"

        if (!foregroundStarted) {
            runCatching {
                startForeground(FOREGROUND_ID, DownloadNotifications.buildPreparing(this, title))
            }
            foregroundStarted = true
        }

        val initial = DownloadTask(
            appId = appId,
            title = title,
            url = url,
            fileName = fileName,
            status = DownloadStatus.QUEUED
        )
        DownloadStore.update(initial)
        updateForegroundNotification()

        val job = scope.launch {
            try {
                DownloadStore.update(initial.copy(status = DownloadStatus.RUNNING))
                val file = download(initial) { bytes, total ->
                    DownloadStore.update(
                        initial.copy(
                            status = DownloadStatus.RUNNING,
                            bytes = bytes,
                            total = total
                        )
                    )
                    maybeUpdateNotification()
                }
                DownloadStore.removeActive(appId)
                val completed = DownloadedFile(
                    appId = appId,
                    title = title,
                    fileName = file.name,
                    path = file.absolutePath,
                    size = file.length(),
                    time = System.currentTimeMillis()
                )
                DownloadStore.addCompleted(completed)
                DownloadNotifications.notifyCompleted(this@DownloadService, initial, file)
            } catch (canceled: CancellationException) {
                DownloadStore.removeActive(appId)
                throw canceled
            } catch (failure: Throwable) {
                Log.w(TAG, "Unduhan ${initial.url} gagal", failure)
                val failed = initial.copy(
                    status = DownloadStatus.FAILED,
                    error = errorMessage(failure)
                )
                DownloadStore.update(failed)
                DownloadNotifications.notifyFailed(this@DownloadService, failed)
            } finally {
                jobs.remove(appId)
                updateForegroundNotification()
                stopIfIdle()
            }
        }
        jobs[appId] = job
    }

    private fun handleCancel(intent: Intent) {
        val appId = intent.getLongExtra(EXTRA_APP_ID, -1L)
        if (appId <= 0L) return
        jobs.remove(appId)?.cancel()
        DownloadStore.removeActive(appId)
        updateForegroundNotification()
        stopIfIdle()
    }

    private suspend fun download(
        task: DownloadTask,
        onProgress: (Long, Long) -> Unit
    ): File = withContext(Dispatchers.IO) {
        val directory = downloadDirectory()
        val safeName = task.fileName
            .replace(Regex("[\\\\/:*?\"<>|]"), "_")
            .ifBlank { "aplikasi.apk" }
        val target = File(directory, safeName)
        val temp = File(directory, "$safeName.part")
        if (temp.exists()) temp.delete()

        var moved = false
        try {
            val request = Request.Builder()
                .url(task.url)
                .header("User-Agent", HttpClients.USER_AGENT)
                .header("Accept", "*/*")
                .build()
            HttpClients.client.newCall(request).execute().use { response ->
                if (!response.isSuccessful) {
                    error("Server merespons HTTP ${response.code}")
                }
                val contentType = response.header("Content-Type").orEmpty()
                if (contentType.startsWith("text/html", ignoreCase = true)) {
                    error("Server mengembalikan halaman web, bukan berkas.")
                }
                val body = response.body ?: error("Server mengirim respons kosong")
                val total = body.contentLength()
                onProgress(0L, total)
                body.byteStream().use { input ->
                    temp.outputStream().use { output ->
                        val buffer = ByteArray(64 * 1024)
                        var bytes = 0L
                        var lastUpdate = 0L
                        while (isActive) {
                            val read = input.read(buffer)
                            if (read < 0) break
                            output.write(buffer, 0, read)
                            bytes += read
                            val now = System.currentTimeMillis()
                            if (now - lastUpdate >= 250L) {
                                lastUpdate = now
                                onProgress(bytes, total)
                            }
                        }
                        ensureActive()
                        onProgress(bytes, total)
                        if (total > 0L && bytes != total) {
                            error("Unduhan terputus (${bytes} dari ${total} byte)")
                        }
                    }
                }
            }

            ensureActive()
            if (target.exists()) target.delete()
            if (!temp.renameTo(target)) {
                temp.copyTo(target, overwrite = true)
                temp.delete()
            }
            moved = true
            target
        } finally {
            if (!moved) temp.delete()
        }
    }

    private fun downloadDirectory(): File {
        val external = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS)
        if (external != null) {
            val preferred = File(external, "apk")
            if ((preferred.exists() || preferred.mkdirs()) && preferred.canWrite()) {
                return preferred
            }
        }
        return File(filesDir, "downloads/apk").apply { mkdirs() }
    }

    private fun errorMessage(failure: Throwable): String = when (failure) {
        is UnknownHostException ->
            "Tidak bisa menemukan server. Periksa koneksi internet atau coba jaringan lain."
        is SocketTimeoutException ->
            "Koneksi ke server terlalu lama. Coba lagi."
        is SSLException ->
            "Koneksi aman ke server gagal. Coba lagi."
        is FileNotFoundException ->
            "Tidak bisa menyimpan file. Periksa ruang penyimpanan."
        else -> failure.message ?: "Unduhan gagal"
    }

    private fun maybeUpdateNotification() {
        val now = System.currentTimeMillis()
        if (now - lastNotificationAt < 750L) return
        lastNotificationAt = now
        updateForegroundNotification()
    }

    private fun updateForegroundNotification() {
        if (!foregroundStarted) return
        val tasks = DownloadStore.active.value.values
        val running = tasks.firstOrNull { it.status == DownloadStatus.RUNNING }
            ?: tasks.firstOrNull { it.status == DownloadStatus.QUEUED }
        if (running == null) {
            stopForeground(Service.STOP_FOREGROUND_REMOVE)
            foregroundStarted = false
            lastNotificationAt = 0L
            stopIfIdle()
            return
        }
        val runningCount = tasks.count { it.status == DownloadStatus.RUNNING }
        DownloadNotifications.updateProgress(this, running, runningCount)
    }

    private fun stopIfIdle() {
        if (jobs.isNotEmpty()) return
        if (foregroundStarted) {
            stopForeground(Service.STOP_FOREGROUND_REMOVE)
            foregroundStarted = false
        }
        stopSelf()
    }

    override fun onDestroy() {
        scope.cancel()
        super.onDestroy()
    }

    companion object {
        private const val TAG = "SayutiHub"
        private const val ACTION_START = "id.sayuti.hub.action.DOWNLOAD_START"
        private const val ACTION_CANCEL = "id.sayuti.hub.action.DOWNLOAD_CANCEL"
        private const val EXTRA_APP_ID = "app_id"
        private const val EXTRA_TITLE = "title"
        private const val EXTRA_URL = "url"
        private const val EXTRA_FILE_NAME = "file_name"
        private const val FOREGROUND_ID = 7001

        fun start(context: Context, appId: Long, title: String, url: String, fileName: String) {
            val intent = Intent(context, DownloadService::class.java).apply {
                action = ACTION_START
                putExtra(EXTRA_APP_ID, appId)
                putExtra(EXTRA_TITLE, title)
                putExtra(EXTRA_URL, url)
                putExtra(EXTRA_FILE_NAME, fileName)
            }
            ContextCompat.startForegroundService(context, intent)
        }

        fun cancel(context: Context, appId: Long) {
            context.startService(cancelIntent(context, appId))
        }

        fun cancelIntent(context: Context, appId: Long): Intent =
            Intent(context, DownloadService::class.java).apply {
                action = ACTION_CANCEL
                putExtra(EXTRA_APP_ID, appId)
            }
    }
}
