/* =========================================================
   SayutiHub core — utilitas bersama untuk semua halaman
   ========================================================= */
(function () {
  'use strict';

  var Sayuti = window.Sayuti = window.Sayuti || {};

  var KEYS = {
    theme: 'sayuti_theme',
    favorites: 'sayuti_favs',
    downloads: 'sayuti_download_counts',
    reviews: 'sayuti_reviews_v2',
    helpful: 'sayuti_review_helpful_v1',
    device: 'sayuti_device_id',
    view: 'sayuti_view_mode'
  };
  Sayuti.keys = KEYS;

  /* ---------- teks & angka ---------- */
  Sayuti.escapeHtml = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  };

  Sayuti.formatNumber = function (value) {
    return new Intl.NumberFormat('id-ID').format(Number(value) || 0);
  };

  Sayuti.formatCompact = function (value) {
    var n = Number(value) || 0;
    if (n >= 1000000) return (n / 1000000).toFixed(n >= 10000000 ? 0 : 1).replace('.', ',') + ' jt';
    if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.', ',') + ' rb';
    return String(n);
  };

  Sayuti.formatDate = function (iso) {
    if (!iso) return '';
    var date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
    } catch (e) {
      return date.toLocaleDateString();
    }
  };

  Sayuti.slugify = function (value) {
    return String(value == null ? '' : value)
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  };

  Sayuti.initials = function (name) {
    var parts = String(name || '?').trim().split(/\s+/).filter(Boolean);
    return (parts[0] || '?').charAt(0).toUpperCase() + (parts[1] ? parts[1].charAt(0).toUpperCase() : '');
  };

  Sayuti.categoryLabel = function (category) {
    return { android: 'Android', windows: 'Windows', tools: 'Tools' }[category] || 'Aplikasi';
  };

  Sayuti.iconUrl = function (icon) {
    if (!icon || String(icon).indexOf('fa-') === 0) return icon || '';
    if (/^https?:\/\//i.test(icon) || icon.charAt(0) === '/' || icon.indexOf('/') !== -1) return icon;
    if (/^logo_[a-zA-Z0-9._-]+\.(png|jpe?g|webp|svg)$/i.test(icon)) {
      return 'https://sayutihub-upload.sayut303.workers.dev/icon?path=' + encodeURIComponent(icon);
    }
    return icon;
  };

  Sayuti.starsHtml = function (rating) {
    var value = Number(rating) || 0;
    var html = '';
    for (var i = 1; i <= 5; i += 1) {
      var cls = value >= i ? 'on' : (value >= i - 0.5 ? 'half' : '');
      var icon = cls === 'half' ? 'fa-star-half-stroke' : 'fa-star';
      html += '<i class="fa-solid ' + icon + (cls ? ' ' + cls : '') + '"></i>';
    }
    return html;
  };

  Sayuti.iconHtml = function (app, extraClass) {
    var cls = extraClass ? ' ' + extraClass : '';
    if (app && typeof app.icon === 'string' && app.icon.indexOf('fa-') === 0) {
      return '<i class="fa-solid ' + Sayuti.escapeHtml(app.icon) + '"></i>';
    }
    if (!app || !app.icon) {
      return '<i class="fa-solid fa-cubes-stacked"></i>';
    }
    return '<img src="' + Sayuti.escapeHtml(Sayuti.iconUrl(app.icon)) + '" alt="" width="52" height="52" loading="lazy" decoding="async"' + (cls ? ' class="' + cls + '"' : '') + '>';
  };

  var pageList = null;
  Sayuti.pageExists = function (slug) {
    if (pageList === null) {
      pageList = Array.isArray(window.SAYUTI_PAGE_SLUGS) ? window.SAYUTI_PAGE_SLUGS : [];
    }
    return pageList.indexOf(slug) !== -1;
  };

  Sayuti.appPageUrl = function (app, prefix) {
    var slug = Sayuti.slugify(app && app.title);
    if (!slug || !Sayuti.pageExists(slug)) return null;
    return (prefix || '') + 'app/' + slug + '.html';
  };

  /* ---------- tema ---------- */
  var theme = Sayuti.theme = {};
  theme.key = KEYS.theme;

  theme.current = function () {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  };

  theme.apply = function (value) {
    var next = value === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#f5f7fb' : '#070a12');
    window.dispatchEvent(new CustomEvent('sayuti:theme-changed', { detail: { theme: next } }));
    return next;
  };

  theme.set = function (value, persist) {
    var next = theme.apply(value);
    if (persist !== false) {
      try { localStorage.setItem(KEYS.theme, next); } catch (e) {}
    }
    return next;
  };

  theme.toggle = function () {
    return theme.set(theme.current() === 'dark' ? 'light' : 'dark');
  };

  theme.init = function () {
    var stored = null;
    try { stored = localStorage.getItem(KEYS.theme); } catch (e) {}
    var initial = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    theme.apply(initial);

    if (window.matchMedia) {
      var media = window.matchMedia('(prefers-color-scheme: light)');
      var onChange = function (event) {
        var saved = null;
        try { saved = localStorage.getItem(KEYS.theme); } catch (e) {}
        if (saved !== 'light' && saved !== 'dark') {
          theme.apply(event.matches ? 'light' : 'dark');
        }
      };
      if (media.addEventListener) media.addEventListener('change', onChange);
      else if (media.addListener) media.addListener(onChange);
    }
  };

  theme.bind = function (button) {
    if (!button) return;
    function sync() {
      var current = theme.current();
      button.innerHTML = current === 'dark'
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
      button.setAttribute('aria-label', current === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
      button.setAttribute('title', current === 'dark' ? 'Tema terang' : 'Tema gelap');
    }
    button.addEventListener('click', function () {
      theme.toggle();
      showToast(theme.current() === 'light' ? 'Tema terang diaktifkan' : 'Tema gelap diaktifkan');
    });
    window.addEventListener('sayuti:theme-changed', sync);
    sync();
  };

  /* ---------- toast ---------- */
  function showToast(message, options) {
    var opts = options || {};
    var el = document.getElementById('toast');
    var msg = document.getElementById('toastMsg');
    if (!el) {
      try { console.info('[SayutiHub]', message); } catch (e) {}
      return;
    }
    if (msg) msg.textContent = String(message || '');
    var icon = el.querySelector('i');
    if (icon) icon.className = 'fa-solid ' + (opts.error ? 'fa-info-circle' : 'fa-circle-check');
    el.classList.toggle('is-error', !!opts.error);
    el.classList.add('show');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      el.classList.remove('show');
    }, opts.duration || 2800);
  }
  Sayuti.toast = showToast;
  window.showToast = showToast;

  /* ---------- favorit ---------- */
  function readJson(key, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(key) || 'null');
      return value == null ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }
  function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  var favorites = Sayuti.favorites = {};
  favorites.all = function () {
    var value = readJson(KEYS.favorites, []);
    return Array.isArray(value) ? value.map(String) : [];
  };
  favorites.has = function (id) {
    return favorites.all().indexOf(String(id)) !== -1;
  };
  favorites.toggle = function (id) {
    var key = String(id);
    var list = favorites.all();
    var index = list.indexOf(key);
    var added;
    if (index === -1) { list.push(key); added = true; }
    else { list.splice(index, 1); added = false; }
    writeJson(KEYS.favorites, list);
    window.dispatchEvent(new CustomEvent('sayuti:favorites-changed', { detail: { id: key, added: added } }));
    return added;
  };
  favorites.count = function () {
    return favorites.all().length;
  };

  /* ---------- unduhan ---------- */
  var downloads = Sayuti.downloads = {};
  downloads.all = function () {
    var value = readJson(KEYS.downloads, {});
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  };
  downloads.get = function (appId, fallback) {
    var map = downloads.all();
    var key = String(appId);
    return Object.prototype.hasOwnProperty.call(map, key) ? Number(map[key]) || 0 : (Number(fallback) || 0);
  };
  downloads.bump = function (appId, fallback) {
    var map = downloads.all();
    var key = String(appId);
    var next = (Object.prototype.hasOwnProperty.call(map, key) ? Number(map[key]) || 0 : (Number(fallback) || 0)) + 1;
    map[key] = next;
    writeJson(KEYS.downloads, map);
    window.dispatchEvent(new CustomEvent('sayuti:downloads-changed', { detail: { id: key, value: next } }));
    return next;
  };
  downloads.reset = function () {
    try { localStorage.removeItem(KEYS.downloads); } catch (e) {}
  };

  /* ---------- ulasan ---------- */
  function deviceId() {
    var id = '';
    try { id = localStorage.getItem(KEYS.device) || ''; } catch (e) {}
    if (!id) {
      id = 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
      try { localStorage.setItem(KEYS.device, id); } catch (e) {}
    }
    return id;
  }
  Sayuti.deviceId = deviceId;

  function clampRating(value) {
    var n = Number(value) || 5;
    return Math.max(1, Math.min(5, Math.round(n)));
  }

  var reviews = Sayuti.reviews = {};
  reviews.read = function () {
    var value = readJson(KEYS.reviews, {});
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  };
  reviews.forApp = function (app) {
    if (!app) return [];
    var stored = reviews.read()[String(app.id)] || [];
    var local = Array.isArray(stored) ? stored : [];
    var seeded = Array.isArray(app.reviews) ? app.reviews.map(function (item, index) {
      return {
        id: 'seed-' + app.id + '-' + index,
        name: String(item && item.name ? item.name : 'Pengguna'),
        rating: clampRating(item && item.rating),
        comment: String(item && item.comment ? item.comment : ''),
        createdAt: item && item.date ? item.date : null,
        seeded: true,
        curated: !!(item && item.curated)
      };
    }) : [];
    return local.concat(seeded);
  };
  reviews.stats = function (app) {
    var list = reviews.forApp(app);
    var count = list.length;
    var sum = 0;
    var distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    list.forEach(function (item) {
      var rating = clampRating(item.rating);
      sum += rating;
      distribution[rating] += 1;
    });
    return {
      count: count,
      average: count ? Math.round((sum / count) * 10) / 10 : 0,
      distribution: distribution
    };
  };
  reviews.submit = function (app, data) {
    if (!app) return { ok: false, error: 'Aplikasi tidak ditemukan.' };
    var name = String(data.name || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    var comment = String(data.comment || '').trim().slice(0, 500);
    var rating = clampRating(data.rating);
    if (name.length < 2) return { ok: false, error: 'Nama minimal 2 karakter.' };
    if (comment.length < 5) return { ok: false, error: 'Ulasan minimal 5 karakter.' };

    var all = reviews.read();
    var key = String(app.id);
    var list = Array.isArray(all[key]) ? all[key] : [];
    var review = {
      id: 'rv_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8),
      name: name,
      rating: rating,
      comment: comment,
      createdAt: new Date().toISOString(),
      device: deviceId()
    };
    list.unshift(review);
    all[key] = list.slice(0, 200);
    writeJson(KEYS.reviews, all);
    window.dispatchEvent(new CustomEvent('sayuti:reviews-changed', { detail: { appId: key } }));
    return { ok: true, review: review };
  };
  reviews.remove = function (appId, reviewId) {
    var all = reviews.read();
    var key = String(appId);
    var list = Array.isArray(all[key]) ? all[key] : [];
    var next = list.filter(function (item) { return String(item.id) !== String(reviewId); });
    if (next.length === list.length) return false;
    all[key] = next;
    writeJson(KEYS.reviews, all);
    window.dispatchEvent(new CustomEvent('sayuti:reviews-changed', { detail: { appId: key } }));
    return true;
  };
  reviews.ownCount = function (appId) {
    var list = reviews.read()[String(appId)] || [];
    return Array.isArray(list) ? list.length : 0;
  };
  reviews.readHelpful = function () {
    var value = readJson(KEYS.helpful, {});
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  };
  reviews.helpfulCount = function (reviewId) {
    var map = reviews.readHelpful();
    return Array.isArray(map[String(reviewId)]) ? map[String(reviewId)].length : 0;
  };
  reviews.hasMarked = function (reviewId) {
    var map = reviews.readHelpful();
    return Array.isArray(map[String(reviewId)]) && map[String(reviewId)].indexOf(deviceId()) !== -1;
  };
  reviews.toggleHelpful = function (reviewId) {
    var map = reviews.readHelpful();
    var key = String(reviewId);
    var list = Array.isArray(map[key]) ? map[key] : [];
    var index = list.indexOf(deviceId());
    var active;
    if (index === -1) { list.push(deviceId()); active = true; }
    else { list.splice(index, 1); active = false; }
    map[key] = list;
    writeJson(KEYS.helpful, map);
    return { active: active, count: list.length };
  };
  reviews.reset = function () {
    try {
      localStorage.removeItem(KEYS.reviews);
      localStorage.removeItem(KEYS.helpful);
    } catch (e) {}
  };

  /* ---------- clipboard & share ---------- */
  Sayuti.copyText = async function (text) {
    var value = String(text || '');
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch (e) {}
    try {
      var area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch (e) {
      return false;
    }
  };

  Sayuti.share = async function (data) {
    var payload = { title: data.title || document.title, text: data.text || '', url: data.url || location.href };
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return 'shared';
      } catch (error) {
        if (error && error.name === 'AbortError') return 'cancelled';
      }
    }
    var copied = await Sayuti.copyText(payload.url);
    return copied ? 'copied' : 'failed';
  };
})();
