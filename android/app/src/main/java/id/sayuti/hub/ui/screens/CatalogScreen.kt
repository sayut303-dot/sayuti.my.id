package id.sayuti.hub.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items as gridItems
import androidx.compose.foundation.lazy.items as rowItems
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Sort
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.GridView
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.pulltorefresh.PullToRefreshBox
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import id.sayuti.hub.data.AppItem
import id.sayuti.hub.ui.CatalogUiState
import id.sayuti.hub.ui.components.AppCard
import id.sayuti.hub.ui.components.EmptyState

enum class SortOption(val label: String, val comparator: Comparator<AppItem>) {
    POPULAR(
        "Terpopuler",
        compareByDescending<AppItem> { it.downloads }.thenBy { it.title.lowercase() }
    ),
    RATING(
        "Rating tertinggi",
        compareByDescending<AppItem> { it.rating }.thenByDescending { it.reviewCount }
    ),
    NAME("Nama A-Z", compareBy { it.title.lowercase() }),
    NEWEST("Terbaru", compareByDescending { it.id })
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun CatalogScreen(
    state: CatalogUiState,
    favorites: Set<Long>,
    onRefresh: () -> Unit,
    onOpenApp: (Long) -> Unit,
    onToggleFavorite: (Long) -> Unit
) {
    var query by rememberSaveable { mutableStateOf("") }
    var category by rememberSaveable { mutableStateOf("all") }
    var sortName by rememberSaveable { mutableStateOf(SortOption.POPULAR.name) }
    val sort = remember(sortName) { runCatching { SortOption.valueOf(sortName) }.getOrDefault(SortOption.POPULAR) }
    var sortMenuOpen by remember { mutableStateOf(false) }

    val categories = remember(state.apps) {
        listOf("all") + state.apps.map { it.category }.distinct().sortedBy { categoryRank(it) }
    }
    val filtered = remember(state.apps, query, category, sort) {
        val needle = query.trim()
        state.apps
            .asSequence()
            .filter { category == "all" || it.category == category }
            .filter {
                needle.isEmpty() ||
                    it.title.contains(needle, ignoreCase = true) ||
                    it.shortDesc.contains(needle, ignoreCase = true)
            }
            .sortedWith(sort.comparator)
            .toList()
    }

    Column(Modifier.fillMaxSize().statusBarsPadding()) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(start = 20.dp, end = 10.dp, top = 6.dp, bottom = 8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(42.dp)
                    .clip(RoundedCornerShape(13.dp))
                    .background(
                        Brush.linearGradient(
                            listOf(Color(0xFF6366F1), Color(0xFFA855F7))
                        )
                    ),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Rounded.GridView,
                    contentDescription = null,
                    tint = Color.White,
                    modifier = Modifier.size(22.dp)
                )
            }
            Column(
                modifier = Modifier
                    .weight(1f)
                    .padding(start = 12.dp)
            ) {
                Text(
                    text = "SayutiHub",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = "Katalog aplikasi pilihan",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            IconButton(onClick = onRefresh, enabled = !state.refreshing) {
                if (state.refreshing) {
                    CircularProgressIndicator(modifier = Modifier.size(20.dp), strokeWidth = 2.dp)
                } else {
                    Icon(Icons.Rounded.Refresh, contentDescription = "Muat ulang katalog")
                }
            }
        }

        OutlinedTextField(
            value = query,
            onValueChange = { query = it },
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp),
            placeholder = { Text("Cari aplikasi, tools, atau APK") },
            leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null) },
            trailingIcon = {
                if (query.isNotEmpty()) {
                    IconButton(onClick = { query = "" }) {
                        Icon(Icons.Rounded.Close, contentDescription = "Hapus pencarian")
                    }
                }
            },
            singleLine = true,
            shape = RoundedCornerShape(16.dp),
            colors = OutlinedTextFieldDefaults.colors(
                focusedContainerColor = MaterialTheme.colorScheme.surface,
                unfocusedContainerColor = MaterialTheme.colorScheme.surface
            )
        )

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(start = 20.dp, end = 10.dp, top = 10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            LazyRow(
                modifier = Modifier.weight(1f),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                rowItems(categories) { key ->
                    FilterChip(
                        selected = category == key,
                        onClick = { category = key },
                        label = { Text(categoryLabel(key)) }
                    )
                }
            }
            Box {
                IconButton(onClick = { sortMenuOpen = true }) {
                    Icon(Icons.AutoMirrored.Rounded.Sort, contentDescription = "Urutkan")
                }
                DropdownMenu(
                    expanded = sortMenuOpen,
                    onDismissRequest = { sortMenuOpen = false }
                ) {
                    SortOption.entries.forEach { option ->
                        DropdownMenuItem(
                            text = { Text(option.label) },
                            onClick = {
                                sortName = option.name
                                sortMenuOpen = false
                            },
                            trailingIcon = {
                                if (option == sort) {
                                    Text(
                                        text = "Aktif",
                                        style = MaterialTheme.typography.labelSmall,
                                        color = MaterialTheme.colorScheme.primary
                                    )
                                }
                            }
                        )
                    }
                }
            }
        }

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = when {
                    state.refreshing && state.apps.isNotEmpty() -> "Memperbarui katalog…"
                    else -> "${filtered.size} aplikasi"
                },
                style = MaterialTheme.typography.labelMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Spacer(Modifier.weight(1f))
            Text(
                text = sort.label,
                style = MaterialTheme.typography.labelMedium,
                color = MaterialTheme.colorScheme.primary
            )
        }

        PullToRefreshBox(
            isRefreshing = state.refreshing,
            onRefresh = onRefresh,
            modifier = Modifier.weight(1f)
        ) {
            when {
                state.loading && state.apps.isEmpty() -> {
                    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                        CircularProgressIndicator()
                    }
                }

                state.error != null && state.apps.isEmpty() -> {
                    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                        EmptyState(
                            title = "Katalog tidak bisa dimuat",
                            message = "Periksa koneksi internet, lalu coba lagi.\n${state.error}",
                            actionLabel = "Coba lagi",
                            onAction = onRefresh
                        )
                    }
                }

                filtered.isEmpty() -> {
                    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                        EmptyState(
                            title = "Tidak ada hasil",
                            message = if (query.isNotBlank()) {
                                "Tidak ada aplikasi yang cocok dengan \"${query.trim()}\"."
                            } else {
                                "Belum ada aplikasi di kategori ini."
                            },
                            actionLabel = if (query.isNotBlank() || category != "all") "Reset filter" else null,
                            onAction = {
                                query = ""
                                category = "all"
                            }
                        )
                    }
                }

                else -> {
                    LazyVerticalGrid(
                        columns = GridCells.Adaptive(minSize = 158.dp),
                        modifier = Modifier.fillMaxSize(),
                        contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 4.dp, bottom = 24.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        gridItems(filtered, key = { it.id }) { app ->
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
    }
}

private fun categoryRank(category: String): Int = when (category) {
    "android" -> 0
    "windows" -> 1
    "tools" -> 2
    else -> 3
}

fun categoryLabel(category: String): String = when (category) {
    "all" -> "Semua"
    "android" -> "Android"
    "windows" -> "Windows"
    "tools" -> "Tools"
    else -> category.replaceFirstChar { it.uppercase() }
}
