package id.sayuti.hub.data

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL

class CatalogRepository(private val context: Context) {

    private val cacheFile = File(context.filesDir, "catalog-cache.json")

    fun loadLocal(): List<AppItem>? {
        if (cacheFile.exists()) {
            runCatching { parse(cacheFile.readText()) }.getOrNull()?.let { return it }
        }
        return runCatching {
            context.assets.open("catalog.json").bufferedReader().use { parse(it.readText()) }
        }.getOrNull()
    }

    fun cacheUpdatedAt(): Long? = cacheFile.takeIf { it.exists() }?.lastModified()

    suspend fun loadRemote(): Result<List<AppItem>> = withContext(Dispatchers.IO) {
        runCatching {
            val json = fetchCatalogJson()
            val apps = parse(json)
            cacheFile.writeText(json)
            apps
        }
    }

    private fun fetchCatalogJson(): String {
        var url = URL(CATALOG_URL)
        var redirects = 0
        while (true) {
            val connection = (url.openConnection() as HttpURLConnection).apply {
                connectTimeout = 15_000
                readTimeout = 25_000
                instanceFollowRedirects = false
                setRequestProperty("Accept", "text/javascript, application/javascript, */*")
                setRequestProperty("User-Agent", "SayutiHub-Android/${android.os.Build.VERSION.RELEASE}")
            }
            try {
                val code = connection.responseCode
                if (code in 300..399) {
                    val location = connection.getHeaderField("Location")
                        ?: error("Server mengalihkan tanpa lokasi")
                    url = URL(url, location)
                    if (++redirects > 5) error("Terlalu banyak pengalihan")
                    continue
                }
                if (code !in 200..299) error("Server merespons HTTP $code")
                val body = connection.inputStream.bufferedReader().use { it.readText() }
                return extractCatalogJson(body)
            } finally {
                connection.disconnect()
            }
        }
    }

    private fun extractCatalogJson(body: String): String {
        val start = body.indexOf(DB_APPS_MARKER)
        val end = body.indexOf(FAVORITES_MARKER)
        require(start >= 0 && end > start) { "Format katalog tidak dikenali" }
        val json = body.substring(start + DB_APPS_MARKER.length, end)
            .trim()
            .removeSuffix(";")
            .trim()
        require(json.startsWith("[")) { "Katalog bukan array JSON" }
        JSONArray(json)
        return json
    }

    private fun parse(text: String): List<AppItem> {
        val array = JSONArray(text)
        val apps = ArrayList<AppItem>(array.length())
        for (index in 0 until array.length()) {
            val item = array.optJSONObject(index) ?: continue
            val reviews = ArrayList<Review>()
            val reviewArray = item.optJSONArray("reviews")
            if (reviewArray != null) {
                for (r in 0 until reviewArray.length()) {
                    val review = reviewArray.optJSONObject(r) ?: continue
                    reviews.add(
                        Review(
                            name = review.optString("name", "Pengguna"),
                            rating = review.optInt("rating", 0).coerceIn(0, 5),
                            comment = review.optString("comment"),
                            curated = review.optBoolean("curated", false)
                        )
                    )
                }
            }
            val changelog = item.optString("changelog")
                .split('\n')
                .map { it.trim().removePrefix("-").trim() }
                .filter { it.isNotEmpty() }
            apps.add(
                AppItem(
                    id = item.optLong("id"),
                    title = item.optString("title", "Aplikasi"),
                    category = item.optString("category", "tools"),
                    status = item.optString("status"),
                    icon = item.optString("icon"),
                    shortDesc = item.optString("shortDesc"),
                    fullDesc = item.optString("fullDesc"),
                    version = item.optString("version"),
                    format = item.optString("format", "APK"),
                    downloads = item.optLong("downloads", 0),
                    downloadUrl = item.optString("downloadUrl"),
                    changelog = changelog,
                    reviews = reviews
                )
            )
        }
        return apps
    }

    companion object {
        private const val CATALOG_URL = "https://sayuti.my.id/js/main.js"
        private const val DB_APPS_MARKER = "let dbApps ="
        private const val FAVORITES_MARKER = "let favorites ="
    }
}
