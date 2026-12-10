package id.sayuti.hub.ui

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.Settings
import android.widget.Toast
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Download
import androidx.compose.material.icons.rounded.Favorite
import androidx.compose.material.icons.rounded.FavoriteBorder
import androidx.compose.material.icons.rounded.GridView
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material3.Badge
import androidx.compose.material3.BadgedBox
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import id.sayuti.hub.BuildConfig
import id.sayuti.hub.data.AppItem
import id.sayuti.hub.data.DownloadStatus
import id.sayuti.hub.data.DownloadStore
import id.sayuti.hub.data.DownloadTask
import id.sayuti.hub.data.DownloadedFile
import id.sayuti.hub.data.ThemeMode
import id.sayuti.hub.ui.screens.CatalogScreen
import id.sayuti.hub.ui.screens.DetailScreen
import id.sayuti.hub.ui.screens.DownloadsScreen
import id.sayuti.hub.ui.screens.FavoritesScreen
import id.sayuti.hub.ui.screens.SettingsScreen
import id.sayuti.hub.util.ApkInstaller
import kotlinx.coroutines.launch

private enum class Tab(val label: String, val icon: ImageVector) {
    CATALOG("Katalog", Icons.Rounded.GridView),
    FAVORITES("Favorit", Icons.Rounded.FavoriteBorder),
    DOWNLOADS("Unduhan", Icons.Rounded.Download),
    SETTINGS("Pengaturan", Icons.Rounded.Settings)
}

@Composable
fun AppRoot(viewModel: MainViewModel) {
    val context = LocalContext.current
    val state by viewModel.state.collectAsStateWithLifecycle()
    val favorites by viewModel.favorites.collectAsStateWithLifecycle()
    val themeMode by viewModel.themeMode.collectAsStateWithLifecycle()
    val downloads by DownloadStore.active.collectAsStateWithLifecycle()
    val completed by DownloadStore.completed.collectAsStateWithLifecycle()

    var tabName by rememberSaveable { mutableStateOf(Tab.CATALOG.name) }
    var detailId by rememberSaveable { mutableStateOf(-1L) }
    val snackbarHost = remember { SnackbarHostState() }
    val scope = rememberCoroutineScope()

    fun notify(text: String) {
        scope.launch {
            snackbarHost.currentSnackbarData?.dismiss()
            snackbarHost.showSnackbar(text)
        }
    }

    fun toggleFavorite(appId: Long) {
        val added = viewModel.toggleFavorite(appId)
        notify(if (added) "Ditambahkan ke favorit" else "Dihapus dari favorit")
    }

    val detailApp = state.apps.firstOrNull { it.id == detailId }
    if (detailApp != null) {
        BackHandler { detailId = -1L }
        val task = downloads[detailApp.id.toString()]
        val downloaded = completed.firstOrNull { it.appId == detailApp.id }
        val related = remember(detailApp.id, state.apps) {
            state.apps
                .filter { it.id != detailApp.id }
                .sortedByDescending { it.category == detailApp.category }
                .take(6)
        }
        DetailScreen(
            app = detailApp,
            isFavorite = detailApp.id in favorites,
            task = task,
            downloaded = downloaded,
            related = related,
            onBack = { detailId = -1L },
            onToggleFavorite = { toggleFavorite(detailApp.id) },
            onDownload = {
                if (detailApp.downloadable) {
                    viewModel.download(detailApp)
                    notify("Mulai mengunduh ${detailApp.title}")
                } else {
                    notify("Tautan unduhan belum tersedia")
                }
            },
            onCancelDownload = { viewModel.cancelDownload(detailApp.id) },
            onInstall = { file -> ApkInstaller.open(context, file) },
            onOpenApp = { id -> detailId = id },
            onShare = { shareApp(context, detailApp) },
            onOpenWeb = { openUrl(context, detailApp.webUrl) },
            onOpenDownloadInBrowser = {
                openUrl(context, detailApp.apkUrl ?: detailApp.webUrl)
            }
        )
        return
    }

    BackHandler(enabled = tabName != Tab.CATALOG.name) {
        tabName = Tab.CATALOG.name
    }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        snackbarHost = { SnackbarHost(snackbarHost) },
        bottomBar = {
            NavigationBar(containerColor = MaterialTheme.colorScheme.surface) {
                Tab.entries.forEach { item ->
                    val selected = tabName == item.name
                    val activeCount = downloads.values.count {
                        it.status == DownloadStatus.RUNNING || it.status == DownloadStatus.QUEUED
                    }
                    val badgeCount = when (item) {
                        Tab.FAVORITES -> favorites.size
                        Tab.DOWNLOADS -> activeCount
                        else -> 0
                    }
                    NavigationBarItem(
                        selected = selected,
                        onClick = { tabName = item.name },
                        icon = {
                            BadgedBox(
                                badge = {
                                    if (badgeCount > 0) {
                                        Badge { Text(badgeCount.toString()) }
                                    }
                                }
                            ) {
                                Icon(
                                    imageVector = if (item == Tab.FAVORITES && favorites.isNotEmpty()) {
                                        Icons.Rounded.Favorite
                                    } else {
                                        item.icon
                                    },
                                    contentDescription = item.label
                                )
                            }
                        },
                        label = { Text(item.label) }
                    )
                }
            }
        }
    ) { innerPadding ->
        Box(
            Modifier
                .fillMaxSize()
                .padding(bottom = innerPadding.calculateBottomPadding())
        ) {
            when (Tab.valueOf(tabName)) {
                Tab.CATALOG -> CatalogScreen(
                    state = state,
                    favorites = favorites,
                    onRefresh = { viewModel.refresh() },
                    onOpenApp = { detailId = it },
                    onToggleFavorite = { toggleFavorite(it) }
                )

                Tab.FAVORITES -> FavoritesScreen(
                    apps = state.apps,
                    favorites = favorites,
                    onOpenApp = { detailId = it },
                    onToggleFavorite = { toggleFavorite(it) },
                    onExplore = { tabName = Tab.CATALOG.name }
                )

                Tab.DOWNLOADS -> DownloadsScreen(
                    tasks = remember(downloads) { sortTasks(downloads) },
                    completed = completed,
                    onCancel = { viewModel.cancelDownload(it) },
                    onDismiss = { viewModel.dismissDownload(it) },
                    onInstall = { file -> ApkInstaller.open(context, file.file) },
                    onDelete = {
                        viewModel.deleteDownload(it)
                        notify("Unduhan dihapus")
                    }
                )

                Tab.SETTINGS -> SettingsScreen(
                    themeMode = themeMode,
                    updatedAt = state.updatedAt,
                    refreshing = state.refreshing,
                    appVersion = BuildConfig.VERSION_NAME,
                    onThemeChange = { viewModel.setTheme(it) },
                    onRefresh = { viewModel.refresh() },
                    onOpenWeb = { openUrl(context, "https://sayuti.my.id") },
                    onOpenGithub = { openUrl(context, "https://github.com/sayut303-dot/sayuti.my.id") },
                    onShareApp = { shareSite(context) },
                    onOpenInstallSettings = { openInstallSettings(context) }
                )
            }
        }
    }
}

private fun sortTasks(downloads: Map<String, DownloadTask>): List<DownloadTask> =
    downloads.values.sortedWith(
        compareBy<DownloadTask> {
            if (it.status == DownloadStatus.RUNNING || it.status == DownloadStatus.QUEUED) 0 else 1
        }.thenBy { it.title.lowercase() }
    )

private fun shareApp(context: Context, app: AppItem) {
    val intent = Intent(Intent.ACTION_SEND).apply {
        type = "text/plain"
        putExtra(Intent.EXTRA_SUBJECT, app.title)
        putExtra(
            Intent.EXTRA_TEXT,
            "${app.title} — ${app.shortDesc}\n\nUnduh di ${app.shareUrl}"
        )
    }
    context.startActivity(Intent.createChooser(intent, "Bagikan ${app.title}"))
}

private fun shareSite(context: Context) {
    val intent = Intent(Intent.ACTION_SEND).apply {
        type = "text/plain"
        putExtra(Intent.EXTRA_SUBJECT, "SayutiHub")
        putExtra(
            Intent.EXTRA_TEXT,
            "SayutiHub — katalog APK Android & tools Windows pilihan.\nhttps://sayuti.my.id"
        )
    }
    context.startActivity(Intent.createChooser(intent, "Bagikan SayutiHub"))
}

private fun openUrl(context: Context, url: String) {
    runCatching {
        context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
    }.onFailure {
        Toast.makeText(context, "Tidak bisa membuka tautan.", Toast.LENGTH_SHORT).show()
    }
}

private fun openInstallSettings(context: Context) {
    runCatching {
        context.startActivity(
            Intent(
                Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                Uri.parse("package:${context.packageName}")
            ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        )
    }.onFailure {
        Toast.makeText(context, "Pengaturan izin tidak tersedia.", Toast.LENGTH_SHORT).show()
    }
}
