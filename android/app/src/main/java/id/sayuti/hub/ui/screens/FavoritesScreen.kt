package id.sayuti.hub.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import id.sayuti.hub.data.AppItem
import id.sayuti.hub.ui.components.AppCard
import id.sayuti.hub.ui.components.EmptyState
import id.sayuti.hub.ui.components.ScreenHeader

@Composable
fun FavoritesScreen(
    apps: List<AppItem>,
    favorites: Set<Long>,
    onOpenApp: (Long) -> Unit,
    onToggleFavorite: (Long) -> Unit,
    onExplore: () -> Unit
) {
    val items = remember(apps, favorites) { apps.filter { it.id in favorites } }
    Column(Modifier.fillMaxSize().statusBarsPadding()) {
        ScreenHeader(
            title = "Favorit",
            subtitle = "${items.size} aplikasi tersimpan"
        )

        if (items.isEmpty()) {
            Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                EmptyState(
                    title = "Belum ada favorit",
                    message = "Ketuk ikon hati pada aplikasi untuk menyimpannya di sini.",
                    actionLabel = "Jelajahi katalog",
                    onAction = onExplore
                )
            }
        } else {
            LazyVerticalGrid(
                columns = GridCells.Adaptive(minSize = 158.dp),
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 8.dp, bottom = 24.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                items(items, key = { it.id }) { app ->
                    AppCard(
                        app = app,
                        isFavorite = app.id in favorites,
                        onClick = { onOpenApp(app.id) },
                        onToggleFavorite = { onToggleFavorite(app.id) }
                    )
                }
            }
        }
    }
}
