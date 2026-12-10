package id.sayuti.hub.ui.screens

import androidx.compose.foundation.BorderStroke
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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.Download
import androidx.compose.material.icons.rounded.GetApp
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import id.sayuti.hub.data.DownloadStatus
import id.sayuti.hub.data.DownloadTask
import id.sayuti.hub.data.DownloadedFile
import id.sayuti.hub.ui.components.EmptyState
import id.sayuti.hub.ui.components.ScreenHeader
import id.sayuti.hub.ui.components.SectionTitle
import id.sayuti.hub.util.formatBytes
import id.sayuti.hub.util.formatDate

@Composable
fun DownloadsScreen(
    tasks: List<DownloadTask>,
    completed: List<DownloadedFile>,
    onCancel: (Long) -> Unit,
    onDismiss: (Long) -> Unit,
    onInstall: (DownloadedFile) -> Unit,
    onDelete: (Long) -> Unit
) {
    Column(Modifier.fillMaxSize().statusBarsPadding()) {
        ScreenHeader(
            title = "Unduhan",
            subtitle = "Tersimpan di perangkat ini"
        )

        if (tasks.isEmpty() && completed.isEmpty()) {
            Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                EmptyState(
                    title = "Belum ada unduhan",
                    message = "Unduhan APK akan muncul di sini beserta progresnya."
                )
            }
        } else {
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(start = 20.dp, end = 20.dp, top = 4.dp, bottom = 24.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                if (tasks.isNotEmpty()) {
                    item { SectionTitle("Sedang berjalan") }
                    items(tasks, key = { "task-${it.appId}" }) { task ->
                        DownloadTaskCard(
                            task = task,
                            onCancel = { onCancel(task.appId) },
                            onDismiss = { onDismiss(task.appId) }
                        )
                    }
                }
                if (completed.isNotEmpty()) {
                    item {
                        SectionTitle(
                            text = "Selesai",
                            modifier = Modifier.padding(top = if (tasks.isEmpty()) 0.dp else 8.dp)
                        )
                    }
                    items(completed, key = { "file-${it.appId}" }) { file ->
                        CompletedCard(
                            file = file,
                            onInstall = { onInstall(file) },
                            onDelete = { onDelete(file.appId) }
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun DownloadTaskCard(
    task: DownloadTask,
    onCancel: () -> Unit,
    onDismiss: () -> Unit
) {
    val running = task.status == DownloadStatus.RUNNING || task.status == DownloadStatus.QUEUED
    Card(
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        shape = RoundedCornerShape(18.dp),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.55f))
    ) {
        Column(Modifier.padding(16.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(42.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(MaterialTheme.colorScheme.primaryContainer),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = if (running) Icons.Rounded.Download else Icons.Rounded.GetApp,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.onPrimaryContainer
                    )
                }
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(
                        text = task.title,
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.SemiBold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = when (task.status) {
                            DownloadStatus.QUEUED -> "Menyiapkan unduhan…"
                            DownloadStatus.RUNNING -> "Mengunduh… ${task.progress}%"
                            DownloadStatus.FAILED -> task.error ?: "Unduhan gagal"
                            DownloadStatus.CANCELED -> "Dibatalkan"
                            DownloadStatus.COMPLETED -> "Selesai"
                        },
                        style = MaterialTheme.typography.bodySmall,
                        color = if (task.status == DownloadStatus.FAILED) {
                            MaterialTheme.colorScheme.error
                        } else {
                            MaterialTheme.colorScheme.onSurfaceVariant
                        },
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis
                    )
                }
                if (running) {
                    Text(
                        text = "${task.progress}%",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.primary
                    )
                }
            }

            if (running) {
                Spacer(Modifier.height(12.dp))
                if (task.total > 0) {
                    LinearProgressIndicator(
                        progress = { task.progress / 100f },
                        modifier = Modifier.fillMaxWidth()
                    )
                    Spacer(Modifier.height(6.dp))
                    Text(
                        text = "${formatBytes(task.bytes)} / ${formatBytes(task.total)}",
                        style = MaterialTheme.typography.labelSmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                } else {
                    LinearProgressIndicator(modifier = Modifier.fillMaxWidth())
                }
                Spacer(Modifier.height(10.dp))
                OutlinedButton(onClick = onCancel, modifier = Modifier.fillMaxWidth()) {
                    Text("Batalkan")
                }
            } else {
                Spacer(Modifier.height(8.dp))
                Row(horizontalArrangement = Arrangement.End, modifier = Modifier.fillMaxWidth()) {
                    TextButton(onClick = onDismiss) { Text("Tutup") }
                }
            }
        }
    }
}

@Composable
private fun CompletedCard(
    file: DownloadedFile,
    onInstall: () -> Unit,
    onDelete: () -> Unit
) {
    val exists = file.file.exists()
    Card(
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        shape = RoundedCornerShape(18.dp),
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.55f))
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(42.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(MaterialTheme.colorScheme.primaryContainer),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    Icons.Rounded.GetApp,
                    contentDescription = null,
                    tint = MaterialTheme.colorScheme.onPrimaryContainer
                )
            }
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text(
                    text = file.title,
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = "${formatBytes(file.size)} • ${formatDate(file.time)}",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                if (!exists) {
                    Text(
                        text = "File tidak ditemukan",
                        style = MaterialTheme.typography.labelSmall,
                        color = MaterialTheme.colorScheme.error
                    )
                }
            }
            if (exists) {
                Button(onClick = onInstall) {
                    Text(if (file.fileName.endsWith(".apk", ignoreCase = true)) "Pasang" else "Buka")
                }
            }
            IconButton(onClick = onDelete) {
                Icon(
                    Icons.Rounded.DeleteOutline,
                    contentDescription = "Hapus unduhan",
                    tint = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}
