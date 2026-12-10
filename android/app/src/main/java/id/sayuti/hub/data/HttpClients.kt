package id.sayuti.hub.data

import okhttp3.Dns
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONObject
import java.net.InetAddress
import java.net.URLEncoder
import java.net.UnknownHostException
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.TimeUnit

/**
 * Klien HTTP bersama. Jika DNS sistem gagal (mis. diblokir router/operator),
 * resolusi dicoba ulang lewat DNS-over-HTTPS publik sebelum menyerah.
 */
object HttpClients {

    const val USER_AGENT = "SayutiHub-Android/1.1"

    private val dohClient: OkHttpClient = OkHttpClient.Builder()
        .connectTimeout(5, TimeUnit.SECONDS)
        .readTimeout(5, TimeUnit.SECONDS)
        .callTimeout(6, TimeUnit.SECONDS)
        .build()

    val client: OkHttpClient = OkHttpClient.Builder()
        .dns(DohDns(dohClient))
        .connectTimeout(20, TimeUnit.SECONDS)
        .readTimeout(30, TimeUnit.SECONDS)
        .retryOnConnectionFailure(true)
        .followRedirects(true)
        .followSslRedirects(true)
        .build()
}

class DohDns(private val client: OkHttpClient) : Dns {

    private data class CacheEntry(val addresses: List<InetAddress>, val expiresAt: Long)

    private val cache = ConcurrentHashMap<String, CacheEntry>()

    override fun lookup(hostname: String): List<InetAddress> {
        cache[hostname]?.let { entry ->
            if (entry.expiresAt > System.currentTimeMillis()) return entry.addresses
            cache.remove(hostname)
        }

        val system = runCatching { Dns.SYSTEM.lookup(hostname) }.getOrNull()
        if (!system.isNullOrEmpty()) {
            cache[hostname] = CacheEntry(system, System.currentTimeMillis() + TTL_MS)
            return system
        }

        val doh = lookupDoh(hostname)
        if (doh.isNotEmpty()) {
            cache[hostname] = CacheEntry(doh, System.currentTimeMillis() + TTL_MS)
            return doh
        }

        throw UnknownHostException(
            "Unable to resolve host \"$hostname\": No address associated with hostname"
        )
    }

    private fun lookupDoh(hostname: String): List<InetAddress> {
        val encoded = URLEncoder.encode(hostname, "UTF-8")
        for (base in ENDPOINTS) {
            val found = LinkedHashSet<InetAddress>()
            for (type in TYPES) {
                try {
                    val request = Request.Builder()
                        .url("$base?name=$encoded&type=$type")
                        .header("Accept", "application/dns-json")
                        .build()
                    client.newCall(request).execute().use { response ->
                        if (!response.isSuccessful) return@use
                        val body = response.body?.string() ?: return@use
                        val answers = JSONObject(body).optJSONArray("Answer") ?: return@use
                        for (index in 0 until answers.length()) {
                            val answer = answers.optJSONObject(index) ?: continue
                            val recordType = answer.optInt("type", -1)
                            if (recordType != TYPE_A && recordType != TYPE_AAAA) continue
                            val address = answer.optString("data")
                            if (address.isBlank()) continue
                            runCatching { InetAddress.getByName(address) }
                                .getOrNull()
                                ?.let { found.add(it) }
                        }
                    }
                } catch (_: Throwable) {
                    // Coba endpoint/tipe berikutnya.
                }
                if (found.isNotEmpty()) break
            }
            if (found.isNotEmpty()) return found.toList()
        }
        return emptyList()
    }

    private companion object {
        const val TYPE_A = 1
        const val TYPE_AAAA = 28
        const val TTL_MS = 10 * 60 * 1000L
        val TYPES = listOf("A", "AAAA")
        val ENDPOINTS = listOf(
            "https://1.1.1.1/dns-query",
            "https://8.8.8.8/resolve",
            "https://cloudflare-dns.com/dns-query",
            "https://dns.google/resolve"
        )
    }
}
