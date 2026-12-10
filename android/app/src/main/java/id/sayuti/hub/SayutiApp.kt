package id.sayuti.hub

import android.app.Application
import id.sayuti.hub.data.DownloadStore
import id.sayuti.hub.download.DownloadNotifications

class SayutiApp : Application() {

    override fun onCreate() {
        super.onCreate()
        DownloadStore.init(this)
        DownloadNotifications.ensureChannel(this)
    }
}
