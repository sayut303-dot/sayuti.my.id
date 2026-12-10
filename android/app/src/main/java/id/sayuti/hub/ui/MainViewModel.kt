package id.sayuti.hub.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import id.sayuti.hub.data.AppItem
import id.sayuti.hub.data.CatalogRepository
import id.sayuti.hub.data.DownloadStore
import id.sayuti.hub.data.FavoritesStore
import id.sayuti.hub.data.ThemeMode
import id.sayuti.hub.data.ThemeStore
import id.sayuti.hub.download.DownloadService
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class CatalogUiState(
    val loading: Boolean = true,
    val refreshing: Boolean = false,
    val apps: List<AppItem> = emptyList(),
    val error: String? = null,
    val updatedAt: Long? = null
)

class MainViewModel(application: Application) : AndroidViewModel(application) {

    private val repository = CatalogRepository(application)
    private val favoritesStore = FavoritesStore(application)
    private val themeStore = ThemeStore(application)

    private val _state = MutableStateFlow(CatalogUiState())
    val state: StateFlow<CatalogUiState> = _state.asStateFlow()

    val favorites: StateFlow<Set<Long>> = favoritesStore.ids
    val themeMode: StateFlow<ThemeMode> = themeStore.mode

    init {
        DownloadStore.init(application)
        DownloadStore.pruneMissing()
        repository.loadLocal()?.let { local ->
            _state.value = CatalogUiState(
                loading = false,
                apps = local,
                updatedAt = repository.cacheUpdatedAt()
            )
        }
        refresh(silent = true)
    }

    fun refresh(silent: Boolean = false) {
        if (_state.value.refreshing) return
        viewModelScope.launch {
            _state.update {
                it.copy(
                    refreshing = true,
                    loading = it.apps.isEmpty(),
                    error = if (it.apps.isEmpty()) null else it.error
                )
            }
            repository.loadRemote()
                .onSuccess { apps ->
                    _state.update {
                        it.copy(
                            apps = apps.sortedByDescending { app -> app.downloads },
                            loading = false,
                            refreshing = false,
                            error = null,
                            updatedAt = System.currentTimeMillis()
                        )
                    }
                }
                .onFailure { failure ->
                    _state.update {
                        it.copy(
                            loading = false,
                            refreshing = false,
                            error = if (it.apps.isEmpty()) {
                                failure.message ?: "Gagal memuat katalog"
                            } else {
                                null
                            }
                        )
                    }
                }
        }
    }

    fun toggleFavorite(appId: Long): Boolean = favoritesStore.toggle(appId)

    fun setTheme(mode: ThemeMode) = themeStore.set(mode)

    fun download(app: AppItem) {
        val url = app.apkUrl ?: return
        DownloadService.start(getApplication(), app.id, app.title, url, app.fileName)
    }

    fun cancelDownload(appId: Long) {
        DownloadService.cancel(getApplication(), appId)
    }

    fun dismissDownload(appId: Long) {
        DownloadStore.removeActive(appId)
    }

    fun deleteDownload(appId: Long) {
        DownloadStore.removeCompleted(appId)
    }
}
