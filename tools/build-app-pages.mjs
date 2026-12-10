/**
 * Membangun halaman detail aplikasi statis, sitemap, robots,
 * dan daftar slug untuk js/pages.js.
 *
 * Pemakaian:
 *   node tools/build-app-pages.mjs
 *
 * Sumber data tunggal: blok `let dbApps = [...]` di js/main.js.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SITE = 'https://sayuti.my.id';
const WORKER_ICON = 'https://sayutihub-upload.sayut303.workers.dev/icon?path=';
const UPLOAD_API = 'https://sayutihub-upload.sayut303.workers.dev';

const mainSource = await readFile(path.join(ROOT, 'js/main.js'), 'utf8');
const start = mainSource.indexOf('let dbApps =');
const end = mainSource.indexOf('let favorites =');
if (start < 0 || end <= start) throw new Error('Blok dbApps tidak ditemukan di js/main.js');

const apps = JSON.parse(mainSource.slice(start + 'let dbApps ='.length, end).trim().replace(/;\s*$/, ''));

const numberFormat = new Intl.NumberFormat('id-ID');

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function slugify(value) {
  return String(value == null ? '' : value)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function iconUrl(icon) {
  if (!icon) return '';
  if (/^https?:\/\//i.test(icon)) return icon;
  if (icon.indexOf('/') !== -1) return SITE + '/' + icon.replace(/^\/+/, '');
  if (/^logo_[a-zA-Z0-9._-]+\.(png|jpe?g|webp|svg)$/i.test(icon)) return WORKER_ICON + encodeURIComponent(icon);
  return SITE + '/' + icon;
}

function iconInner(app, size) {
  if (typeof app.icon === 'string' && app.icon.indexOf('fa-') === 0) {
    return '<i class="fa-solid ' + esc(app.icon) + '"></i>';
  }
  if (!app.icon) return '<i class="fa-solid fa-cubes-stacked"></i>';
  return '<img src="' + esc(iconUrl(app.icon)) + '" alt="" width="' + size + '" height="' + size + '" loading="lazy" decoding="async">';
}

function downloadHref(app) {
  const url = String(app.downloadUrl || '').trim();
  if (!url || url === '#') return '';
  if (/^https?:\/\//i.test(url)) return url;
  return '../' + encodeURI(url);
}

function isLocalDownload(app) {
  const url = String(app.downloadUrl || '').trim();
  return !!url && url !== '#' && !/^https?:\/\//i.test(url);
}

function badges(app) {
  const parts = ['<span class="badge badge-cat">' + esc({ android: 'Android', windows: 'Windows', tools: 'Tools' }[app.category] || 'Aplikasi') + '</span>'];
  if (app.status) {
    const cls = String(app.status).toLowerCase().replace(/[^a-z]/g, '');
    parts.push('<span class="badge badge-' + esc(cls) + '">' + esc(app.status) + '</span>');
  }
  return parts.join('');
}

function starsHtml(rating) {
  let html = '';
  for (let i = 1; i <= 5; i += 1) {
    const on = rating >= i - 0.25;
    html += '<i class="fa-solid fa-star' + (on ? ' on' : '') + '"></i>';
  }
  return html;
}

function reviewStats(app) {
  const list = Array.isArray(app.reviews) ? app.reviews : [];
  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;
  list.forEach((item) => {
    const rating = Math.max(1, Math.min(5, Math.round(Number(item.rating) || 5)));
    sum += rating;
    distribution[rating] += 1;
  });
  return {
    count: list.length,
    average: list.length ? Math.round((sum / list.length) * 10) / 10 : 0,
    distribution
  };
}

function ratingBars(stats) {
  let html = '';
  for (let star = 5; star >= 1; star -= 1) {
    const value = stats.distribution[star] || 0;
    const percent = stats.count ? Math.round((value / stats.count) * 100) : 0;
    html += '<div class="rating-bar-row"><span>' + star + ' <i class="fa-solid fa-star" style="font-size:8px;color:var(--amber)"></i></span>'
      + '<div class="bar-track"><div class="bar-fill" style="width:' + percent + '%"></div></div>'
      + '<strong>' + value + '</strong></div>';
  }
  return html;
}

function reviewItem(app, review, index) {
  const name = review && review.name ? String(review.name) : 'Pengguna';
  const rating = Math.max(1, Math.min(5, Math.round(Number(review && review.rating) || 5)));
  const comment = review && review.comment ? String(review.comment) : '';
  const date = review && review.createdAt ? SayutiDate(review.createdAt) : 'Ulasan kurasi';
  return '<article class="review-item">'
    + '<div class="review-avatar">' + esc(initials(name)) + '</div>'
    + '<div class="review-body">'
    + '<div class="review-head"><strong>' + esc(name) + '</strong>'
    + '<span class="stars" aria-hidden="true">' + starsHtml(rating) + '</span>'
    + '<span class="review-date">' + esc(date) + '</span></div>'
    + '<p class="review-text">' + esc(comment) + '</p>'
    + '</div></article>';
}

function initials(name) {
  const parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
  return (parts[0] || '?').charAt(0).toUpperCase() + (parts[1] ? parts[1].charAt(0).toUpperCase() : '');
}

function SayutiDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

function relatedApps(app) {
  const same = apps.filter((item) => item.category === app.category && String(item.id) !== String(app.id));
  const others = apps.filter((item) => item.category !== app.category && String(item.id) !== String(app.id));
  return same.concat(others).slice(0, 4);
}

function pageHtml(app) {
  const slug = slugify(app.title);
  const url = SITE + '/app/' + slug + '.html';
  const stats = reviewStats(app);
  const href = downloadHref(app);
  const local = isLocalDownload(app);
  const description = String(app.shortDesc || app.fullDesc || '').trim().slice(0, 250);
  const ogImage = /^https?:\/\//.test(iconUrl(app.icon) || '') ? iconUrl(app.icon) : SITE + '/assets/og-cover.jpg';
  const related = relatedApps(app);

  const chipRating = stats.count
    ? stats.average.toFixed(1) + ' (' + stats.count + ')'
    : 'Belum ada rating';

  const downloadButton = href
    ? '<a class="btn btn-primary btn-lg" id="detailDownload" href="' + esc(href) + '"' + (local ? ' download' : '') + '><i class="fa-solid fa-download"></i> Unduh ' + esc(app.format || 'aplikasi') + '</a>'
    : '<a class="btn btn-primary btn-lg" id="detailDownload" data-disabled="true" href="#"><i class="fa-solid fa-clock"></i> Segera tersedia</a>';

  const reviews = Array.isArray(app.reviews) ? app.reviews : [];
  const staticReviews = reviews.length
    ? reviews.map((review, index) => reviewItem(app, review, index)).join('')
    : '<div class="review-empty"><i class="fa-solid fa-comments"></i><br>Belum ada ulasan. Jadilah yang pertama!</div>';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: app.title,
        description: app.fullDesc || app.shortDesc,
        url,
        applicationCategory: app.category === 'tools' ? 'UtilitiesApplication' : 'MobileApplication',
        operatingSystem: app.category === 'windows' ? 'Windows' : 'Android',
        softwareVersion: app.version || '',
        fileFormat: app.format || 'APK',
        inLanguage: 'id-ID',
        author: { '@type': 'Organization', name: 'SayutiHub', url: SITE + '/' },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
        image: ogImage,
        ...(stats.count ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: stats.average,
            reviewCount: stats.count,
            bestRating: 5,
            worstRating: 1
          }
        } : {})
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'Katalog', item: SITE + '/#katalog' },
          { '@type': 'ListItem', position: 3, name: app.title, item: url }
        ]
      }
    ]
  };

  const appData = {
    app,
    shareUrl: url,
    pageUrl: url
  };

  return `<!doctype html>
<html lang="id">
 <head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${esc(app.title)} ${esc(app.version || '')} — Unduh ${esc(app.format || 'APK')} | SayutiHub</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${esc(url)}">
  <meta name="theme-color" content="#070a12">
  <meta name="color-scheme" content="dark light">

  <meta property="og:type" content="article">
  <meta property="og:site_name" content="SayutiHub">
  <meta property="og:locale" content="id_ID">
  <meta property="og:title" content="${esc(app.title)} — SayutiHub">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(app.title)} — SayutiHub">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImage)}">

  <link rel="manifest" href="../manifest.json">
  <link rel="icon" type="image/svg+xml" href="../assets/logo.svg">
  <link rel="icon" type="image/png" sizes="192x192" href="../icons/icon-192.png">
  <link rel="apple-touch-icon" href="../icons/icon-192.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="${UPLOAD_API}">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <link href="../css/icons.css?v=3" rel="stylesheet">
  <link href="../css/style.css?v=18" rel="stylesheet">

  <script>
    (function () {
      try {
        var saved = localStorage.getItem('sayuti_theme');
        var theme = saved === 'light' || saved === 'dark'
          ? saved
          : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
        document.documentElement.dataset.theme = theme;
      } catch (e) {}
    })();
  </script>

  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
 </head>
 <body data-page="app" data-app-slug="${esc(slug)}">
  <a class="skip-link" href="#main">Lewati ke konten utama</a>

  <header class="site-header" id="siteHeader">
   <div class="header-inner">
    <a class="brand" href="../">
     <img class="brand-logo" src="../assets/logo.svg" width="38" height="38" alt="">
     <span class="brand-text"><strong>SayutiHub</strong><small>Digital App Directory</small></span>
    </a>
    <nav class="main-nav" aria-label="Navigasi utama">
     <a class="nav-link" href="../#katalog">Katalog</a>
     <a class="nav-link" href="../#favorit">Favorit</a>
     <a class="nav-link" href="https://github.com/sayut303-dot/sayuti.my.id" target="_blank" rel="noopener">GitHub</a>
    </nav>
    <div class="header-actions">
     <a class="btn btn-ghost btn-sm" href="../#katalog"><i class="fa-solid fa-arrow-left"></i> Semua aplikasi</a>
     <button class="icon-btn" id="themeToggle" type="button" aria-label="Ganti tema" title="Ganti tema"><i class="fa-solid fa-sun"></i></button>
    </div>
   </div>
  </header>

  <main id="main">
   <div class="container detail-wrap">
    <nav class="breadcrumb" aria-label="Breadcrumb">
     <a href="../">Beranda</a>
     <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
     <a href="../#katalog">Katalog</a>
     <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
     <span class="current">${esc(app.title)}</span>
    </nav>

    <section class="detail-hero-card" aria-labelledby="appTitle">
     <div class="detail-icon tone-1">${iconInner(app, 92)}</div>
     <div class="detail-headline">
      <div class="badges">${badges(app)}</div>
      <h1 id="appTitle">${esc(app.title)}</h1>
      <p>${esc(app.shortDesc || '')}</p>
      <div class="detail-meta-chips">
       <span class="detail-chip"><i class="fa-solid fa-code-branch"></i> ${esc(app.version || 'v1.0')}</span>
       <span class="detail-chip"><i class="fa-solid fa-floppy-disk"></i> ${esc(app.format || 'APK')}</span>
       <span class="detail-chip"><i class="fa-solid fa-download"></i> <span id="detailDownloadCount">${numberFormat.format(Number(app.downloads) || 0)} unduhan</span></span>
       <span class="detail-chip rating" id="chipRating"><i class="fa-solid fa-star"></i> ${esc(chipRating)}</span>
      </div>
     </div>
     <div class="detail-actions">
      ${downloadButton}
      <div class="detail-actions-row">
       <button class="btn btn-secondary" type="button" data-detail-fav aria-pressed="false">
        <i class="fa-solid fa-heart"></i> <span data-fav-label>Favorit</span>
       </button>
       <button class="btn btn-secondary" type="button" data-share-native>
        <i class="fa-solid fa-paper-plane"></i> Bagikan
       </button>
      </div>
     </div>
    </section>

    <div class="detail-trust">
     <span><i class="fa-solid fa-circle-check"></i> Berkas diuji sebelum dipublikasikan</span>
     <span><i class="fa-solid fa-shield-halved"></i> Gratis tanpa biaya tersembunyi</span>
     <span><i class="fa-solid fa-code-branch"></i> Versi ${esc(app.version || 'terbaru')}</span>
    </div>

    <div class="detail-layout">
     <div class="detail-main">
      <section class="panel detail-panel" aria-labelledby="aboutTitle">
       <h2 id="aboutTitle"><i class="fa-solid fa-circle-info"></i> Tentang aplikasi</h2>
       <div class="prose">${esc(app.fullDesc || app.shortDesc || 'Belum ada deskripsi lengkap.')}</div>
      </section>

      <section class="panel detail-panel" aria-labelledby="changelogTitle">
       <h2 id="changelogTitle"><i class="fa-solid fa-clock-rotate-left"></i> Changelog ${esc(app.version || '')}</h2>
       <div class="prose">${esc(app.changelog || 'Belum ada changelog untuk versi ini.')}</div>
      </section>

      <section class="panel detail-panel" id="ulasan" aria-labelledby="reviewTitle">
       <h2 id="reviewTitle"><i class="fa-solid fa-comments"></i> Ulasan &amp; rating</h2>
       <div class="review-summary">
        <div class="rating-big">
         <strong id="ratingAvg">${stats.count ? stats.average.toFixed(1) : '0.0'}</strong>
         <div class="stars" id="ratingStars" aria-hidden="true">${starsHtml(stats.average)}</div>
         <small id="ratingCount">${stats.count ? stats.count + ' ulasan' : 'Belum ada ulasan'}</small>
        </div>
        <div class="rating-bars" id="ratingBars">${ratingBars(stats)}</div>
       </div>

       <form class="review-form" id="reviewForm" novalidate>
        <h3><i class="fa-solid fa-pen"></i> Tulis ulasan</h3>
        <div class="rating-input" id="ratingInput" role="radiogroup" aria-label="Pilih rating">
         <button type="button" data-rating="1" aria-label="1 bintang"><i class="fa-solid fa-star"></i></button>
         <button type="button" data-rating="2" aria-label="2 bintang"><i class="fa-solid fa-star"></i></button>
         <button type="button" data-rating="3" aria-label="3 bintang"><i class="fa-solid fa-star"></i></button>
         <button type="button" data-rating="4" aria-label="4 bintang"><i class="fa-solid fa-star"></i></button>
         <button type="button" data-rating="5" aria-label="5 bintang"><i class="fa-solid fa-star"></i></button>
        </div>
        <div class="form-group" style="margin-top:0">
         <label for="reviewName" class="sr-only">Nama kamu</label>
         <input class="form-control" id="reviewName" type="text" maxlength="40" placeholder="Nama kamu" autocomplete="nickname" required>
        </div>
        <div class="form-group">
         <label for="reviewComment" class="sr-only">Ulasan</label>
         <textarea class="form-control" id="reviewComment" maxlength="500" rows="3" placeholder="Ceritakan pengalamanmu memakai aplikasi ini..." required></textarea>
        </div>
        <div class="form-error" id="reviewError" hidden></div>
        <div class="review-form-footer">
         <span class="form-note"><span id="reviewCharCount">0/500</span> · Disimpan di perangkat ini.</span>
         <button class="btn btn-primary btn-sm" type="submit"><i class="fa-solid fa-paper-plane"></i> Kirim ulasan</button>
        </div>
       </form>

       <div class="review-toolbar">
        <h3>Ulasan pengguna</h3>
        <select id="reviewSort" aria-label="Urutkan ulasan">
         <option value="newest">Terbaru</option>
         <option value="rating-desc">Rating tertinggi</option>
         <option value="rating-asc">Rating terendah</option>
        </select>
       </div>
       <div class="review-list" id="reviewList">${staticReviews}</div>
       <p class="form-note">Ulasan pengunjung disimpan di perangkat ini. Ulasan bertanda “Ulasan kurasi” ditulis oleh tim SayutiHub.</p>
      </section>
     </div>

     <aside class="detail-side">
      <section class="panel detail-panel" aria-labelledby="infoTitle">
       <h2 id="infoTitle"><i class="fa-solid fa-list-check"></i> Informasi aplikasi</h2>
       <dl class="info-list">
        <div class="info-row"><dt>Kategori</dt><dd>${esc({ android: 'Android', windows: 'Windows', tools: 'Tools' }[app.category] || 'Aplikasi')}</dd></div>
        <div class="info-row"><dt>Versi</dt><dd>${esc(app.version || '—')}</dd></div>
        <div class="info-row"><dt>Format</dt><dd>${esc(app.format || 'APK')}</dd></div>
        <div class="info-row"><dt>Lisensi</dt><dd>Gratis</dd></div>
        <div class="info-row"><dt>Status</dt><dd>${esc(app.status || 'Tersedia')}</dd></div>
        <div class="info-row"><dt>Unduhan</dt><dd>${numberFormat.format(Number(app.downloads) || 0)}</dd></div>
       </dl>
       <div class="side-note">Aplikasi ini disediakan langsung oleh pengembang. Laporkan masalah melalui repositori GitHub bila menemukan kendala.</div>
      </section>

      <section class="panel detail-panel" aria-labelledby="shareTitle">
       <h2 id="shareTitle"><i class="fa-solid fa-share-nodes"></i> Bagikan</h2>
       <div class="share-grid">
        <button class="btn btn-secondary" type="button" id="shareCopy"><i class="fa-solid fa-copy"></i> Salin tautan</button>
        <button class="btn btn-primary" type="button" data-share-native><i class="fa-solid fa-paper-plane"></i> Bagikan</button>
       </div>
       <div class="share-url">
        <span id="shareUrl">${esc(url.replace(/^https?:\/\//, ''))}</span>
        <button type="button" id="shareCopyIcon" aria-label="Salin tautan aplikasi"><i class="fa-solid fa-copy"></i></button>
       </div>
      </section>

      <section class="panel detail-panel" aria-labelledby="relatedTitle">
       <h2 id="relatedTitle"><i class="fa-solid fa-grid-2"></i> Aplikasi terkait</h2>
       <div class="related-list">
        ${related.map((item) => `<a class="related-item" href="${esc(slugify(item.title))}.html">
         <span class="app-icon tone-${item.category === 'android' ? 2 : (item.category === 'windows' ? 1 : 3)}">${iconInner(item, 34)}</span>
         <span><strong>${esc(item.title)}</strong><span>${esc(item.version || 'v1.0')} · ${esc({ android: 'Android', windows: 'Windows', tools: 'Tools' }[item.category] || 'Aplikasi')}</span></span>
         <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>`).join('')}
       </div>
      </section>
     </aside>
    </div>
   </div>
  </main>

  <footer class="site-footer">
   <div class="container">
    <div class="footer-grid">
     <div class="footer-brand">
      <a class="brand" href="../">
       <img class="brand-logo" src="../assets/logo.svg" width="38" height="38" alt="">
       <span class="brand-text"><strong>SayutiHub</strong><small>Digital App Directory</small></span>
      </a>
      <p>Katalog aplikasi independen buatan Sayuti. Ringan, cepat, dan tanpa iklan mengganggu.</p>
     </div>
     <div class="footer-col">
      <h3>Produk</h3>
      <ul>
       <li><a href="../#katalog">Katalog aplikasi</a></li>
       <li><a href="../#favorit">Favorit saya</a></li>
      </ul>
     </div>
     <div class="footer-col">
      <h3>Lainnya</h3>
      <ul>
       <li><a href="https://github.com/sayut303-dot/sayuti.my.id" target="_blank" rel="noopener">GitHub</a></li>
       <li><a href="https://github.com/sayut303-dot/sayuti.my.id/issues" target="_blank" rel="noopener">Laporkan masalah</a></li>
       <li><a href="../">Beranda</a></li>
      </ul>
     </div>
    </div>
    <div class="footer-bottom">
     <span>© <span id="copyrightYear">${new Date().getFullYear()}</span> SayutiHub. Semua hak dilindungi.</span>
     <span class="status"><i></i> Semua sistem normal</span>
    </div>
   </div>
  </footer>

  <div class="toast" id="toast" role="status" aria-live="polite">
   <i class="fa-solid fa-circle-check"></i>
   <span id="toastMsg">Berhasil</span>
  </div>

  <script type="application/json" id="appData">${JSON.stringify(appData).replace(/</g, '\\u003c')}</script>
  <script src="../js/core.js?v=3"></script>
  <script src="../js/app-page.js?v=2"></script>
 </body>
</html>
`;
}

/* ---------- tulis halaman ---------- */
await mkdir(path.join(ROOT, 'app'), { recursive: true });

const usedSlugs = new Map();
const pages = [];
for (const app of apps) {
  let slug = slugify(app.title);
  if (!slug) slug = 'app-' + app.id;
  if (usedSlugs.has(slug)) slug = slug + '-' + app.id;
  usedSlugs.set(slug, app);
  pages.push({ slug, app });
  await writeFile(path.join(ROOT, 'app', slug + '.html'), pageHtml(app), 'utf8');
}

/* ---------- js/pages.js ---------- */
const pagesJs = `/* Dibuat otomatis oleh tools/build-app-pages.mjs — jangan diedit manual. */
window.SAYUTI_PAGE_SLUGS = ${JSON.stringify(pages.map((page) => page.slug))};
window.SAYUTI_PAGE_MAP = ${JSON.stringify(pages.reduce((map, page) => {
  map[String(page.app.id)] = 'app/' + page.slug + '.html';
  return map;
}, {}))};
`;
await writeFile(path.join(ROOT, 'js/pages.js'), pagesJs, 'utf8');

/* ---------- sitemap.xml ---------- */
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[
  `  <url><loc>${SITE}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
  ...pages.map((page) => `  <url><loc>${SITE}/app/${page.slug}.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`)
].join('\n')}
</urlset>
`;
await writeFile(path.join(ROOT, 'sitemap.xml'), sitemap, 'utf8');

/* ---------- robots.txt ---------- */
const robots = `User-agent: *
Allow: /
Disallow: /cloudflare/

Sitemap: ${SITE}/sitemap.xml
`;
await writeFile(path.join(ROOT, 'robots.txt'), robots, 'utf8');

console.log('Halaman aplikasi:', pages.length);
console.log(pages.map((page) => '  app/' + page.slug + '.html').join('\n'));
