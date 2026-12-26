/* =========================================================
   SayutiHub — logika katalog, pencarian, admin, dan PWA
   Data katalog utama ada di `let dbApps` agar sinkronisasi
   Cloudflare Worker (POST /catalog) tetap kompatibel.
   ========================================================= */

let dbApps = [
    {
        "id": 1,
        "title": "Toko Sembako",
        "category": "android",
        "status": "Featured",
        "icon": "fa-store",
        "shortDesc": "Manajemen penjualan, inventaris barang, dan laporan keuangan toko sembako otomatis.",
        "fullDesc": "Sistem POS (Point of Sale) lengkap khusus untuk toko sembako dan kelontong. Dilengkapi pencatatan stok otomatis.",
        "version": "v7.0",
        "format": "APK File",
        "downloads": 4121,
        "downloadUrl": "tokoSembako v7.0.apk",
        "changelog": "Peningkatan stabilitas aplikasi.",
        "screenshots": [],
        "reviews": [
            {
                "name": "Budi Santoso",
                "rating": 5,
                "comment": "Sangat membantu kasir!"
            }
        ]
    },
    {
        "id": 2,
        "title": "Sayuti AutoClicker",
        "category": "windows",
        "status": "Trending",
        "icon": "fa-laptop-code",
        "shortDesc": "Software otomatisasi klik mouse untuk komputer Windows dengan preset mudah.",
        "fullDesc": "Software utilitas Windows untuk melakukan klik otomatis berkecepatan tinggi.",
        "version": "v1.2.0",
        "format": "8 MB EXE",
        "downloads": 1850,
        "downloadUrl": "#",
        "changelog": "Dukungan Multi-Point Clicking.",
        "screenshots": [],
        "reviews": [
            {
                "name": "Rian Gamer",
                "rating": 5,
                "comment": "Lancar jaya!"
            }
        ]
    },
    {
        "title": "KlikWaCepat",
        "category": "android",
        "status": "Featured",
        "icon": "logo_1787495641002_1000262996.jpg",
        "shortDesc": "Kirim pesan WhatsApp tanpa perlu menyimpan nomor ke kontak.",
        "fullDesc": "Aplikasi praktis dan ringan untuk memulai percakapan WhatsApp ke nomor baru secara instan tanpa harus menyimpannya terlebih dahulu ke daftar kontak HP Anda. Cukup masukkan nomor tujuan dan langsung chat dengan cepat!\n",
        "version": "V2.1",
        "format": "APK File",
        "downloadUrl": "KlikWaCepat v2.1.apk",
        "changelog": "Rilis perdana aplikasi Klik untuk Chat versi 2.1.0.",
        "id": 1787488454945,
        "downloads": 241,
        "reviews": [
            {
                "name": "Tim SayutiHub",
                "rating": 4,
                "comment": "Membuka chat ke nomor baru tanpa menyimpan kontak. Alurnya cepat dan tanpa langkah berlebih.",
                "curated": true
            }
        ],
        "screenshots": []
    },
    {
        "title": "NETmeter",
        "category": "android",
        "status": "Updated",
        "icon": "logo_1789563104872_1000267274.jpg",
        "shortDesc": "NETmeter adalah aplikasi pemantau kecepatan internet secara real-time yang dilengkapi fitur Speed Test untuk mengukur kecepatan Download, Upload, Ping, dan kualitas koneksi internet.",
        "fullDesc": "NETmeter adalah aplikasi monitoring jaringan yang membantu Anda memantau kondisi dan kecepatan koneksi internet dengan mudah. Kecepatan internet dapat ditampilkan secara real-time sehingga Anda bisa mengetahui penggunaan jaringan secara langsung dari perangkat.\nFitur utama:\n📶 Monitor kecepatan internet secara real-time\n🚀 Speed Test untuk mengukur kecepatan Download\n📤 Mengukur kecepatan Upload\n⚡ Menampilkan Ping/Latency\n📊 Informasi koneksi jaringan\n🔔 Pemantauan kecepatan melalui notifikasi/status bar\n📱 Tampilan sederhana, modern, dan ringan\n🌐 Membantu mengetahui kondisi koneksi saat menggunakan Wi-Fi maupun data seluler\nNETmeter dirancang agar pengguna dapat mengetahui performa koneksi internet dengan cepat tanpa tampilan yang rumit.",
        "version": "V1.1",
        "format": "APK File",
        "downloadUrl": "NETmeter.apk",
        "changelog": "Update v1.1: Perbaikan performa monitoring real-time, optimasi Speed Test, UI diperbaiki, ukuran APK diperkecil.",
        "id": 1789563107175,
        "downloads": 3,
        "reviews": [
            {
                "name": "Tim SayutiHub",
                "rating": 4,
                "comment": "Menampilkan ping dan kecepatan jaringan secara langsung, berguna saat mengecek koneksi.",
                "curated": true
            }
        ],
        "screenshots": []
    },
    {
        "id": 1790000000001,
        "title": "Nonton",
        "category": "android",
        "status": "New",
        "icon": "logo_1794307145094_Gemini_Generated_Image_vtzv6vtzv6vtzv6v.webp",
        "shortDesc": "Nikmati hiburan streaming film dan serial dalam satu aplikasi dengan tampilan praktis dan pemutar video terintegrasi.",
        "fullDesc": "Nonton adalah aplikasi hiburan streaming yang memudahkan Anda menjelajahi dan menikmati berbagai tayangan film serta serial melalui satu tempat. Dengan tampilan sederhana dan navigasi yang praktis, Anda dapat membuka katalog tayangan dan memutar video langsung dari aplikasi.\n\nFitur utama:\n🎬 Akses halaman katalog streaming film dan serial\n▶️ Pemutaran video melalui pemutar terintegrasi\n📱 Praktis digunakan langsung dari perangkat Android\n🌐 Terhubung ke layanan streaming VidBox\n✨ Antarmuka sederhana untuk pengalaman menonton yang nyaman\n\nCatatan: Ketersediaan tayangan dan pemutaran bergantung pada layanan streaming serta koneksi internet. Nonton bukan aplikasi resmi Netflix dan tidak berafiliasi dengan Netflix.",
        "version": "v1.0.0",
        "format": "APK File",
        "downloads": 1,
        "downloadUrl": "Nonton.apk",
        "changelog": "Rilis perdana aplikasi Nonton dengan akses streaming dan pemutar video terintegrasi.",
        "screenshots": [],
        "reviews": [
            {
                "name": "Tim SayutiHub",
                "rating": 4,
                "comment": "Pemutar video lokal yang ringan dan langsung memutar berkas tanpa pengaturan rumit.",
                "curated": true
            }
        ]
    },
    {
        "id": 1794320000001,
        "title": "Dopamine TV",
        "category": "android",
        "status": "New",
        "icon": "logo_1794317714724_377.webp",
        "shortDesc": "Aplikasi streaming TV & film dengan antarmuka modern, ringan, dan mudah digunakan.",
        "fullDesc": "Dopamine TV adalah aplikasi hiburan untuk menonton TV & film secara streaming dengan tampilan yang sederhana dan modern. Cocok untuk pengguna yang ingin akses cepat ke berbagai channel/tayangan dari satu tempat.\n\nFitur utama:\n📺 Streaming TV & film dari berbagai sumber\n⚡ Antarmuka ringan dan responsif\n📱 Mudah digunakan di perangkat Android\n🌐 Membutuhkan koneksi internet stabil\n\nCatatan: Ketersediaan tayangan bergantung pada sumber streaming dan koneksi internet. Dopamine TV bukan aplikasi resmi dan tidak berafiliasi dengan penyedia konten.",
        "version": "1.0.6",
        "format": "APK File",
        "downloads": 1,
        "downloadUrl": "Dopamine tv 1.0.6 (SFILE.MOBI).apk",
        "changelog": "Rilis perdana Dopamine TV v1.0.6.",
        "screenshots": [],
        "reviews": [
            {
                "name": "Tim SayutiHub",
                "rating": 5,
                "comment": "Daftar channel tersusun rapi, pencarian cepat, dan nyaman dipakai di layar ponsel.",
                "curated": true
            }
        ]
    },
    {
        "id": 1794320000002,
        "title": "Resistor",
        "category": "tools",
        "status": "New",
        "icon": "Resistor-icon-v2.png",
        "shortDesc": "Kalkulator resistor DIP (color band 4/5) dan SMD (3 digit, 4 digit, EIA-96).",
        "fullDesc": "Aplikasi kalkulator resistor lengkap untuk menghitung nilai resistor dari gelang warna DIP 4 band dan 5 band, serta kode SMD 3 digit, 4 digit, dan EIA-96. Tampilan pilihan warna interaktif, hasil dalam Ω/kΩ/MΩ/GΩ dengan toleransi. Cocok untuk teknisi elektronik dan hobi.\\n\\nFitur utama:\\n⚡ Kalkulator DIP 4 band & 5 band\\n🔢 Kode SMD 3 digit & 4 digit\\n🔤 Kode EIA-96\\n🎨 Pilihan warna visual\\n📱 Ringan dan mudah digunakan\\n\\nCatatan: Gunakan sebagai alat bantu; selalu verifikasi dengan multimeter bila perlu.",
        "version": "2.8",
        "format": "APK File",
        "downloads": 0,
        "downloadUrl": "Resistor-2.8.apk",
        "changelog": "Resistor v2.8: SMD pakai spinner angka + visual kode, DIP 4/5/6 dengan gambar resistor real-time, Seri & Paralel, state tersimpan, icon adaptive.",
        "screenshots": [],
        "reviews": [
            {
                "name": "Tim SayutiHub",
                "rating": 5,
                "comment": "Kalkulator nilai resistor dengan hasil instan. Praktis untuk belajar dan praktikum elektronika.",
                "curated": true
            }
        ]
    },
    {
        "id": 1794320000003,
        "title": "CloudA6000 Remote",
        "category": "tools",
        "status": "New",
        "icon": "fa-cloud",
        "shortDesc": "Panel kontrol remote untuk server Cloud A6000 (monitoring GPU, manajemen job render, terminal). File ZIP dilindungi password.",
        "fullDesc": "Aplikasi klien resmi untuk mengakses dashboard Cloud A6000 dari Android. Fitur: monitoring GPU real-time (suhu, VRAM, utilization), manajemen job render video (submit, status, download hasil), terminal remote, manajemen file, dan notifikasi job selesai. File distribusi berupa ZIP terenkripsi AES-256 dengan password untuk keamanan.",
        "version": "1.13",
        "format": "ZIP (password protected)",
        "downloads": 0,
        "downloadUrl": "CloudA6000-1.13-password.zip",
        "changelog": "v1.13: Dukungan render queue baru, perbaikan koneksi WebSocket, UI responsif untuk layar mobile.",
        "screenshots": [],
        "reviews": [
            {
                "name": "Tim SayutiHub",
                "rating": 4,
                "comment": "Remote control untuk workstation CloudA6000 dengan koneksi yang stabil saat dipakai harian.",
                "curated": true
            }
        ]
    },
    {
        "id": 1794320000004,
        "title": "Nusantara Play",
        "category": "android",
        "status": "New",
        "icon": "vidioplayer-icon.jpg",
        "shortDesc": "Pemutar video lokal & streaming bertema Batik Material 3, dukung USB OTG, kartu SD, folder SAF, dan berbagi video via Wi-Fi.",
        "fullDesc": "Nusantara Play adalah pemutar video untuk Android dengan tampilan Batik Material 3 yang ringan dan mudah digunakan. Aplikasi dapat membaca video dari penyimpanan internal, USB OTG, kartu SD, hingga folder pilihan lewat SAF (Storage Access Framework) tanpa memerlukan izin akses penuh.\n\nFitur utama:\n📂 Pustaka video multi-volume: internal, USB OTG, kartu SD, dan folder pilihan (SAF)\n🎬 Pemutar video untuk hampir semua format (MP4, MKV, AVI, MOV, FLV, TS, WebM, dll.)\n📡 Web Share: bagikan dan putar video di PC, laptop, HP, atau Smart TV lewat browser pada jaringan Wi-Fi yang sama\n🌐 Streaming online dengan dukungan AdBlock\n⬇️ Unduhan video latar belakang dengan notifikasi\n🖼️ Picture-in-Picture, subtitle (SRT, ASS, VTT), kecepatan putar, dan gesture kontrol volume/kecerahan/seek\n⭐ Favorit, riwayat nonton, pencarian cepat, dan equalizer audio\n🎨 Tema Batik Material 3 (mode gelap & terang) berbahasa Indonesia\n\nCatatan: Web Share membutuhkan HP dan perangkat tujuan dalam satu jaringan Wi-Fi. Ketersediaan fitur USB OTG/kartu SD bergantung pada perangkat.",
        "version": "1.1.0",
        "format": "APK File",
        "downloads": 0,
        "downloadUrl": "NusantaraPlay.apk",
        "changelog": "v1.1.0: Rebranding menjadi Nusantara Play dengan tema Batik Material 3. Dukungan video dari USB OTG, kartu SD, dan folder SAF tanpa izin penuh, pemindaian MediaStore multi-volume dengan deduplikasi, hapus video yang aman, serta halaman Web Share Wi-Fi baru (mode gelap/terang, pencarian, filter folder, urutan, streaming & unduh).",
        "screenshots": [],
        "reviews": [
            {
                "name": "Tim SayutiHub",
                "rating": 4,
                "comment": "Tampilan Batik Material 3 yang rapi, dukungan video dari USB OTG/kartu SD, dan Web Share Wi-Fi yang praktis untuk memutar video di PC atau Smart TV.",
                "curated": true
            }
        ]
    },
    {
        "id": 1794320000006,
        "title": "OTG Backup Manager",
        "category": "tools",
        "status": "New",
        "icon": "otgbackup-icon.png",
        "shortDesc": "Backup & restore data ke USB OTG tanpa root, support file manager dan scheduled backup.",
        "fullDesc": "OTG Backup Manager adalah aplikasi untuk backup dan restore data ke penyimpanan USB OTG (On-The-Go) tanpa memerlukan akses root. Mendukung backup otomatis terjadwal, file manager terintegrasi, dan berbagai format penyimpanan eksternal.\n\nFitur utama:\n💾 Backup data aplikasi, foto, video, dokumen ke USB OTG\n🔄 Restore data dari backup dengan mudah\n⏰ Scheduled backup otomatis (harian/mingguan/bulanan)\n📁 File manager terintegrasi untuk kelola file di USB OTG\n📱 Support berbagai format USB (FAT32, exFAT, NTFS)\n🔔 Notifikasi status backup\n🔒 Tanpa root, aman dan mudah digunakan\n⚡ Transfer cepat dengan protokol USB standar",
        "version": "1.0",
        "format": "APK File",
        "downloads": 0,
        "downloadUrl": "OTGbackup.apk",
        "changelog": "Rilis perdana OTG Backup Manager v1.0 dengan backup/restore ke USB OTG, scheduled backup, dan file manager.",
        "screenshots": [],
        "reviews": [
            {
                "name": "Tim SayutiHub",
                "rating": 5,
                "comment": "Backup dan restore langsung ke USB OTG, memudahkan memindahkan data tanpa komputer.",
                "curated": true
            }
        ]
    }
];

let favorites = Sayuti.favorites.all();

const SAYUTI_UPLOAD_API = 'https://sayutihub-upload.sayut303.workers.dev';
const APP_VERSION_LABEL = '3.0';

const state = {
  category: 'all',
  query: '',
  sort: 'default',
  viewMode: 'grid',
  currentView: 'home',
  modalRating: 5,
  commandIndex: 0,
  commandItems: []
};

let isAdminLoggedIn = false;
try {
  isAdminLoggedIn = !!sessionStorage.getItem('sayuti_admin_session');
} catch (e) {}

let activeAppId = null;
let quickApkAppId = null;
let sayutiAdminSession = '';
try {
  sayutiAdminSession = sessionStorage.getItem('sayuti_admin_session') || '';
} catch (e) {}

/* ---------- util ---------- */
function $(selector, scope) { return (scope || document).querySelector(selector); }
function $$(selector, scope) { return Array.from((scope || document).querySelectorAll(selector)); }
function escapeHtml(value) { return Sayuti.escapeHtml(value); }
function formatNumber(value) { return Sayuti.formatNumber(value); }
function findApp(id) { return dbApps.find(function (app) { return String(app.id) === String(id); }); }
function getDownloads(app) { return Sayuti.downloads.get(app.id, app.downloads); }
function getPageUrl(app) { return Sayuti.appPageUrl(app); }
function debounce(fn, delay) {
  let timer = null;
  return function () {
    const args = arguments;
    const context = this;
    window.clearTimeout(timer);
    timer = window.setTimeout(function () { fn.apply(context, args); }, delay);
  };
}
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
function highlightMatch(text) {
  const safe = escapeHtml(text);
  const query = state.query.trim();
  if (!query) return safe;
  try {
    return safe.replace(new RegExp('(' + escapeRegExp(query) + ')', 'ig'), '<mark>$1</mark>');
  } catch (e) {
    return safe;
  }
}
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

/* ---------- inisialisasi ---------- */
document.addEventListener('DOMContentLoaded', init);

function init() {
  Sayuti.theme.init();
  Sayuti.theme.bind($('#themeToggle'));

  try {
    state.viewMode = localStorage.getItem(Sayuti.keys.view) === 'list' ? 'list' : 'grid';
  } catch (e) {}
  applyViewMode(state.viewMode, false);

  bindNavigation();
  bindCatalog();
  bindDownloads();
  bindAdmin();
  bindCommandPalette();
  bindModals();
  bindGlobalKeys();
  bindConnectivity();
  setupInstallPrompt();
  registerServiceWorker();
  updateCopyright();

  const isApp = setupAppMode();
  if (!isApp) {
    handleHash(true);
  }

  renderApps();
  renderFavorites();
  updateFavBadge();
  renderStats();
  renderAdminTable();
  renderAnalytics();

  handleUrlParams();
}

/* ---------- tema ---------- */

/* ---------- navigasi ---------- */
function bindNavigation() {
  document.addEventListener('click', function (event) {
    const viewTarget = event.target.closest('[data-view]');
    if (viewTarget) {
      event.preventDefault();
      const view = viewTarget.getAttribute('data-view');
      if (view === 'home' && state.currentView === 'home') {
        const catalog = $('#katalog');
        if (catalog) catalog.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      switchView(view);
      if (view === 'home') {
        const catalog = $('#katalog');
        if (catalog) window.setTimeout(function () { catalog.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' }); }, 60);
      }
      return;
    }
    const brand = event.target.closest('.brand');
    if (brand && !brand.closest('.modal-overlay')) {
      if (brand.getAttribute('href') === './' || brand.getAttribute('href') === '/') {
        event.preventDefault();
        switchView('home');
        scrollToTop();
      }
    }
  });

  const favShortcut = $('#headerFavBtn');
  if (favShortcut) {
    favShortcut.addEventListener('click', function () { switchView('favorites'); });
  }

  window.addEventListener('hashchange', function () { handleHash(false); });
}

function handleHash(initial) {
  const hash = (location.hash || '').replace('#', '').toLowerCase();
  if (hash === 'favorit' || hash === 'favorites') {
    switchView('favorites', { silent: true, noScroll: initial });
  } else if (hash === 'admin') {
    if (isAdminLoggedIn) switchView('admin', { silent: true });
    else openAdminLoginModal();
  } else if (hash === 'katalog' || hash === '') {
    if (state.currentView !== 'home') switchView('home', { silent: true, noScroll: true });
  }
}

function switchView(viewName, options) {
  const opts = options || {};
  if ((viewName === 'admin' || viewName === 'analytics') && !isAdminLoggedIn) {
    openAdminLoginModal();
    return;
  }
  const target = document.getElementById(viewName + 'View');
  if (!target) return;

  $$('.view-section').forEach(function (section) { section.classList.remove('active'); });
  target.classList.add('active');
  state.currentView = viewName;

  $$('.nav-link[data-view]').forEach(function (link) {
    const isActive = (viewName === 'home' && link.getAttribute('data-view') === 'home')
      || (viewName === 'favorites' && link.getAttribute('data-view') === 'favorites');
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  if (!opts.silent) {
    const hash = viewName === 'home' ? '#katalog' : (viewName === 'favorites' ? '#favorit' : (viewName === 'admin' ? '#admin' : '#'));
    try { history.replaceState(null, '', hash); } catch (e) {}
  }

  if (viewName === 'favorites') renderFavorites();
  if (viewName === 'admin') {
    renderAdminTable();
    renderAnalytics();
    renderStats();
  }
  if (viewName === 'apps') {
    renderAppsToGrid('appsGrid');
  }

  closeAppDrawer();
  if (!opts.noScroll) scrollToTop();
}

/* ---------- katalog ---------- */
function bindCatalog() {
  const search = $('#searchInput');
  if (search) {
    const onInput = debounce(function () {
      state.query = search.value;
      const clear = $('#searchClear');
      if (clear) clear.hidden = !state.query;
      renderApps();
      renderAppsToGrid('appsGrid');
    }, 120);
    search.addEventListener('input', onInput);
    search.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && search.value) {
        search.value = '';
        state.query = '';
        renderApps();
        renderAppsToGrid('appsGrid');
      }
    });
  }

  const clear = $('#searchClear');
  if (clear) {
    clear.addEventListener('click', function () {
      if (search) search.value = '';
      state.query = '';
      clear.hidden = true;
      renderApps();
      renderAppsToGrid('appsGrid');
      if (search) search.focus();
    });
  }

  const appSearch = $('#appSearchInput');
  if (appSearch) {
    const onInput = debounce(function () {
      state.query = appSearch.value;
      renderAppsToGrid('appsGrid');
      renderApps();
    }, 120);
    appSearch.addEventListener('input', onInput);
  }

  const sort = $('#sortSelect');
  if (sort) {
    sort.addEventListener('change', function () {
      state.sort = sort.value;
      renderApps();
      renderAppsToGrid('appsGrid');
    });
  }

  const chips = $('#categoryChips');
  if (chips) {
    chips.addEventListener('click', function (event) {
      const chip = event.target.closest('[data-category]');
      if (!chip) return;
      state.category = chip.getAttribute('data-category');
      $$('#categoryChips .chip').forEach(function (item) {
        item.setAttribute('aria-pressed', item === chip ? 'true' : 'false');
      });
      renderApps();
      renderAppsToGrid('appsGrid');
    });
  }

  $$('[data-view-mode]').forEach(function (button) {
    button.addEventListener('click', function () {
      applyViewMode(button.getAttribute('data-view-mode'), true);
    });
  });

  const reset = $('#resetFilters');
  if (reset) {
    reset.addEventListener('click', function () {
      state.query = '';
      state.category = 'all';
      state.sort = 'default';
      if (search) search.value = '';
      const clearBtn = $('#searchClear');
      if (clearBtn) clearBtn.hidden = true;
      if (sort) sort.value = 'default';
      $$('#categoryChips .chip').forEach(function (chip) {
        chip.setAttribute('aria-pressed', chip.getAttribute('data-category') === 'all' ? 'true' : 'false');
      });
      renderApps();
      renderAppsToGrid('appsGrid');
      if (search) search.focus();
    });
  }
}

function applyViewMode(mode, persist) {
  const next = mode === 'list' ? 'list' : 'grid';
  state.viewMode = next;
  ['appGrid', 'favoritesGrid', 'appsGrid'].forEach(function (id) {
    const grid = document.getElementById(id);
    if (grid) grid.classList.toggle('is-list', next === 'list');
  });
  $$('[data-view-mode]').forEach(function (button) {
    button.setAttribute('aria-pressed', button.getAttribute('data-view-mode') === next ? 'true' : 'false');
  });
  if (persist) {
    try { localStorage.setItem(Sayuti.keys.view, next); } catch (e) {}
  }
}

function getFilteredApps() {
  const query = state.query.trim().toLowerCase();
  let list = dbApps.filter(function (app) {
    let matchCategory = true;
    if (state.category === 'featured') matchCategory = String(app.status || '').toLowerCase() === 'featured';
    else if (state.category === 'trending') matchCategory = String(app.status || '').toLowerCase() === 'trending';
    else if (state.category !== 'all') matchCategory = app.category === state.category;

    const haystack = [app.title, app.shortDesc, app.fullDesc, app.category, app.status, app.format, app.version]
      .join(' ').toLowerCase();
    return matchCategory && (!query || haystack.indexOf(query) !== -1);
  });

  list.sort(function (a, b) {
    if (state.sort === 'name-asc') return String(a.title).localeCompare(String(b.title), 'id');
    if (state.sort === 'rating-desc') return Sayuti.reviews.stats(b).average - Sayuti.reviews.stats(a).average;
    if (state.sort === 'downloads-desc') return getDownloads(b) - getDownloads(a);
    if (state.sort === 'version-desc') return String(b.version || '').localeCompare(String(a.version || ''), 'id', { numeric: true });
    return Number(b.id) - Number(a.id);
  });
  return list;
}

function cardHtml(app) {
  const pageUrl = getPageUrl(app);
  const href = pageUrl || '#';
  const isFav = Sayuti.favorites.has(app.id);
  const stats = Sayuti.reviews.stats(app);
  const downloads = getDownloads(app);
  const status = String(app.status || '');
  const statusClass = status.toLowerCase().replace(/[^a-z]/g, '');
  const tone = app.category === 'android' ? 2 : (app.category === 'windows' ? 1 : 3);
  const statusBadge = status
    ? '<span class="badge badge-' + escapeHtml(statusClass) + '">' + escapeHtml(status) + '</span>'
    : '';
  const ratingHtml = stats.count
    ? '<span class="stars" aria-hidden="true">' + Sayuti.starsHtml(stats.average) + '</span>'
      + '<strong>' + stats.average.toFixed(1) + '</strong><span class="rating-count">(' + stats.count + ')</span>'
    : '<span class="new-label">Belum ada ulasan</span>';
  const downloadHref = app.downloadUrl ? (String(app.downloadUrl).charAt(0) === '#' ? '#' : encodeURI(app.downloadUrl)) : '#';
  const isLocalDownload = app.downloadUrl && !/^https?:\/\//i.test(app.downloadUrl) && String(app.downloadUrl).charAt(0) !== '#';
  const openAttr = pageUrl ? '' : ' data-open-app="' + escapeHtml(app.id) + '"';

  return '<article class="app-card" data-app-id="' + escapeHtml(app.id) + '"' + (pageUrl ? ' data-clickable="true"' : '') + '>'
    + '<div class="app-card-top">'
    + '<div class="app-icon tone-' + tone + '">' + Sayuti.iconHtml(app) + '</div>'
    + '<div class="app-title-group">'
    + '<h3><a class="app-link" href="' + escapeHtml(href) + '"' + openAttr + '>' + highlightMatch(app.title) + '</a></h3>'
    + '<div class="badges"><span class="badge badge-cat">' + escapeHtml(Sayuti.categoryLabel(app.category)) + '</span>' + statusBadge + '</div>'
    + '</div>'
    + '<button class="fav-btn' + (isFav ? ' is-active' : '') + '" type="button" data-fav="' + escapeHtml(app.id) + '" aria-label="' + (isFav ? 'Hapus dari favorit' : 'Simpan ke favorit') + '" aria-pressed="' + (isFav ? 'true' : 'false') + '"><i class="fa-solid fa-heart"></i></button>'
    + '</div>'
    + '<p class="app-desc">' + escapeHtml(app.shortDesc) + '</p>'
    + '<div class="app-rating">' + ratingHtml + '</div>'
    + '<div class="app-meta">'
    + '<span><i class="fa-solid fa-download"></i> ' + formatNumber(downloads) + '</span>'
    + '<span><i class="fa-solid fa-code-branch"></i> ' + escapeHtml(app.version || 'v1.0') + '</span>'
    + '<span class="meta-format">' + escapeHtml(app.format || 'APK') + '</span>'
    + '</div>'
    + '<div class="app-card-actions">'
    + '<a class="btn btn-primary btn-sm btn-block download-btn" href="' + escapeHtml(downloadHref) + '" data-download="' + escapeHtml(app.id) + '"' + (isLocalDownload ? ' download' : '') + '><i class="fa-solid fa-download"></i> Unduh</a>'
    + '<a class="btn btn-secondary btn-sm icon-only" href="' + escapeHtml(href) + '"' + openAttr + ' aria-label="Lihat detail ' + escapeHtml(app.title) + '"><i class="fa-solid fa-arrow-right"></i></a>'
    + '</div>'
    + '</article>';
}

function renderApps() {
  const grid = $('#appGrid');
  if (!grid) return;
  const list = getFilteredApps();
  grid.innerHTML = list.map(cardHtml).join('');
  grid.setAttribute('aria-busy', 'false');
  grid.classList.toggle('is-list', state.viewMode === 'list');

  const count = $('#resultCount');
  if (count) {
    if (state.query.trim()) {
      count.textContent = list.length + ' hasil untuk “' + state.query.trim() + '”';
    } else if (state.category !== 'all') {
      const label = state.category === 'featured' ? 'featured' : (state.category === 'trending' ? 'trending' : Sayuti.categoryLabel(state.category));
      count.textContent = list.length + ' aplikasi ' + label;
    } else {
      count.textContent = list.length + ' aplikasi';
    }
  }

  const empty = $('#emptyState');
  if (empty) empty.hidden = list.length !== 0;

  const clear = $('#searchClear');
  if (clear) clear.hidden = !state.query;
}

function renderAppsToGrid(gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  const list = getFilteredApps();
  grid.innerHTML = list.map(cardHtml).join('');
  grid.classList.toggle('is-list', state.viewMode === 'list');
  const empty = document.getElementById('appsEmptyState');
  if (empty) empty.hidden = list.length !== 0;
  grid.setAttribute('aria-busy', 'false');
}

function bindCatalogGridEvents() {
  ['appGrid', 'favoritesGrid', 'appsGrid'].forEach(function (id) {
    const grid = document.getElementById(id);
    if (!grid || grid.dataset.bound === '1') return;
    grid.dataset.bound = '1';
    grid.addEventListener('click', function (event) {
      const favButton = event.target.closest('[data-fav]');
      if (favButton) {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(favButton.getAttribute('data-fav'));
        return;
      }
      const downloadLink = event.target.closest('[data-download]');
      if (downloadLink) {
        handleDownloadClick(event, downloadLink);
        return;
      }
      const openTarget = event.target.closest('[data-open-app]');
      if (openTarget) {
        event.preventDefault();
        openDetailModal(openTarget.getAttribute('data-open-app'));
        return;
      }
      if (event.target.closest('a[href]')) return;
      const card = event.target.closest('.app-card');
      if (!card) return;
      if (window.getSelection && String(window.getSelection()).trim()) return;
      const app = findApp(card.getAttribute('data-app-id'));
      if (!app) return;
      if (window.isSayutiHubApp) {
        openDetailModal(app.id);
        return;
      }
      const pageUrl = getPageUrl(app);
      if (pageUrl) window.location.href = pageUrl;
      else openDetailModal(app.id);
    });
  });
}

function toggleFavorite(appId) {
  const added = Sayuti.favorites.toggle(appId);
  favorites = Sayuti.favorites.all();
  updateFavBadge();
  $$('[data-fav="' + String(appId).replace(/"/g, '') + '"]').forEach(function (button) {
    button.classList.toggle('is-active', added);
    button.setAttribute('aria-pressed', added ? 'true' : 'false');
    button.setAttribute('aria-label', added ? 'Hapus dari favorit' : 'Simpan ke favorit');
  });
  renderFavorites();
  Sayuti.toast(added ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit');
}

function updateFavBadge() {
  const count = Sayuti.favorites.count();
  $$('[data-fav-count]').forEach(function (element) { element.textContent = String(count); });
}

function renderFavorites() {
  const grid = $('#favoritesGrid');
  if (!grid) return;
  const list = dbApps.filter(function (app) { return Sayuti.favorites.has(app.id); });
  grid.innerHTML = list.map(cardHtml).join('');
  grid.classList.toggle('is-list', state.viewMode === 'list');
  const empty = $('#favoritesEmpty');
  if (empty) empty.hidden = list.length !== 0;
}

/* ---------- unduhan ---------- */
function bindDownloads() {
  bindCatalogGridEvents();
  const detailBtn = $('#detailDownloadBtn');
  if (detailBtn) {
    detailBtn.addEventListener('click', function (event) {
      const app = findApp(activeAppId);
      if (!app) return;
      handleDownloadClick(event, detailBtn, app);
    });
  }
}

function handleDownloadClick(event, element, explicitApp) {
  const app = explicitApp || findApp(element.getAttribute('data-download') || (element.dataset ? element.dataset.download : ''));
  if (!app) return;
  const url = String(app.downloadUrl || '').trim();
  if (!url || url === '#') {
    event.preventDefault();
    Sayuti.toast('Tautan unduhan belum tersedia untuk aplikasi ini.', { error: true });
    return;
  }
  Sayuti.downloads.bump(app.id, app.downloads);
  renderStats();
  renderAdminTable();
  renderAnalytics();
  if (activeAppId != null && String(activeAppId) === String(app.id)) {
    const el = $('#detailDownloads');
    if (el) el.textContent = formatNumber(getDownloads(app));
  }
  Sayuti.toast('Mengunduh ' + app.title + '...');
}

/* ---------- modal ---------- */
const openModals = [];
let lastFocusedElement = null;

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  if (openModals.indexOf(id) === -1) openModals.push(id);
  if (!lastFocusedElement) lastFocusedElement = document.activeElement;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  window.setTimeout(function () {
    const focusTarget = modal.querySelector('[data-autofocus], input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])');
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  }, 30);
}

function closeModalDirect(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  const index = openModals.indexOf(id);
  if (index !== -1) openModals.splice(index, 1);
  if (!openModals.length && !document.querySelector('.command-overlay.open')) {
    document.body.classList.remove('is-locked');
  }
  if (!openModals.length && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    try { lastFocusedElement.focus({ preventScroll: true }); } catch (e) {}
    lastFocusedElement = null;
  }
}

function closeModal(event, id) {
  if (event && event.target === event.currentTarget) closeModalDirect(id);
}

function bindModals() {
  $$('.modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('mousedown', function (event) {
      if (event.target === overlay) closeModalDirect(overlay.id);
    });
  });

  const loginPin = $('#adminPinInput');
  if (loginPin) {
    loginPin.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        verifyAdminLogin();
      }
    });
  }

  const shareCopy = $('#copyAppShareLink');
  if (shareCopy) shareCopy.addEventListener('click', copyAppShareLink);

  const modalForm = $('#modalReviewForm');
  if (modalForm) modalForm.addEventListener('submit', onModalReviewSubmit);

  const reviewSort = $('#modalReviewSort');
  if (reviewSort) {
    reviewSort.addEventListener('change', function () {
      const app = findApp(activeAppId);
      if (app) renderModalReviews(app);
    });
  }

  const ratingInput = $('#modalRatingInput');
  if (ratingInput) {
    ratingInput.addEventListener('click', function (event) {
      const button = event.target.closest('[data-rating]');
      if (!button) return;
      state.modalRating = Number(button.getAttribute('data-rating')) || 5;
      updateRatingInput(ratingInput, state.modalRating);
    });
    updateRatingInput(ratingInput, state.modalRating);
  }

  const reviewsList = $('#reviewsList');
  if (reviewsList) {
    reviewsList.addEventListener('click', function (event) {
      const helpful = event.target.closest('[data-helpful]');
      if (helpful) {
        Sayuti.reviews.toggleHelpful(helpful.getAttribute('data-helpful'));
        const app = findApp(activeAppId);
        if (app) renderModalReviews(app);
        return;
      }
      const remove = event.target.closest('[data-delete-review]');
      if (remove) {
        const app = findApp(remove.getAttribute('data-review-app'));
        if (!app) return;
        if (!confirm('Hapus ulasan kamu?')) return;
        Sayuti.reviews.remove(app.id, remove.getAttribute('data-delete-review'));
        renderModalReviews(app);
        renderApps();
        renderStats();
        renderAnalytics();
        Sayuti.toast('Ulasan dihapus');
      }
    });
  }
}

function updateRatingInput(container, value) {
  $$('[data-rating]', container).forEach(function (button) {
    const active = Number(button.getAttribute('data-rating')) <= value;
    button.classList.toggle('is-on', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function openDetailModal(appId) {
  const app = findApp(appId);
  if (!app) return;
  activeAppId = app.id;

  const icon = $('#detailIcon');
  if (icon) icon.innerHTML = Sayuti.iconHtml(app);
  const title = $('#detailTitle');
  if (title) title.textContent = app.title;
  const desc = $('#detailDesc');
  if (desc) desc.textContent = app.fullDesc || app.shortDesc || '';
  const version = $('#detailVersion');
  if (version) version.textContent = app.version || 'v1.0';
  const format = $('#detailFormat');
  if (format) format.textContent = app.format || 'APK';
  const downloadsEl = $('#detailDownloads');
  if (downloadsEl) downloadsEl.textContent = formatNumber(getDownloads(app));
  const changelog = $('#detailChangelog');
  if (changelog) changelog.textContent = app.changelog || 'Belum ada changelog.';

  const downloadBtn = $('#detailDownloadBtn');
  if (downloadBtn) {
    const url = String(app.downloadUrl || '').trim();
    downloadBtn.setAttribute('href', url && url !== '#' ? encodeURI(url) : '#');
    downloadBtn.toggleAttribute('download', !!url && url !== '#' && !/^https?:\/\//i.test(url));
  }

  const pageLink = $('#detailPageLink');
  const pageUrl = getPageUrl(app);
  if (pageLink) {
    if (pageUrl) {
      pageLink.href = pageUrl;
      pageLink.hidden = false;
    } else {
      pageLink.hidden = true;
    }
  }

  const ratingInput = $('#modalRatingInput');
  state.modalRating = 5;
  if (ratingInput) updateRatingInput(ratingInput, state.modalRating);

  renderModalReviews(app);
  openModal('detailModal');
}

function reviewItemHtml(app, review) {
  const isOwn = !review.seeded;
  const marked = Sayuti.reviews.hasMarked(review.id);
  const helpful = Sayuti.reviews.helpfulCount(review.id);
  const date = review.createdAt ? Sayuti.formatDate(review.createdAt) : 'Ulasan kurasi';
  return '<article class="review-item">'
    + '<div class="review-avatar">' + escapeHtml(Sayuti.initials(review.name)) + '</div>'
    + '<div class="review-body">'
    + '<div class="review-head">'
    + '<strong>' + escapeHtml(review.name) + '</strong>'
    + '<span class="stars" aria-hidden="true">' + Sayuti.starsHtml(review.rating) + '</span>'
    + '<span class="review-date">' + escapeHtml(date) + '</span>'
    + '</div>'
    + '<p class="review-text">' + escapeHtml(review.comment) + '</p>'
    + '<div class="review-actions">'
    + '<button class="review-action' + (marked ? ' is-on' : '') + '" type="button" data-helpful="' + escapeHtml(review.id) + '"><i class="fa-solid fa-circle-check"></i> Berguna' + (helpful ? ' (' + helpful + ')' : '') + '</button>'
    + (isOwn ? '<button class="review-action danger" type="button" data-delete-review="' + escapeHtml(review.id) + '" data-review-app="' + escapeHtml(app.id) + '"><i class="fa-solid fa-trash"></i> Hapus</button>' : '')
    + '</div>'
    + '</div>'
    + '</article>';
}

function sortedReviews(app) {
  const sortEl = $('#modalReviewSort');
  const sort = sortEl ? sortEl.value : 'newest';
  const list = Sayuti.reviews.forApp(app).slice();
  if (sort === 'rating-desc') return list.sort(function (a, b) { return b.rating - a.rating; });
  if (sort === 'rating-asc') return list.sort(function (a, b) { return a.rating - b.rating; });
  return list.sort(function (a, b) {
    if (a.createdAt && b.createdAt) return new Date(b.createdAt) - new Date(a.createdAt);
    if (a.createdAt) return -1;
    if (b.createdAt) return 1;
    return 0;
  });
}

function ratingBarsHtml(distribution, total) {
  let html = '';
  for (let star = 5; star >= 1; star -= 1) {
    const count = distribution[star] || 0;
    const percent = total ? Math.round((count / total) * 100) : 0;
    html += '<div class="rating-bar-row"><span>' + star + ' <i class="fa-solid fa-star" style="font-size:8px;color:var(--amber)"></i></span>'
      + '<div class="bar-track"><div class="bar-fill" style="width:' + percent + '%"></div></div>'
      + '<strong>' + count + '</strong></div>';
  }
  return html;
}

function renderModalReviews(app) {
  const stats = Sayuti.reviews.stats(app);
  const avg = $('#detailRatingAvg');
  if (avg) avg.textContent = stats.count ? stats.average.toFixed(1) : '0.0';
  const stars = $('#detailRatingStars');
  if (stars) stars.innerHTML = Sayuti.starsHtml(stats.average);
  const count = $('#detailRatingCount');
  if (count) count.textContent = stats.count ? stats.count + ' ulasan' : 'Belum ada ulasan';
  const bars = $('#detailRatingBars');
  if (bars) bars.innerHTML = ratingBarsHtml(stats.distribution, stats.count);

  const list = $('#reviewsList');
  if (!list) return;
  const reviews = sortedReviews(app);
  list.innerHTML = reviews.length
    ? reviews.map(function (review) { return reviewItemHtml(app, review); }).join('')
    : '<div class="review-empty"><i class="fa-solid fa-comments"></i><br>Belum ada ulasan. Jadilah yang pertama!</div>';
}

function onModalReviewSubmit(event) {
  event.preventDefault();
  const app = findApp(activeAppId);
  if (!app) return;
  const nameEl = $('#reviewName');
  const commentEl = $('#reviewComment');
  const errorEl = $('#reviewError');
  const result = Sayuti.reviews.submit(app, {
    name: nameEl ? nameEl.value : '',
    comment: commentEl ? commentEl.value : '',
    rating: state.modalRating
  });
  if (!result.ok) {
    if (errorEl) {
      errorEl.textContent = result.error;
      errorEl.hidden = false;
    }
    return;
  }
  if (errorEl) errorEl.hidden = true;
  if (nameEl) nameEl.value = '';
  if (commentEl) commentEl.value = '';
  state.modalRating = 5;
  const ratingInput = $('#modalRatingInput');
  if (ratingInput) updateRatingInput(ratingInput, state.modalRating);
  renderModalReviews(app);
  renderApps();
  renderStats();
  renderAnalytics();
  Sayuti.toast('Ulasan berhasil dikirim. Terima kasih!');
}

/* ---------- statistik ---------- */
function getTotalDownloads() {
  return dbApps.reduce(function (total, app) { return total + getDownloads(app); }, 0);
}

function renderStats() {
  const totalDownloads = getTotalDownloads();
  const reviewTotal = dbApps.reduce(function (total, app) { return total + Sayuti.reviews.stats(app).count; }, 0);
  let ratingSum = 0;
  let ratedApps = 0;
  dbApps.forEach(function (app) {
    const stats = Sayuti.reviews.stats(app);
    if (stats.count) {
      ratingSum += stats.average * stats.count;
      ratedApps += stats.count;
    }
  });
  const avgRating = ratedApps ? Math.round((ratingSum / ratedApps) * 10) / 10 : 0;

  const heroApps = $('[data-stat-apps]');
  if (heroApps) heroApps.textContent = formatNumber(dbApps.length);
  const heroDownloads = $('[data-stat-downloads]');
  if (heroDownloads) heroDownloads.textContent = Sayuti.formatNumber(totalDownloads);
  const heroRating = $('[data-stat-rating]');
  if (heroRating) heroRating.textContent = avgRating ? avgRating.toFixed(1) : '—';

  const statApps = $('#statTotalApps');
  if (statApps) statApps.textContent = formatNumber(dbApps.length);
  const statDownloads = $('#statTotalDownloads');
  if (statDownloads) statDownloads.textContent = Sayuti.formatNumber(totalDownloads);
  const statReviews = $('#statTotalReviews');
  if (statReviews) statReviews.textContent = Sayuti.formatNumber(reviewTotal);
  const statRating = $('#statAvgRating');
  if (statRating) statRating.textContent = avgRating ? avgRating.toFixed(1) : '—';

  const floatDownloads = $('.float-download strong');
  if (floatDownloads) floatDownloads.textContent = Sayuti.formatCompact(totalDownloads) + '+';
  const floatRating = $('.float-rating strong');
  if (floatRating) floatRating.textContent = (avgRating ? avgRating.toFixed(1) : '—') + ' / 5';
}

/* ---------- admin ---------- */
function bindAdmin() {
  const search = $('#adminSearch');
  if (search) {
    search.addEventListener('input', debounce(renderAdminTable, 120));
  }
  const category = $('#adminCategory');
  if (category) category.addEventListener('change', renderAdminTable);
  const sort = $('#adminSort');
  if (sort) sort.addEventListener('change', renderAdminTable);

  const tbody = $('#adminAppTableBody');
  if (tbody) {
    tbody.addEventListener('click', function (event) {
      const button = event.target.closest('[data-admin-action]');
      if (!button) return;
      const action = button.getAttribute('data-admin-action');
      const id = button.getAttribute('data-id');
      if (action === 'edit') openAppFormModal(id);
      else if (action === 'upload') openQuickApkUpload(id);
      else if (action === 'delete') deleteApp(id);
    });
  }

  const loginBtn = $('#adminLoginBtn');
  if (loginBtn) loginBtn.addEventListener('click', verifyAdminLogin);
}

function renderAdminTable() {
  const tbody = $('#adminAppTableBody');
  if (!tbody) return;
  const search = ($('#adminSearch') && $('#adminSearch').value || '').trim().toLowerCase();
  const category = $('#adminCategory') ? $('#adminCategory').value : 'all';
  const sort = $('#adminSort') ? $('#adminSort').value : 'downloads-desc';

  let list = dbApps.filter(function (app) {
    const matchCategory = category === 'all' || app.category === category;
    const haystack = [app.title, app.category, app.version, app.format].join(' ').toLowerCase();
    return matchCategory && (!search || haystack.indexOf(search) !== -1);
  });

  list.sort(function (a, b) {
    if (sort === 'name-asc') return String(a.title).localeCompare(String(b.title), 'id');
    if (sort === 'rating-desc') return Sayuti.reviews.stats(b).average - Sayuti.reviews.stats(a).average;
    if (sort === 'newest') return Number(b.id) - Number(a.id);
    return getDownloads(b) - getDownloads(a);
  });

  const countLabel = $('#adminTableCount');
  if (countLabel) countLabel.textContent = list.length + ' dari ' + dbApps.length + ' aplikasi';

  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="table-empty">Tidak ada aplikasi yang cocok dengan filter.</td></tr>';
    return;
  }

  tbody.innerHTML = list.map(function (app) {
    const stats = Sayuti.reviews.stats(app);
    const tone = app.category === 'android' ? 2 : (app.category === 'windows' ? 1 : 3);
    const status = app.status ? '<span class="badge badge-' + escapeHtml(String(app.status).toLowerCase().replace(/[^a-z]/g, '')) + '">' + escapeHtml(app.status) + '</span>' : '';
    return '<tr>'
      + '<td><div class="table-app"><div class="app-icon tone-' + tone + '">' + Sayuti.iconHtml(app) + '</div><div><strong>' + escapeHtml(app.title) + '</strong><span>' + escapeHtml(app.format || 'APK') + ' · ' + escapeHtml(String(app.id)) + '</span></div></div></td>'
      + '<td><span class="badge badge-cat">' + escapeHtml(Sayuti.categoryLabel(app.category)) + '</span> ' + status + '</td>'
      + '<td>' + escapeHtml(app.version || '—') + '</td>'
      + '<td>' + formatNumber(getDownloads(app)) + '</td>'
      + '<td>' + (stats.count ? '<strong style="color:var(--amber)">★</strong> ' + stats.average.toFixed(1) + ' <span style="color:var(--faint)">(' + stats.count + ')</span>' : '<span style="color:var(--faint)">—</span>') + '</td>'
      + '<td><div class="table-actions">'
      + '<button class="table-btn upload" type="button" data-admin-action="upload" data-id="' + escapeHtml(app.id) + '" title="Upload APK / logo"><i class="fa-solid fa-upload"></i></button>'
      + '<button class="table-btn" type="button" data-admin-action="edit" data-id="' + escapeHtml(app.id) + '" title="Edit aplikasi"><i class="fa-solid fa-pen"></i></button>'
      + '<button class="table-btn danger" type="button" data-admin-action="delete" data-id="' + escapeHtml(app.id) + '" title="Hapus aplikasi"><i class="fa-solid fa-trash"></i></button>'
      + '</div></td>'
      + '</tr>';
  }).join('');
}

function renderAnalytics() {
  const chart = $('#chartDownloads');
  if (chart) {
    const top = dbApps.slice().sort(function (a, b) { return getDownloads(b) - getDownloads(a); }).slice(0, 6);
    const max = top.reduce(function (highest, app) { return Math.max(highest, getDownloads(app)); }, 0);
    chart.innerHTML = top.length
      ? top.map(function (app) {
        const value = getDownloads(app);
        const width = max ? Math.max(2, Math.round((value / max) * 100)) : 0;
        return '<div class="bar-row"><span class="bar-name" title="' + escapeHtml(app.title) + '">' + escapeHtml(app.title) + '</span>'
          + '<div class="bar-track"><div class="bar-fill" style="width:' + width + '%"></div></div>'
          + '<span class="bar-value">' + Sayuti.formatCompact(value) + '</span></div>';
      }).join('')
      : '<p class="panel-sub">Belum ada data unduhan.</p>';
  }

  const donut = $('#categoryDonut');
  if (donut) {
    const colors = { android: '#60a5fa', windows: '#a78bfa', tools: '#34d399' };
    const labels = { android: 'Android', windows: 'Windows', tools: 'Tools' };
    const categories = ['android', 'windows', 'tools'];
    const total = dbApps.length || 1;
    let angle = 0;
    const stops = [];
    const legend = [];
    categories.forEach(function (category) {
      const count = dbApps.filter(function (app) { return app.category === category; }).length;
      const percent = (count / total) * 100;
      if (percent > 0) {
        stops.push(colors[category] + ' ' + angle.toFixed(2) + '% ' + (angle + percent).toFixed(2) + '%');
        angle += percent;
      }
      legend.push('<div class="legend-item"><span class="legend-dot" style="background:' + colors[category] + '"></span>' + labels[category] + '<strong>' + count + '</strong></div>');
    });
    donut.style.background = stops.length ? 'conic-gradient(' + stops.join(',') + ')' : 'var(--surface-3)';
    const donutTotal = $('#donutTotal');
    if (donutTotal) donutTotal.textContent = String(dbApps.length);
    const legendEl = $('#categoryLegend');
    if (legendEl) legendEl.innerHTML = legend.join('');
  }
}

async function deleteApp(appId) {
  const app = findApp(appId);
  if (!app) return;
  if (!confirm('Hapus aplikasi "' + app.title + '" dari katalog? Tindakan ini akan disinkronkan ke GitHub.')) return;
  const backup = dbApps.slice();
  dbApps = dbApps.filter(function (item) { return String(item.id) !== String(appId); });
  renderAdminTable();
  renderApps();
  renderFavorites();
  renderStats();
  renderAnalytics();
  try {
    await sayutiSyncCatalog();
    Sayuti.toast('Aplikasi "' + app.title + '" dihapus');
  } catch (error) {
    dbApps = backup;
    renderAdminTable();
    renderApps();
    renderFavorites();
    renderStats();
    renderAnalytics();
    Sayuti.toast('Gagal menghapus: ' + error.message, { error: true, duration: 5000 });
  }
}

function openAdminLoginModal() {
  if (isAdminLoggedIn) {
    switchView('admin');
    return;
  }
  openModal('adminLoginModal');
}

async function verifyAdminLogin() {
  const input = $('#adminPinInput');
  const button = $('#adminLoginBtn');
  const pin = input ? input.value.trim() : '';
  if (!pin) {
    Sayuti.toast('Masukkan PIN administrator.', { error: true });
    if (input) input.focus();
    return;
  }
  if (button) {
    button.disabled = true;
    button.dataset.original = button.innerHTML;
    button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Memeriksa...';
  }
  try {
    await sayutiWorkerLogin(pin);
    isAdminLoggedIn = true;
    if (input) input.value = '';
    closeModalDirect('adminLoginModal');
    switchView('admin', { silent: true });
    try { history.replaceState(null, '', '#admin'); } catch (e) {}
    Sayuti.toast('Berhasil masuk panel admin');
  } catch (error) {
    Sayuti.toast(error.message || 'Login admin gagal.', { error: true, duration: 4500 });
    if (input) input.focus();
  } finally {
    if (button) {
      button.disabled = false;
      button.innerHTML = button.dataset.original || '<i class="fa-solid fa-right-to-bracket"></i> Masuk ke panel';
    }
  }
}

function logoutAdmin() {
  sayutiClearAdminSession();
  isAdminLoggedIn = false;
  switchView('home');
  renderAdminTable();
  Sayuti.toast('Keluar dari panel admin');
}

function exportCatalogJSON() {
  const payload = {
    exportedAt: new Date().toISOString(),
    version: APP_VERSION_LABEL,
    apps: dbApps,
    localReviews: Sayuti.reviews.read()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sayutihub-catalog-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  Sayuti.toast('Katalog diekspor sebagai JSON');
}

/* ---------- command palette ---------- */
function bindCommandPalette() {
  const palette = $('#commandPalette');
  const trigger = $('#commandTrigger');
  if (!palette) return;

  if (trigger) trigger.addEventListener('click', openCommandPalette);

  palette.addEventListener('mousedown', function (event) {
    if (event.target === palette) closeCommandPalette();
  });

  const input = $('#commandInput');
  if (input) {
    input.addEventListener('input', function () { renderCommandResults(input.value); });
    input.addEventListener('keydown', onCommandKeyDown);
  }

  const results = $('#commandResults');
  if (results) {
    results.addEventListener('click', function (event) {
      const item = event.target.closest('[data-command-index]');
      if (!item) return;
      const index = Number(item.getAttribute('data-command-index'));
      runCommandItem(state.commandItems[index]);
    });
    results.addEventListener('mousemove', function (event) {
      const item = event.target.closest('[data-command-index]');
      if (!item) return;
      const index = Number(item.getAttribute('data-command-index'));
      if (index !== state.commandIndex) {
        state.commandIndex = index;
        updateCommandActive();
      }
    });
  }
}

function openCommandPalette() {
  const palette = $('#commandPalette');
  if (!palette) return;
  lastFocusedElement = document.activeElement;
  palette.classList.add('open');
  palette.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  const input = $('#commandInput');
  if (input) {
    input.value = '';
    input.focus();
  }
  renderCommandResults('');
}

function closeCommandPalette() {
  const palette = $('#commandPalette');
  if (!palette) return;
  palette.classList.remove('open');
  palette.setAttribute('aria-hidden', 'true');
  if (!openModals.length) document.body.classList.remove('is-locked');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    try { lastFocusedElement.focus({ preventScroll: true }); } catch (e) {}
  }
  lastFocusedElement = null;
}

function renderCommandResults(query) {
  const results = $('#commandResults');
  if (!results) return;
  const q = String(query || '').trim().toLowerCase();
  const actions = [
    { id: 'action-catalog', label: 'Buka katalog aplikasi', hint: 'Beranda', icon: 'fa-grid-2', run: function () { closeCommandPalette(); switchView('home'); const c = $('#katalog'); if (c) c.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'action-favorites', label: 'Lihat aplikasi favorit', hint: 'Koleksi pribadi', icon: 'fa-heart', run: function () { closeCommandPalette(); switchView('favorites'); } },
    { id: 'action-theme', label: 'Ganti tema terang / gelap', hint: 'Tampilan', icon: 'fa-sun', run: function () { closeCommandPalette(); Sayuti.theme.toggle(); } },
    { id: 'action-admin', label: 'Panel admin', hint: 'Kelola katalog', icon: 'fa-user-shield', run: function () { closeCommandPalette(); openAdminLoginModal(); } },
    { id: 'action-github', label: 'Buka repositori GitHub', hint: 'Eksternal', icon: 'fa-github', run: function () { closeCommandPalette(); window.open('https://github.com/sayut303-dot/sayuti.my.id', '_blank', 'noopener'); } }
  ].filter(function (action) { return !q || action.label.toLowerCase().indexOf(q) !== -1; });

  const apps = dbApps.filter(function (app) {
    if (!q) return true;
    return [app.title, app.shortDesc, Sayuti.categoryLabel(app.category), app.version].join(' ').toLowerCase().indexOf(q) !== -1;
  }).slice(0, q ? 8 : 5);

  state.commandItems = [];
  let html = '';

  if (apps.length) {
    html += '<div class="command-group-label">Aplikasi</div>';
    apps.forEach(function (app) {
      const index = state.commandItems.length;
      state.commandItems.push({ type: 'app', app: app });
      const tone = app.category === 'android' ? 2 : (app.category === 'windows' ? 1 : 3);
      html += '<button class="command-item" type="button" role="option" data-command-index="' + index + '">'
        + '<span class="app-icon tone-' + tone + '">' + Sayuti.iconHtml(app) + '</span>'
        + '<span class="command-item-body"><strong>' + escapeHtml(app.title) + '</strong><span>' + escapeHtml(app.shortDesc || Sayuti.categoryLabel(app.category)) + '</span></span>'
        + '<kbd>↵</kbd></button>';
    });
  }

  if (actions.length) {
    html += '<div class="command-group-label">Aksi</div>';
    actions.forEach(function (action) {
      const index = state.commandItems.length;
      state.commandItems.push({ type: 'action', action: action });
      html += '<button class="command-item" type="button" role="option" data-command-index="' + index + '">'
        + '<span class="command-item-icon"><i class="fa-solid ' + action.icon + '"></i></span>'
        + '<span class="command-item-body"><strong>' + escapeHtml(action.label) + '</strong><span>' + escapeHtml(action.hint) + '</span></span>'
        + '</button>';
    });
  }

  if (!state.commandItems.length) {
    html = '<div class="command-empty"><i class="fa-solid fa-magnifying-glass"></i><br>Tidak ada hasil untuk “' + escapeHtml(query) + '”.</div>';
  }

  state.commandIndex = 0;
  results.innerHTML = html;
  updateCommandActive();
}

function updateCommandActive() {
  const results = $('#commandResults');
  if (!results) return;
  $$('[data-command-index]', results).forEach(function (item) {
    const active = Number(item.getAttribute('data-command-index')) === state.commandIndex;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', active ? 'true' : 'false');
    if (active && item.scrollIntoView) item.scrollIntoView({ block: 'nearest' });
  });
}

function onCommandKeyDown(event) {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    if (!state.commandItems.length) return;
    state.commandIndex = (state.commandIndex + 1) % state.commandItems.length;
    updateCommandActive();
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (!state.commandItems.length) return;
    state.commandIndex = (state.commandIndex - 1 + state.commandItems.length) % state.commandItems.length;
    updateCommandActive();
  } else if (event.key === 'Enter') {
    event.preventDefault();
    const item = state.commandItems[state.commandIndex];
    if (item) runCommandItem(item);
  } else if (event.key === 'Escape') {
    event.preventDefault();
    closeCommandPalette();
  }
}

function runCommandItem(item) {
  if (!item) return;
  if (item.type === 'action') {
    if (item.action && typeof item.action.run === 'function') item.action.run();
    return;
  }
  if (item.type === 'app') {
    closeCommandPalette();
    const app = item.app;
    const pageUrl = getPageUrl(app);
    if (pageUrl && !window.isSayutiHubApp) window.location.href = pageUrl;
    else openDetailModal(app.id);
  }
}

/* ---------- keyboard global ---------- */
function bindGlobalKeys() {
  document.addEventListener('keydown', function (event) {
    const tag = (event.target && event.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || event.target.isContentEditable;

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      const palette = $('#commandPalette');
      if (palette && palette.classList.contains('open')) closeCommandPalette();
      else openCommandPalette();
      return;
    }

    if (event.key === '/' && !typing) {
      event.preventDefault();
      const search = $('#searchInput');
      if (search && state.currentView === 'home') {
        search.focus();
        search.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
      } else {
        openCommandPalette();
      }
      return;
    }

    if (event.key === 'Escape') {
      const palette = $('#commandPalette');
      if (palette && palette.classList.contains('open')) {
        closeCommandPalette();
        return;
      }
      if (openModals.length) {
        closeModalDirect(openModals[openModals.length - 1]);
        return;
      }
      closeAppDrawer();
    }

    if (event.key === 'Tab' && (openModals.length || ($('#commandPalette') && $('#commandPalette').classList.contains('open')))) {
      const scope = $('#commandPalette').classList.contains('open') ? $('#commandPalette') : document.getElementById(openModals[openModals.length - 1]);
      if (!scope) return;
      const focusable = $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', scope)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* ---------- URL params & deep link ---------- */
function handleUrlParams() {
  const params = new URLSearchParams(location.search);
  const query = params.get('q');
  if (query) {
    state.query = query;
    const search = $('#searchInput');
    if (search) {
      search.value = query;
      const clear = $('#searchClear');
      if (clear) clear.hidden = false;
    }
    renderApps();
  }
  const appId = params.get('app');
  if (appId) {
    const app = findApp(appId);
    if (!app) return;
    const pageUrl = getPageUrl(app);
    if (pageUrl) {
      window.location.replace(pageUrl);
      return;
    }
    openDetailModal(app.id);
  }
}

/* ---------- brand / footer ---------- */
function updateCopyright() {
  const year = $('#copyrightYear');
  if (year) year.textContent = String(new Date().getFullYear());
  const version = $('#aboutVersion');
  if (version) version.textContent = APP_VERSION_LABEL;
  const versionApp = $('#aboutVersionApp');
  if (versionApp) versionApp.textContent = APP_VERSION_LABEL;
}

/* ---------- PWA ---------- */
function setupInstallPrompt() {
  const button = $('#installBtn');
  let promptEvent = null;
  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    promptEvent = event;
    if (button) button.hidden = false;
  });
  if (button) {
    button.addEventListener('click', async function () {
      if (!promptEvent) return;
      promptEvent.prompt();
      try {
        const choice = await promptEvent.userChoice;
        Sayuti.toast(choice.outcome === 'accepted' ? 'SayutiHub dipasang!' : 'Pemasangan dibatalkan');
      } catch (e) {}
      promptEvent = null;
      button.hidden = true;
    });
  }
  window.addEventListener('appinstalled', function () {
    if (button) button.hidden = true;
    Sayuti.toast('SayutiHub berhasil dipasang');
  });
  if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches && button) {
    button.hidden = true;
  }
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function (error) {
      console.warn('[SayutiHub] Service worker gagal didaftarkan:', error);
    });
  });
}

function bindConnectivity() {
  window.addEventListener('online', function () { Sayuti.toast('Koneksi kembali terhubung'); });
  window.addEventListener('offline', function () { Sayuti.toast('Kamu sedang offline. Beberapa fitur dibatasi.', { error: true, duration: 4000 }); });
}

/* ---------- mode aplikasi (WebView) ---------- */
function isSayutiHubApp() {
  const ua = navigator.userAgent || '';
  if (ua.indexOf('SayutiHub/') !== -1) return true;
  return /Android/.test(ua) && /wv/.test(ua) && !/Chrome/.test(ua);
}

function setupAppMode() {
  const appMode = isSayutiHubApp();
  window.isSayutiHubApp = appMode;
  if (!appMode) return false;

  document.body.classList.add('in-app');
  const installBtn = $('#installBtn');
  if (installBtn) installBtn.hidden = true;
  loadAppMenu();
  renderBottomNav();
  bindCatalogGridEvents();
  switchView('apps', { silent: true, noScroll: true });
  return true;
}

async function loadAppMenu() {
  try {
    const response = await fetch('menu-app.json?v=' + Date.now());
    const data = await response.json();
    window.appMenuData = data;
    window.appMenuVersion = data.version;
    $$('#appVersion, #aboutVersionApp').forEach(function (el) { el.textContent = data.version || APP_VERSION_LABEL; });
  } catch (error) {
    window.appMenuData = {
      menu: [
        { id: 'apps', label: 'Aplikasi', icon: 'fa-cubes-stacked', action: 'view:apps' },
        { id: 'favorites', label: 'Favorit', icon: 'fa-heart', action: 'view:favorites', badge: 'favCount' },
        { id: 'updates', label: 'Cek Update', icon: 'fa-arrows-rotate', action: 'checkUpdate' },
        { id: 'github', label: 'GitHub', icon: 'fa-brands fa-github', action: 'url:https://github.com/sayut303-dot/sayuti.my.id', external: true },
        { id: 'settings', label: 'Pengaturan', icon: 'fa-gear', action: 'view:settings' }
      ],
      appConfig: { defaultView: 'apps', showSearch: true }
    };
  }
  renderBottomNav();
}

function renderBottomNav() {
  const bottomNav = $('#bottomNav');
  const drawerMenu = $('#appDrawerMenu');
  if (!bottomNav || !window.appMenuData) return;
  const menu = Array.isArray(window.appMenuData.menu) ? window.appMenuData.menu : [];
  let navHtml = '';
  let drawerHtml = '';

  menu.forEach(function (item, index) {
    const badge = item.badge ? '<span id="' + escapeHtml(item.badge) + '" class="nav-badge" data-fav-count>0</span>' : '';
    const icon = item.icon && item.icon.indexOf('fa-brands ') === 0 ? item.icon : 'fa-solid ' + (item.icon || 'fa-cubes-stacked');
    const onClick = item.external
      ? 'window.open(' + JSON.stringify(String(item.action || '').replace('url:', '')) + ', "_blank", "noopener")'
      : String(item.action || '').indexOf('view:') === 0
        ? 'switchView(' + JSON.stringify(String(item.action).replace('view:', '').replace('view:home', 'apps')) + ')'
        : String(item.action || '').indexOf('checkUpdate') === 0
          ? 'checkAppUpdate(event)'
          : '';
    const label = escapeHtml(item.label || '');
    navHtml += '<button class="bottom-nav-item' + (index === 0 ? ' active' : '') + '" type="button" onclick="' + escapeHtml(onClick) + '" data-view="' + escapeHtml(item.id) + '">'
      + '<i class="' + icon + '"></i><span>' + label + '</span>' + badge + '</button>';
    drawerHtml += '<button class="drawer-menu-item" type="button" onclick="' + escapeHtml(onClick) + '"><i class="' + icon + '"></i><span>' + label + '</span></button>';
  });

  bottomNav.innerHTML = navHtml;
  if (drawerMenu) drawerMenu.innerHTML = drawerHtml;
  updateFavBadge();
}

function updateBottomNavActive(viewId) {
  $$('.bottom-nav-item').forEach(function (button) {
    button.classList.toggle('active', button.getAttribute('data-view') === viewId);
  });
}

function toggleAppDrawer() {
  const drawer = $('#appDrawer');
  if (!drawer) return;
  const open = !drawer.classList.contains('open');
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
}

function closeAppDrawer() {
  const drawer = $('#appDrawer');
  if (!drawer) return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
}

/* ---------- pengaturan mode aplikasi ---------- */
async function checkAppUpdate(event) {
  const button = event && event.target ? event.target.closest('button') : null;
  if (button) {
    button.disabled = true;
    button.dataset.original = button.innerHTML;
    button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
  }
  try {
    const response = await fetch('menu-app.json?v=' + Date.now());
    const data = await response.json();
    const latest = String(data.version || '1.0');
    const match = String(navigator.userAgent || '').match(/SayutiHub\/([\d.]+)/i);
    const current = match ? match[1] : latest;
    if (Number(latest) > Number(current)) {
      Sayuti.toast('Versi baru v' + latest + ' tersedia. Mengunduh...');
      window.location.href = 'https://sayuti.my.id/SayutiHub-app.apk';
    } else {
      Sayuti.toast('SayutiHub sudah versi terbaru (v' + current + ')');
    }
  } catch (error) {
    Sayuti.toast('Gagal memeriksa update: ' + error.message, { error: true });
  } finally {
    if (button) {
      button.disabled = false;
      button.innerHTML = button.dataset.original || '<i class="fa-solid fa-download"></i> Cek';
    }
  }
}

function clearLocalData() {
  if (!confirm('Hapus semua data lokal? Favorit, ulasan, penghitung unduhan, dan sesi admin akan dihapus.')) return;
  try {
    localStorage.removeItem(Sayuti.keys.favorites);
    localStorage.removeItem(Sayuti.keys.downloads);
    localStorage.removeItem(Sayuti.keys.reviews);
    localStorage.removeItem(Sayuti.keys.helpful);
  } catch (e) {}
  Sayuti.reviews.reset();
  Sayuti.downloads.reset();
  sayutiClearAdminSession();
  isAdminLoggedIn = false;
  favorites = [];
  updateFavBadge();
  renderApps();
  renderFavorites();
  renderStats();
  renderAnalytics();
  renderAdminTable();
  Sayuti.toast('Data lokal berhasil dibersihkan');
}

async function clearServiceWorker() {
  if (!confirm('Bersihkan cache dan muat ulang halaman?')) return;
  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map(function (registration) { return registration.unregister(); }));
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(function (key) { return caches.delete(key); }));
    }
    Sayuti.toast('Cache dibersihkan. Memuat ulang...');
    window.setTimeout(function () { window.location.reload(); }, 900);
  } catch (error) {
    Sayuti.toast('Gagal membersihkan cache: ' + error.message, { error: true });
  }
}

/* ---------- bagikan & QR ---------- */
let qrLoader = null;

function loadQrLib() {
  if (window.qrcode) return Promise.resolve(window.qrcode);
  if (qrLoader) return qrLoader;
  qrLoader = new Promise(function (resolve, reject) {
    const script = document.createElement('script');
    script.src = 'js/vendor/qrcode.min.js';
    script.async = true;
    script.onload = function () {
      if (window.qrcode) resolve(window.qrcode);
      else reject(new Error('Pustaka QR tidak tersedia.'));
    };
    script.onerror = function () { reject(new Error('Gagal memuat pustaka QR.')); };
    document.head.appendChild(script);
  });
  return qrLoader;
}

function shareUrlFor(app) {
  if (app) {
    const pageUrl = getPageUrl(app);
    if (pageUrl) return location.origin + '/' + pageUrl.replace(/^\/+/, '');
    return location.origin + '/?app=' + encodeURIComponent(app.id);
  }
  return location.origin + '/';
}

async function openShareModal() {
  const app = activeAppId != null ? findApp(activeAppId) : null;
  const modal = $('#shareModal');
  if (!modal) return;
  const url = shareUrlFor(app);
  modal.dataset.shareUrl = url;
  const title = $('#shareAppTitle');
  if (title) title.textContent = app ? 'Bagikan ' + app.title : 'Bagikan halaman ini';
  const image = $('#qrImg');
  if (image) {
    image.removeAttribute('src');
    image.setAttribute('aria-busy', 'true');
  }
  openModal('shareModal');
  try {
    const qrlib = await loadQrLib();
    const qr = qrlib(0, 'M');
    qr.addData(url);
    qr.make();
    const svg = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    if (image) {
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      image.alt = 'QR Code ' + (app ? app.title : 'halaman ini');
    }
  } catch (error) {
    Sayuti.toast('QR gagal dibuat. Gunakan tombol salin tautan.', { error: true });
  } finally {
    if (image) image.removeAttribute('aria-busy');
  }
}

async function copyAppShareLink() {
  const modal = $('#shareModal');
  const url = (modal && modal.dataset.shareUrl) || location.origin + '/';
  const copied = await Sayuti.copyText(url);
  Sayuti.toast(copied ? 'Tautan disalin: ' + url : 'Salin manual: ' + url, { error: !copied, duration: copied ? 2800 : 5000 });
}

async function shareAppNative() {
  const modal = $('#shareModal');
  const url = (modal && modal.dataset.shareUrl) || location.origin + '/';
  const result = await Sayuti.share({ title: document.title, text: 'Cek aplikasi ini di SayutiHub', url: url });
  if (result === 'copied') Sayuti.toast('Tautan disalin');
  else if (result === 'failed') Sayuti.toast('Gagal membagikan tautan', { error: true });
}

/* =========================================================
   ADMIN — login, upload, sinkronisasi katalog
   ========================================================= */
function sayutiGetAdminSession() {
  const stored = (function () {
    try { return sessionStorage.getItem('sayuti_admin_session') || ''; } catch (e) { return ''; }
  })();
  const shared = window.__sayutiAdminSession || stored || sayutiAdminSession || '';
  if (shared) {
    sayutiAdminSession = shared;
    window.__sayutiAdminSession = shared;
  }
  return shared;
}

function sayutiClearAdminSession() {
  sayutiAdminSession = '';
  window.__sayutiAdminSession = '';
  try { sessionStorage.removeItem('sayuti_admin_session'); } catch (e) {}
}

async function sayutiWorkerLogin(pin) {
  const response = await fetch(SAYUTI_UPLOAD_API + '/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin: pin })
  });
  const data = await response.json().catch(function () { return {}; });
  if (!response.ok || !data.ok || !data.token) {
    throw new Error(data.error || 'Login Worker gagal (HTTP ' + response.status + ').');
  }
  sayutiAdminSession = data.token;
  window.__sayutiAdminSession = data.token;
  try { sessionStorage.setItem('sayuti_admin_session', data.token); } catch (e) {}
  return true;
}

async function sayutiUploadApk(file, path, onProgress) {
  const session = sayutiGetAdminSession();
  if (!session) throw new Error('Sesi admin belum aktif. Login kembali melalui panel admin.');
  return new Promise(function (resolve, reject) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', SAYUTI_UPLOAD_API + '/upload?path=' + encodeURIComponent(path), true);
    xhr.setRequestHeader('Authorization', 'Bearer ' + session);
    xhr.setRequestHeader('Content-Type', 'application/vnd.android.package-archive');
    xhr.upload.onprogress = function (event) {
      if (event.lengthComputable && onProgress) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = function () {
      let data = {};
      try { data = JSON.parse(xhr.responseText || '{}'); } catch (e) {}
      if (xhr.status >= 200 && xhr.status < 300 && data.ok) resolve(data);
      else {
        if (xhr.status === 401) sayutiClearAdminSession();
        reject(new Error(data.error || 'Upload gagal (HTTP ' + xhr.status + ').'));
      }
    };
    xhr.onerror = function () { reject(new Error('Koneksi terputus saat mengirim APK.')); };
    xhr.ontimeout = function () { reject(new Error('Upload melewati batas waktu.')); };
    xhr.timeout = 600000;
    xhr.send(file);
  });
}

async function sayutiUploadIcon(file, path, onProgress) {
  const session = sayutiGetAdminSession();
  if (!session) throw new Error('Sesi admin belum aktif. Login kembali.');
  return new Promise(function (resolve, reject) {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', SAYUTI_UPLOAD_API + '/icon?path=' + encodeURIComponent(path), true);
    xhr.setRequestHeader('Authorization', 'Bearer ' + session);
    xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
    xhr.upload.onprogress = function (event) {
      if (event.lengthComputable && onProgress) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = function () {
      let data = {};
      try { data = JSON.parse(xhr.responseText || '{}'); } catch (e) {}
      if (xhr.status >= 200 && xhr.status < 300 && data.ok) resolve(data);
      else {
        if (xhr.status === 401) sayutiClearAdminSession();
        reject(new Error(data.error || 'Upload logo gagal (HTTP ' + xhr.status + ').'));
      }
    };
    xhr.onerror = function () { reject(new Error('Koneksi terputus saat mengirim logo.')); };
    xhr.ontimeout = function () { reject(new Error('Upload logo melewati batas waktu.')); };
    xhr.timeout = 180000;
    xhr.send(file);
  });
}

async function sayutiPrepareQuickIcon(file) {
  const originalName = file.name || 'logo';
  const extension = originalName.split('.').pop().toLowerCase();
  const detectedType = file.type || ({ png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml' }[extension] || '');
  if (['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'].indexOf(detectedType) === -1) {
    throw new Error('Format logo tidak didukung. Gunakan PNG, JPG, WebP, atau SVG.');
  }
  let blob = file;
  let name = originalName.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/_+/g, '_');
  if (detectedType !== 'image/svg+xml') {
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 1024 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Browser tidak dapat memproses gambar.');
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      blob = await new Promise(function (resolve, reject) {
        canvas.toBlob(function (result) { result ? resolve(result) : reject(new Error('Kompresi gambar gagal.')); }, 'image/webp', 0.88);
      });
      name = name.replace(/\.[^.]+$/, '') + '.webp';
    } catch (error) {
      console.warn('Kompresi logo gagal:', error);
      if (file.size > 5 * 1024 * 1024) throw new Error('Gambar terlalu besar untuk diproses.');
    }
  } else if (file.size > 5 * 1024 * 1024) {
    throw new Error('SVG terlalu besar (maksimal 5 MB).');
  }
  if (blob.size > 5 * 1024 * 1024) throw new Error('Ukuran logo setelah diproses masih lebih dari 5 MB.');
  return { blob: new Blob([blob], { type: blob.type || detectedType }), name: 'logo_' + Date.now() + '_' + name };
}

async function sayutiSyncCatalog(onProgress) {
  const session = sayutiGetAdminSession();
  if (!session) throw new Error('Sesi admin belum aktif. Login kembali melalui panel admin.');
  if (onProgress) onProgress(10, 'Mengirim data katalog...');
  const response = await fetch(SAYUTI_UPLOAD_API + '/catalog', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + session, 'Content-Type': 'application/json' },
    body: JSON.stringify({ apps: dbApps })
  });
  const data = await response.json().catch(function () { return {}; });
  if (!response.ok || !data.ok) {
    if (response.status === 401) sayutiClearAdminSession();
    throw new Error(data.error || 'Sinkronisasi katalog gagal (HTTP ' + response.status + ').');
  }
  if (onProgress) onProgress(100, 'Katalog berhasil disimpan.');
  return data;
}

/* ---------- form aplikasi ---------- */
function openAppFormModal(appId) {
  const editId = $('#editAppId');
  if (editId) editId.value = appId || '';
  const isEdit = appId != null && appId !== '';
  const app = isEdit ? findApp(appId) : null;

  const title = $('#formModalTitle');
  if (title) title.textContent = app ? 'Edit aplikasi' : 'Tambah aplikasi';

  const fields = {
    inputTitle: app ? app.title : '',
    inputCategory: app ? app.category : 'android',
    inputStatus: app ? app.status || '' : '',
    inputIcon: app && String(app.icon || '').indexOf('fa-') === 0 ? app.icon : '',
    inputShortDesc: app ? app.shortDesc : '',
    inputFullDesc: app ? app.fullDesc : '',
    inputVersion: app ? app.version : '',
    inputFormat: app ? app.format : 'APK File',
    inputDownloadUrl: app ? app.downloadUrl : '',
    inputChangelog: app ? app.changelog : ''
  };
  Object.keys(fields).forEach(function (id) {
    const field = document.getElementById(id);
    if (field) field.value = fields[id] || '';
  });
  const apkInput = $('#inputApkFile');
  if (apkInput) apkInput.value = '';
  const iconInput = $('#inputIconFile');
  if (iconInput) iconInput.value = '';
  const progress = $('#appFormProgressWrap');
  if (progress) progress.classList.remove('is-visible');
  openModal('appFormModal');
}

function setAppFormProgress(percent, message) {
  const wrap = $('#appFormProgressWrap');
  const bar = $('#appFormProgressBar');
  const label = $('#appFormProgressPercent');
  const status = $('#appFormProgressStatus');
  if (wrap) wrap.classList.add('is-visible');
  const value = Math.max(0, Math.min(100, Math.round(percent)));
  if (bar) {
    bar.style.width = value + '%';
    bar.setAttribute('aria-valuenow', String(value));
  }
  if (label) label.textContent = value + '%';
  if (status && message) status.textContent = message;
}

async function saveAppFromForm() {
  const titleEl = $('#inputTitle');
  const title = titleEl ? titleEl.value.trim() : '';
  const idEl = $('#editAppId');
  const id = idEl ? idEl.value : '';
  const apkFileInput = $('#inputApkFile') ? $('#inputApkFile').files[0] : null;
  const iconFileInput = $('#inputIconFile') ? $('#inputIconFile').files[0] : null;

  if (!title) {
    Sayuti.toast('Nama aplikasi wajib diisi.', { error: true });
    if (titleEl) titleEl.focus();
    return;
  }

  setAppFormProgress(2, 'Memeriksa data aplikasi...');
  let downloadUrl = $('#inputDownloadUrl') ? $('#inputDownloadUrl').value.trim() : '#';
  let format = $('#inputFormat') ? $('#inputFormat').value.trim() : 'APK File';
  let iconValue = $('#inputIcon') && $('#inputIcon').value.trim() ? $('#inputIcon').value.trim() : 'fa-cubes-stacked';

  if (apkFileInput) {
    if (!/\.apk$/i.test(apkFileInput.name)) {
      Sayuti.toast('File harus berformat .apk', { error: true });
      return;
    }
    if (apkFileInput.size > 25 * 1024 * 1024) {
      Sayuti.toast('Ukuran APK maksimal 25 MB.', { error: true });
      return;
    }
    const existingApp = id ? findApp(id) : null;
    const previousUrl = existingApp && typeof existingApp.downloadUrl === 'string' ? existingApp.downloadUrl.trim() : '';
    const isRepoFile = previousUrl && previousUrl !== '#' && !/^https?:\/\//i.test(previousUrl) && !/^data:/i.test(previousUrl) && previousUrl.charAt(0) !== '/';
    const fileName = isRepoFile ? previousUrl : apkFileInput.name;
    try {
      setAppFormProgress(8, 'Mengunggah APK melalui server...');
      await sayutiUploadApk(apkFileInput, fileName, function (percent) {
        setAppFormProgress(8 + percent * 0.62, 'Mengirim APK (' + percent + '%)...');
      });
      downloadUrl = fileName;
      format = 'APK File';
    } catch (error) {
      setAppFormProgress(0, 'Gagal: ' + error.message);
      Sayuti.toast('Gagal upload APK: ' + error.message, { error: true, duration: 5000 });
      return;
    }
  }

  if (iconFileInput) {
    setAppFormProgress(76, 'Memproses logo aplikasi...');
    try {
      const prepared = await sayutiPrepareQuickIcon(iconFileInput);
      setAppFormProgress(82, 'Mengunggah logo melalui server...');
      const uploaded = await sayutiUploadIcon(prepared.blob, prepared.name, function (percent) {
        setAppFormProgress(82 + percent * 0.06, 'Mengunggah logo (' + percent + '%)...');
      });
      iconValue = uploaded.url || uploaded.publicUrl || uploaded.public_url || uploaded.fileUrl || uploaded.file_url || prepared.name;
    } catch (error) {
      setAppFormProgress(0, 'Gagal: ' + error.message);
      Sayuti.toast('Gagal upload logo: ' + error.message, { error: true, duration: 5000 });
      return;
    }
  }

  const appData = {
    title: title,
    category: $('#inputCategory') ? $('#inputCategory').value : 'android',
    status: $('#inputStatus') ? $('#inputStatus').value : '',
    icon: iconValue,
    shortDesc: $('#inputShortDesc') ? $('#inputShortDesc').value.trim() : '',
    fullDesc: $('#inputFullDesc') ? $('#inputFullDesc').value.trim() : '',
    version: $('#inputVersion') ? $('#inputVersion').value.trim() : 'v1.0',
    format: format,
    downloadUrl: downloadUrl || '#',
    changelog: $('#inputChangelog') ? $('#inputChangelog').value.trim() : 'Pembaruan rutin.'
  };

  const backup = JSON.parse(JSON.stringify(dbApps));
  if (id) {
    const index = dbApps.findIndex(function (app) { return String(app.id) === String(id); });
    if (index !== -1) dbApps[index] = Object.assign({}, dbApps[index], appData);
  } else {
    appData.id = Date.now();
    appData.downloads = 0;
    appData.reviews = [];
    appData.screenshots = [];
    dbApps.push(appData);
  }

  try {
    setAppFormProgress(93, 'Menyinkronkan katalog ke GitHub...');
    await sayutiSyncCatalog(function (percent, message) {
      setAppFormProgress(93 + percent * 0.07, message || 'Menyinkronkan katalog...');
    });
    setAppFormProgress(100, 'Selesai! Aplikasi berhasil disimpan.');
    Sayuti.toast(id ? 'Aplikasi diperbarui' : 'Aplikasi baru ditambahkan');
  } catch (error) {
    dbApps = backup;
    setAppFormProgress(0, 'Gagal menyimpan: ' + error.message);
    Sayuti.toast('Gagal sinkronisasi katalog: ' + error.message, { error: true, duration: 6000 });
    return;
  }

  closeModalDirect('appFormModal');
  renderAdminTable();
  renderApps();
  renderFavorites();
  renderStats();
  renderAnalytics();
}

/* ---------- upload APK cepat ---------- */
function openQuickApkUpload(appId) {
  const app = findApp(appId);
  if (!app) return;
  quickApkAppId = app.id;
  const title = $('#quickApkAppTitle');
  if (title) title.textContent = app.title;
  const file = $('#quickApkFile');
  if (file) file.value = '';
  const icon = $('#quickApkIconFile');
  if (icon) icon.value = '';
  const progress = $('#quickApkProgressWrap');
  if (progress) progress.classList.remove('is-visible');
  openModal('quickApkModal');
}

function setQuickApkProgress(percent, message) {
  const wrap = $('#quickApkProgressWrap');
  const bar = $('#quickApkProgressBar');
  const label = $('#quickApkProgressPercent');
  const status = $('#quickApkProgressStatus');
  if (wrap) wrap.classList.add('is-visible');
  const value = Math.max(0, Math.min(100, Math.round(percent)));
  if (bar) {
    bar.style.width = value + '%';
    bar.setAttribute('aria-valuenow', String(value));
  }
  if (label) label.textContent = value + '%';
  if (status && message) status.textContent = message;
}

function setQuickApkUploading(isUploading) {
  const button = document.querySelector('#quickApkModal button[onclick="uploadApkOnly()"]');
  const file = $('#quickApkFile');
  const icon = $('#quickApkIconFile');
  if (button) {
    button.disabled = isUploading;
    button.innerHTML = isUploading
      ? '<i class="fa-solid fa-spinner fa-spin"></i> Sedang memproses...'
      : '<i class="fa-solid fa-upload"></i> Upload dan simpan';
  }
  if (file) file.disabled = isUploading;
  if (icon) icon.disabled = isUploading;
}

async function uploadApkOnly() {
  const app = findApp(quickApkAppId);
  const apkInput = $('#quickApkFile');
  const iconInput = $('#quickApkIconFile');
  const apk = apkInput && apkInput.files ? apkInput.files[0] : null;
  const icon = iconInput && iconInput.files ? iconInput.files[0] : null;

  if (!app) { Sayuti.toast('Pilih aplikasi yang akan diperbarui.', { error: true }); return; }
  if (!apk && !icon) { Sayuti.toast('Pilih APK terbaru, logo baru, atau keduanya.', { error: true }); return; }
  if (apk && !/\.apk$/i.test(apk.name)) { Sayuti.toast('File harus berformat .apk', { error: true }); return; }
  if (apk && apk.size > 25 * 1024 * 1024) { Sayuti.toast('Ukuran APK maksimal 25 MB.', { error: true }); return; }

  const old = typeof app.downloadUrl === 'string' ? app.downloadUrl.trim() : '';
  const isLocal = old && old !== '#' && !/^https?:\/\//i.test(old) && !/^data:/i.test(old) && old.charAt(0) !== '/';
  const path = isLocal ? old : (apk ? apk.name : old);

  setQuickApkUploading(true);
  setQuickApkProgress(2, 'Menyiapkan pembaruan...');
  try {
    if (apk) {
      await sayutiUploadApk(apk, path, function (percent) {
        setQuickApkProgress(5 + percent * (icon ? 0.68 : 0.82), 'Mengirim APK (' + percent + '%)...');
      });
      app.downloadUrl = path;
      app.format = 'APK File';
      setQuickApkProgress(icon ? 75 : 90, 'APK tersimpan.');
    }
    if (icon) {
      setQuickApkProgress(apk ? 76 : 8, 'Memproses logo baru...');
      const prepared = await sayutiPrepareQuickIcon(icon);
      const start = apk ? 78 : 12;
      const span = apk ? 14 : 72;
      const uploaded = await sayutiUploadIcon(prepared.blob, prepared.name, function (percent) {
        setQuickApkProgress(start + percent * span / 100, 'Mengunggah logo (' + percent + '%)...');
      });
      app.icon = uploaded.url || uploaded.publicUrl || uploaded.public_url || uploaded.fileUrl || uploaded.file_url || prepared.name;
    }
    setQuickApkProgress(94, 'Menyinkronkan katalog aplikasi...');
    await sayutiSyncCatalog(function (percent, message) { setQuickApkProgress(94 + percent * 0.06, message); });
    setQuickApkProgress(100, 'Pembaruan aplikasi selesai!');
    renderAdminTable();
    renderApps();
    renderStats();
    renderAnalytics();
    Sayuti.toast(apk && icon ? 'APK dan logo berhasil diperbarui' : (apk ? 'APK berhasil diganti' : 'Logo aplikasi diperbarui'));
    window.setTimeout(function () { closeModalDirect('quickApkModal'); }, 900);
  } catch (error) {
    setQuickApkProgress(0, 'Gagal: ' + error.message);
    Sayuti.toast('Gagal memperbarui aplikasi: ' + error.message, { error: true, duration: 6000 });
  } finally {
    setQuickApkUploading(false);
  }
}

/* ---------- ekspos global untuk inline handler ---------- */
window.SayutiApps = dbApps;
window.getSayutiApps = function () { return dbApps; };
window.switchView = switchView;
window.openDetailModal = openDetailModal;
window.openShareModal = openShareModal;
window.copyAppShareLink = copyAppShareLink;
window.shareAppNative = shareAppNative;
window.openAdminLoginModal = openAdminLoginModal;
window.verifyAdminLogin = verifyAdminLogin;
window.logoutAdmin = logoutAdmin;
window.exportCatalogJSON = exportCatalogJSON;
window.openAppFormModal = openAppFormModal;
window.saveAppFromForm = saveAppFromForm;
window.openQuickApkUpload = openQuickApkUpload;
window.uploadApkOnly = uploadApkOnly;
window.deleteApp = deleteApp;
window.toggleFavorite = toggleFavorite;
window.checkAppUpdate = checkAppUpdate;
window.clearLocalData = clearLocalData;
window.clearServiceWorker = clearServiceWorker;
window.toggleAppDrawer = toggleAppDrawer;
window.closeAppDrawer = closeAppDrawer;
window.closeModal = closeModal;
window.closeModalDirect = closeModalDirect;
window.updateBottomNavActive = updateBottomNavActive;
