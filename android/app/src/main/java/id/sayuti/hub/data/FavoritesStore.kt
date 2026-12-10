package id.sayuti.hub.data

import android.content.Context
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class FavoritesStore(context: Context) {

    private val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    private val _ids = MutableStateFlow(
        prefs.getStringSet(KEY_IDS, emptySet())
            .orEmpty()
            .mapNotNull { it.toLongOrNull() }
            .toSet()
    )
    val ids: StateFlow<Set<Long>> = _ids.asStateFlow()

    fun toggle(appId: Long): Boolean {
        val next = _ids.value.toMutableSet()
        val added = if (next.contains(appId)) {
            next.remove(appId)
            false
        } else {
            next.add(appId)
            true
        }
        _ids.value = next
        prefs.edit().putStringSet(KEY_IDS, next.map { it.toString() }.toSet()).apply()
        return added
    }

    fun contains(appId: Long): Boolean = appId in _ids.value

    private companion object {
        const val PREFS = "favorites"
        const val KEY_IDS = "ids"
    }
}
