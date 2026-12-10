package id.sayuti.hub.data

import java.net.URLEncoder
import java.text.Normalizer

data class Review(
    val name: String,
    val rating: Int,
    val comment: String,
    val curated: Boolean
)

data class AppItem(
    val id: Long,
    val title: String,
    val category: String,
    val status: String,
    val icon: String,
    val shortDesc: String,
    val fullDesc: String,
    val version: String,
    val format: String,
    val downloads: Long,
    val downloadUrl: String,
    val changelog: List<String>,
    val reviews: List<Review>
) {
    val rating: Double
        get() = if (reviews.isEmpty()) 0.0 else reviews.sumOf { it.rating }.toDouble() / reviews.size

    val reviewCount: Int get() = reviews.size

    val downloadable: Boolean
        get() = downloadUrl.isNotBlank() && downloadUrl != "#"

    val isApk: Boolean
        get() = fileName.endsWith(".apk", ignoreCase = true) || format.contains("APK", ignoreCase = true)

    val categoryLabel: String
        get() = when (category) {
            "android" -> "Android"
            "windows" -> "Windows"
            "tools" -> "Tools"
            else -> "Aplikasi"
        }

    val apkUrl: String?
        get() {
            if (!downloadable) return null
            if (downloadUrl.startsWith("http://") || downloadUrl.startsWith("https://")) return downloadUrl
            return SITE + encodePath(downloadUrl.removePrefix("/"))
        }

    val fileName: String
        get() = downloadUrl.substringAfterLast('/').ifBlank { "$title.apk" }

    val shareUrl: String get() = "$SITE/app/${slugify(title)}.html"

    val webUrl: String get() = shareUrl

    companion object {
        const val SITE = "https://sayuti.my.id"
    }
}

fun encodePath(path: String): String =
    path.split('/').joinToString("/") { URLEncoder.encode(it, "UTF-8").replace("+", "%20") }

fun iconUrlFor(icon: String): String? {
    if (icon.isBlank() || icon.startsWith("fa-")) return null
    if (icon.startsWith("http://") || icon.startsWith("https://")) return icon
    if (icon.startsWith("/")) return AppItem.SITE + icon
    if (Regex("^logo_[a-zA-Z0-9._-]+\\.(png|jpe?g|webp|svg)$", RegexOption.IGNORE_CASE).matches(icon)) {
        return "https://sayutihub-upload.sayut303.workers.dev/icon?path=" +
            URLEncoder.encode(icon, "UTF-8").replace("+", "%20")
    }
    return AppItem.SITE + "/" + encodePath(icon)
}

fun slugify(value: String): String {
    val normalized = Normalizer.normalize(value, Normalizer.Form.NFKD)
        .replace(Regex("\\p{Mn}+"), "")
    return normalized.lowercase()
        .replace(Regex("[^a-z0-9\\s-]"), "")
        .trim()
        .replace(Regex("\\s+"), "-")
        .replace(Regex("-+"), "-")
}

fun initialsOf(name: String): String {
    val parts = name.trim().split(Regex("\\s+")).filter { it.isNotEmpty() }
    val first = parts.firstOrNull()?.firstOrNull()?.uppercaseChar() ?: '?'
    val second = parts.getOrNull(1)?.firstOrNull()?.uppercaseChar()
    return if (second != null) "$first$second" else first.toString()
}
