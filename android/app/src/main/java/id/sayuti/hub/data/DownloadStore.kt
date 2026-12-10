package id.sayuti.hub.data

import android.content.Context
import android.content.SharedPreferences
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

enum class DownloadStatus {
    QUEUED, RUNNING, COMPLETED, FAILED, CANCELED
}

data class DownloadTask(
    val appId: Long,
    val title: String,
    val url: String,
    val fileName: String,
    val status: DownloadStatus,
    val bytes: Long = 0L,
    val total: Long = -1L,
    val error: String? = null
) {
    val progress: Int
        get() = if (total > 0L) ((bytes * 100L) / total).toInt().coerceIn(0, 100) else 0
}

data class DownloadedFile(
    val appId: Long,
    val title: String,
    val fileName: String,
    val path: String,
    val size: Long,
    val time: Long
) {
    val file: File get() = File(path)
}

object DownloadStore {

    private lateinit var prefs: SharedPreferences

    private val _active = MutableStateFlow<Map<String, DownloadTask>>(emptyMap())
    val active: StateFlow<Map<String, DownloadTask>> = _active.asStateFlow()

    private val _completed = MutableStateFlow<List<DownloadedFile>>(emptyList())
    val completed: StateFlow<List<DownloadedFile>> = _completed.asStateFlow()

    fun init(context: Context) {
        if (::prefs.isInitialized) return
        prefs = context.applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
        _completed.value = readCompleted()
    }

    fun task(appId: Long): DownloadTask? = _active.value[appId.toString()]

    fun update(task: DownloadTask) {
        _active.update { it + (task.appId.toString() to task) }
    }

    fun removeActive(appId: Long) {
        _active.update { it - appId.toString() }
    }

    fun completedFor(appId: Long): DownloadedFile? = _completed.value.firstOrNull { it.appId == appId }

    fun addCompleted(file: DownloadedFile) {
        val next = (_completed.value.filterNot { it.appId == file.appId } + file)
            .sortedByDescending { it.time }
        _completed.value = next
        persistCompleted(next)
    }

    fun removeCompleted(appId: Long, deleteFile: Boolean = true) {
        val target = _completed.value.firstOrNull { it.appId == appId }
        if (deleteFile && target != null) runCatching { target.file.delete() }
        val next = _completed.value.filterNot { it.appId == appId }
        _completed.value = next
        persistCompleted(next)
    }

    fun pruneMissing() {
        val existing = _completed.value.filter { it.file.exists() }
        if (existing.size != _completed.value.size) {
            _completed.value = existing
            persistCompleted(existing)
        }
    }

    private fun readCompleted(): List<DownloadedFile> {
        if (!::prefs.isInitialized) return emptyList()
        val raw = prefs.getString(KEY_COMPLETED, "[]") ?: "[]"
        return runCatching {
            val array = JSONArray(raw)
            (0 until array.length()).mapNotNull { index ->
                val item = array.optJSONObject(index) ?: return@mapNotNull null
                DownloadedFile(
                    appId = item.optLong("appId"),
                    title = item.optString("title"),
                    fileName = item.optString("fileName"),
                    path = item.optString("path"),
                    size = item.optLong("size"),
                    time = item.optLong("time")
                )
            }
        }.getOrDefault(emptyList())
    }

    private fun persistCompleted(files: List<DownloadedFile>) {
        val array = JSONArray()
        files.forEach { file ->
            array.put(
                JSONObject()
                    .put("appId", file.appId)
                    .put("title", file.title)
                    .put("fileName", file.fileName)
                    .put("path", file.path)
                    .put("size", file.size)
                    .put("time", file.time)
            )
        }
        prefs.edit().putString(KEY_COMPLETED, array.toString()).apply()
    }

    private const val PREFS = "downloads"
    private const val KEY_COMPLETED = "completed"
}
