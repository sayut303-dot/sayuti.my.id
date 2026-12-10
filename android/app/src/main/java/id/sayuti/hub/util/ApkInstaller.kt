package id.sayuti.hub.util

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.Settings
import android.widget.Toast
import androidx.core.content.FileProvider
import java.io.File
import java.util.Locale

object ApkInstaller {

    fun install(context: Context, file: File) {
        if (!file.exists()) {
            Toast.makeText(context, "File tidak ditemukan. Silakan unduh ulang.", Toast.LENGTH_LONG).show()
            return
        }

        if (!context.packageManager.canRequestPackageInstalls()) {
            Toast.makeText(
                context,
                "Izinkan SayutiHub memasang aplikasi, lalu coba lagi.",
                Toast.LENGTH_LONG
            ).show()
            val settings = Intent(
                Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                Uri.parse("package:${context.packageName}")
            ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            runCatching { context.startActivity(settings) }
            return
        }

        runCatching {
            val uri = fileUri(context, file)
            val intent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(uri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
        }.onFailure {
            Toast.makeText(context, "Tidak bisa membuka pemasang APK.", Toast.LENGTH_LONG).show()
        }
    }

    /** APK dipasang; format lain (mis. ZIP) dibuka dengan aplikasi yang sesuai. */
    fun open(context: Context, file: File) {
        if (file.name.endsWith(".apk", ignoreCase = true)) {
            install(context, file)
            return
        }
        if (!file.exists()) {
            Toast.makeText(context, "File tidak ditemukan. Silakan unduh ulang.", Toast.LENGTH_LONG).show()
            return
        }
        val mime = when (file.extension.lowercase(Locale.US)) {
            "zip" -> "application/zip"
            "apk" -> "application/vnd.android.package-archive"
            else -> "*/*"
        }
        runCatching {
            val intent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(fileUri(context, file), mime)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            context.startActivity(intent)
        }.onFailure {
            Toast.makeText(context, "Tidak ada aplikasi untuk membuka file ini.", Toast.LENGTH_LONG).show()
        }
    }

    private fun fileUri(context: Context, file: File): Uri =
        FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", file)
}
