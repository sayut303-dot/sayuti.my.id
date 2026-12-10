package id.sayuti.hub.download

import android.app.Service
import android.content.Context
import android.content.Intent
import android.os.Environment
import android.os.IBinder
import androidx.core.content.ContextCompat
import id.sayuti.hub.data.DownloadStatus
import id.sayuti.hub.data.DownloadStore
import id.sayuti.hub.data.DownloadTask
import id.sayuti.hub.data.DownloadedFile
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
import java.io.File
import java.net.HttpURLConnection
import java.net.URL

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
                val failed = initial.copy(
                    status = DownloadStatus.FAILED,
                    error = failure.message ?: "Unduhan gagal"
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
        val directory = File(getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "apk")
            .apply { mkdirs() }
        val safeName = task.fileName
            .replace(Regex("[\\\\/:*?\"<>|]"), "_")
            .ifBlank { "aplikasi.apk" }
        val target = File(directory, safeName)
        val temp = File(directory, "$safeName.part")
        if (temp.exists()) temp.delete()

        var connection: HttpURLConnection? = null
        try {
            var url = URL(task.url)
            var redirects = 0
            while (true) {
                ensureActive()
                val conn = (url.openConnection() as HttpURLConnection).apply {
                    connectTimeout = 20_000
                    readTimeout = 30_000
                    instanceFollowRedirects = false
                    setRequestProperty("User-Agent", "SayutiHub-Android/1.0")
                    setRequestProperty("Accept", "*/*")
                }
                connection = conn
                val code = conn.responseCode
                if (code in 300..399) {
                    val location = conn.getHeaderField("Location")
                        ?: error("Server mengalihkan tanpa lokasi")
                    conn.disconnect()
                    url = URL(url, location)
                    if (++redirects > 5) error("Terlalu banyak pengalihan")
                    continue
                }
                if (code !in 200..299) error("Server merespons HTTP $code")
                break
            }

            val active = connection ?: error("Koneksi tidak tersedia")
            val total = active.contentLengthLong
            onProgress(0L, total)
            active.inputStream.use { input ->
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
                    onProgress(bytes, total)
                }
            }

            if (target.exists()) target.delete()
            if (!temp.renameTo(target)) {
                temp.copyTo(target, overwrite = true)
                temp.delete()
            }
            target
        } finally {
            connection?.disconnect()
        }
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
