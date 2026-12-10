package id.sayuti.hub.download

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import androidx.core.app.NotificationCompat
import id.sayuti.hub.MainActivity
import id.sayuti.hub.R
import id.sayuti.hub.data.DownloadTask
import id.sayuti.hub.util.formatBytes
import java.io.File

object DownloadNotifications {

    const val CHANNEL_ID = "downloads"
    private const val PROGRESS_NOTIFICATION_ID = 7001

    fun ensureChannel(context: Context) {
        val manager = context.getSystemService(NotificationManager::class.java) ?: return
        if (manager.getNotificationChannel(CHANNEL_ID) != null) return
        val channel = NotificationChannel(
            CHANNEL_ID,
            context.getString(R.string.download_channel_name),
            NotificationManager.IMPORTANCE_LOW
        ).apply {
            description = context.getString(R.string.download_channel_desc)
            setShowBadge(false)
        }
        manager.createNotificationChannel(channel)
    }

    fun buildPreparing(context: Context, title: String): Notification =
        baseBuilder(context)
            .setContentTitle("Menyiapkan unduhan")
            .setContentText(title)
            .setProgress(0, 0, true)
            .setOngoing(true)
            .build()

    fun buildProgress(context: Context, task: DownloadTask, runningCount: Int): Notification {
        val indeterminate = task.total <= 0L
        val percent = task.progress
        val detail = if (indeterminate) {
            "Mengunduh… ${formatBytes(task.bytes)}"
        } else {
            "$percent% • ${formatBytes(task.bytes)} / ${formatBytes(task.total)}"
        }
        val text = if (runningCount > 1) "$detail • $runningCount unduhan aktif" else detail
        val cancelIntent = PendingIntent.getService(
            context,
            task.appId.toInt(),
            DownloadService.cancelIntent(context, task.appId),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        return baseBuilder(context)
            .setContentTitle(task.title)
            .setContentText(text)
            .setProgress(100, percent, indeterminate)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .addAction(0, "Batal", cancelIntent)
            .setContentIntent(openAppIntent(context))
            .build()
    }

    fun notifyCompleted(context: Context, task: DownloadTask, file: File) {
        val installIntent = PendingIntent.getActivity(
            context,
            task.appId.toInt(),
            InstallActivity.intent(context, file.absolutePath),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val notification = baseBuilder(context)
            .setContentTitle(task.title)
            .setContentText("Unduhan selesai — ketuk untuk membuka")
            .setSmallIcon(R.drawable.ic_stat_download)
            .setAutoCancel(true)
            .setContentIntent(installIntent)
            .addAction(0, "Buka", installIntent)
            .build()
        val manager = context.getSystemService(NotificationManager::class.java) ?: return
        manager.notify(completedNotificationId(task.appId), notification)
    }

    fun notifyFailed(context: Context, task: DownloadTask) {
        val notification = baseBuilder(context)
            .setContentTitle(task.title)
            .setContentText(task.error ?: "Unduhan gagal")
            .setAutoCancel(true)
            .setContentIntent(openAppIntent(context))
            .build()
        val manager = context.getSystemService(NotificationManager::class.java) ?: return
        manager.notify(completedNotificationId(task.appId), notification)
    }

    fun updateProgress(context: Context, task: DownloadTask, runningCount: Int) {
        val manager = context.getSystemService(NotificationManager::class.java) ?: return
        manager.notify(PROGRESS_NOTIFICATION_ID, buildProgress(context, task, runningCount))
    }

    private fun baseBuilder(context: Context): NotificationCompat.Builder =
        NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_stat_download)
            .setColor(0xFF6366F1.toInt())
            .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE)

    private fun openAppIntent(context: Context): PendingIntent {
        val intent = Intent(context, MainActivity::class.java)
            .addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP)
        return PendingIntent.getActivity(
            context,
            0,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }

    private fun completedNotificationId(appId: Long): Int = 9000 + (appId % 100_000).toInt()
}
