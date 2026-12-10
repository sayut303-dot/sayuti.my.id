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

## Struktur

```
index.html                 Halaman utama (katalog, favorit, admin)
app/<slug>.html            Halaman detail aplikasi (hasil generate)
css/style.css              Design system & seluruh komponen
css/icons.css              Ikon SVG (hasil generate)
js/core.js                 Utilitas bersama: tema, favorit, ulasan, unduhan, toast, share
js/main.js                 Katalog (let dbApps) + logika halaman utama & admin
js/app-page.js             Logika halaman detail
js/pages.js                Daftar slug halaman detail (hasil generate)
tools/build-app-pages.mjs  Generator halaman detail, sitemap, robots, js/pages.js
tools/build-icons.mjs      Generator css/icons.css dari SVG Font Awesome
cloudflare/worker.js       API login, upload APK/logo, sinkronisasi katalog
sw.js                      Service worker
manifest.json              Manifest PWA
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
