# SayutiHub

Katalog aplikasi Android dan tools Windows buatan Sayuti. Dibangun sebagai situs statis ringan tanpa framework, dengan pencarian cepat, halaman detail per aplikasi, ulasan, dan panel admin.

**Live:** [sayuti.my.id](https://sayuti.my.id)

## Fitur

- **Katalog & pencarian** — pencarian instan, filter kategori, urutan (nama, rating, unduhan, versi), tampilan kotak/daftar.
- **Command palette** — `Ctrl K` (atau `/`) untuk mencari aplikasi dan menjalankan aksi dari keyboard.
- **Halaman detail statis** — setiap aplikasi punya URL sendiri (`app/<slug>.html`) dengan metadata Open Graph, JSON-LD `SoftwareApplication`, breadcrumb, aplikasi terkait, dan tombol bagikan.
- **Ulasan & rating** — bintang, distribusi rating, urutan ulasan, tombol "Berguna", dan hapus ulasan sendiri. Ulasan pengunjung disimpan di `localStorage` perangkat; ulasan kurasi dibaca dari katalog.
- **Favorit & unduhan** — tersimpan lokal, dengan penghitung unduhan per aplikasi.
- **Tema** — gelap/terang, mengikuti preferensi sistem dan tersimpan di perangkat.
- **Panel admin** — login PIN melalui Cloudflare Worker, KPI, grafik unduhan, distribusi kategori, tabel dengan pencarian/filter, ekspor JSON, serta tambah/edit/hapus aplikasi.
- **Upload APK & logo** — langsung dari panel admin ke Cloudflare Worker (R2 + commit katalog ke GitHub).
- **PWA** — service worker dengan strategi network-first untuk halaman dan cache-first untuk aset, plus manifest dan *install prompt*.
- **Aksesibilitas** — skip link, fokus terlihat, dialog dengan focus trap, dukungan `prefers-reduced-motion`, dan `prefers-contrast`.

## Aplikasi Android native

Folder [`android/`](android) berisi aplikasi Android native (Kotlin + Jetpack Compose) untuk katalog SayutiHub.

**Unduh APK:** [sayuti.my.id/SayutiHub.apk](https://sayuti.my.id/SayutiHub.apk) — Android 11 atau lebih baru.

Fitur:

- Katalog dengan pencarian instan, filter kategori, dan urutan (terpopuler, rating, nama, terbaru).
- Halaman detail aplikasi: deskripsi, changelog, informasi versi, rating, dan ulasan kurasi.
- **Unduhan APK** dengan progres real-time, notifikasi, pembatalan, unduhan ulang, dan riwayat.
- Resolusi DNS cadangan (DNS-over-HTTPS) agar unduhan tetap jalan saat DNS Wi-Fi/operator memblokir domain; tersedia juga tombol **Unduh lewat browser** jika server tetap tidak terjangkau.
- Pemasangan APK langsung dari aplikasi atau notifikasi melalui `FileProvider`.
- Favorit, tema sistem/terang/gelap, dan tab unduhan dengan badge.
- Katalog diambil dari `https://sayuti.my.id/js/main.js` dan disimpan sebagai cache; ada salinan luring di `assets/catalog.json`.

Persyaratan: **Android 11 (API 30) atau lebih baru**, Android Studio terbaru (proyek memakai AGP 9.3.3, Gradle 9.5, Kotlin 2.2.10), dan JDK 17+ (JDK bawaan Android Studio sudah cukup).

### Build di Android Studio

1. Buka folder `android/` sebagai proyek (bukan root repository).
2. Tunggu Gradle Sync selesai.
3. Pilih perangkat/emulator Android 11+ lalu **Run**.
4. APK debug dihasilkan di `android/app/build/outputs/apk/debug/app-debug.apk`.

Untuk APK publik yang lebih kecil (minify + shrink resource):

```bash
cd android
./gradlew assembleRelease
# hasil: app/build/outputs/apk/release/app-release.apk
```

APK rilis di atas ditandatangani dengan kunci debug mesin build (cukup untuk pemasangan mandiri). Untuk Play Store, buat keystore rilis sendiri dan ganti `signingConfig` pada `buildTypes.release`.

`local.properties` berisi `sdk.dir` milik mesin ini dan tidak di-commit. Android Studio akan membuatnya otomatis bila belum ada.

### Katalog untuk aplikasi

Aset luring dibuat dari katalog web:

```bash
npm run build:catalog
```

Jalankan setiap kali `js/main.js` berubah. Aplikasi tetap mencoba memuat katalog terbaru dari jaringan saat dibuka.

### Unduhan & izin

APK diunduh oleh *foreground service* ke `Android/data/id.sayuti.hub/files/Download/apk/`, sehingga unduhan berlanjut saat aplikasi di latar belakang. Progres muncul di notifikasi dan tab **Unduhan**. Saat memasang, Android meminta izin **Instal aplikasi tidak dikenal** untuk SayutiHub; tombol pintasan tersedia di Pengaturan aplikasi.

Izin yang dipakai: `INTERNET`, `POST_NOTIFICATIONS` (Android 13+), `FOREGROUND_SERVICE` + `FOREGROUND_SERVICE_DATA_SYNC`, dan `REQUEST_INSTALL_PACKAGES`.

### CI (opsional)

Template workflow ada di `android/ci/android.yml`. Untuk mengaktifkan build otomatis di GitHub Actions, salin file tersebut ke `.github/workflows/android.yml` lalu push (token/akun perlu izin **workflow**). Workflow membangun APK debug setiap ada perubahan di folder `android/` dan mengunggahnya sebagai artifact **SayutiHub-debug-apk**.

## Struktur

```
index.html                      Halaman utama (katalog, favorit, admin)
app/<slug>.html                 Halaman detail aplikasi (hasil generate)
css/style.css                   Design system & seluruh komponen
css/icons.css                   Ikon SVG (hasil generate)
js/core.js                      Utilitas bersama: tema, favorit, ulasan, unduhan, toast, share
js/main.js                      Katalog (let dbApps) + logika halaman utama & admin
js/app-page.js                  Logika halaman detail
js/pages.js                     Daftar slug halaman detail (hasil generate)
tools/build-app-pages.mjs       Generator halaman detail, sitemap, robots, js/pages.js
tools/build-icons.mjs           Generator css/icons.css dari SVG Font Awesome
tools/export-android-catalog.mjs  Generator android/app/src/main/assets/catalog.json
android/                        Aplikasi Android native (Kotlin + Compose)
android/ci/android.yml          Template workflow build APK (opsional)
cloudflare/worker.js            API login, upload APK/logo, sinkronisasi katalog
sw.js                           Service worker
manifest.json                   Manifest PWA
```

## Menambah / mengubah aplikasi

Data katalog berada di blok berikut pada `js/main.js`:

```js
let dbApps = [ ... ];

let favorites = ...
```

Blok tersebut ditulis ulang otomatis oleh Cloudflare Worker saat menyimpan katalog, jadi **jangan mengubah nama variabel atau memindahkan blok**. Setelah katalog berubah, jalankan generator:

```bash
npm run build:pages
```

Perintah ini membuat ulang `app/*.html`, `js/pages.js`, `sitemap.xml`, dan `robots.txt`.

## Panel admin

1. Buka menu **Panel admin** di footer (atau `/#admin`).
2. Masukkan PIN administrator — diverifikasi oleh Cloudflare Worker (`POST /auth/login`).
3. Tambah/edit aplikasi, upload APK atau logo, lalu simpan. Katalog dikirim ke Worker dan di-commit ke `js/main.js` di repository.

Upload dibatasi 25 MB per APK dan 5 MB per logo. Logo raster dikompres ke WebP di browser sebelum dikirim.

## Pengembangan lokal

Situs ini statis, cukup jalankan server lokal dari root repository:

```bash
npx serve .
# atau
python -m http.server 8099
```

Buka `http://localhost:8099`. Service worker hanya aktif pada `localhost` atau HTTPS.

### Build

```bash
npm run build          # ikon + halaman detail
npm run build:icons    # css/icons.css dari SVG Font Awesome
npm run build:pages    # app/*.html, js/pages.js, sitemap.xml, robots.txt
```

`tools/build-icons.mjs` memakai folder `FA_SVG_DIR` bila diisi, atau mengunduh SVG yang dibutuhkan dari jsDelivr ke cache sementara.

## Catatan ulasan

Tidak ada backend ulasan publik. Ulasan dari pengunjung disimpan di `localStorage` perangkat dan ditandai sebagai ulasan pengunjung; ulasan bawaan katalog ditandai **Ulasan kurasi**. Rating rata-rata di kartu dan halaman detail dihitung dari gabungan keduanya. Karena berbasis perangkat, ulasan tidak terlihat oleh pengunjung lain.

## Deploy

Push ke `main`; GitHub Pages menerbitkan situs dari root repository. Domain diatur melalui `CNAME` (`sayuti.my.id`). Worker upload berjalan terpisah di Cloudflare.

## Lisensi

MIT
