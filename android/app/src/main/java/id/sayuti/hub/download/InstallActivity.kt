package id.sayuti.hub.download

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.os.Bundle
import id.sayuti.hub.util.ApkInstaller
import java.io.File

/**
 * Aktivitas transparan untuk membuka pemasang APK langsung dari notifikasi.
 * Android 12+ melarang "notification trampoline" ke service/receiver, jadi
 * pemasangan harus dibuka lewat Activity.
 */
class InstallActivity : Activity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        intent.getStringExtra(EXTRA_PATH)?.let { path ->
            ApkInstaller.open(this, File(path))
        }
        finish()
    }

    companion object {
        private const val EXTRA_PATH = "path"

        fun intent(context: Context, path: String): Intent =
            Intent(context, InstallActivity::class.java)
                .putExtra(EXTRA_PATH, path)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
    }
}
