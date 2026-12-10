package id.sayuti.hub.util

import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

private val idLocale: Locale = Locale.forLanguageTag("in-ID")

fun compactCount(value: Long): String {
    if (value < 1_000L) return value.toString()
    val divisor = if (value >= 1_000_000L) 1_000_000.0 else 1_000.0
    val suffix = if (value >= 1_000_000L) "jt" else "rb"
    val formatted = String.format(idLocale, "%.1f", value / divisor)
    val trimmed = if (formatted.endsWith(",0")) formatted.dropLast(2) else formatted
    return "$trimmed $suffix"
}

fun formatBytes(bytes: Long): String {
    if (bytes <= 0L) return "0 KB"
    val kb = bytes / 1024.0
    return if (kb < 1024.0) {
        String.format(idLocale, "%.0f KB", kb)
    } else {
        String.format(idLocale, "%.1f MB", kb / 1024.0)
    }
}

fun formatDate(time: Long): String =
    SimpleDateFormat("d MMM yyyy", idLocale).format(Date(time))

fun formatRating(rating: Double): String = String.format(idLocale, "%.1f", rating)
