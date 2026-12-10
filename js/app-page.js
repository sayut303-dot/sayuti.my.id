/* =========================================================
   SayutiHub — logika halaman detail aplikasi statis
   ========================================================= */
(function () {
  'use strict';

  function $(selector) { return document.querySelector(selector); }
  function $$(selector) { return Array.from(document.querySelectorAll(selector)); }
  function escapeHtml(value) { return Sayuti.escapeHtml(value); }

  function boot() {
    var dataEl = document.getElementById('appData');
    if (!dataEl) return;

    var payload;
    try {
      payload = JSON.parse(dataEl.textContent);
    } catch (error) {
      return;
    }
    if (!payload || !payload.app) return;

    var app = payload.app;
    var shareUrl = payload.shareUrl || location.href;

    Sayuti.theme.init();
    Sayuti.theme.bind($('#themeToggle'));

    var year = $('#copyrightYear');
    if (year) year.textContent = String(new Date().getFullYear());

    initFavorite(app);
    initDownload(app);
    initShare(app, shareUrl);
    initReviews(app);
    initSmoothHash();
    registerServiceWorker();
  }

  /* ---------- favorit ---------- */
  function initFavorite(app) {
    var buttons = $$('[data-detail-fav]');
    if (!buttons.length) return;

    function sync() {
      var active = Sayuti.favorites.has(app.id);
      buttons.forEach(function (button) {
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
        var icon = button.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-heart';
        var label = button.querySelector('[data-fav-label]');
        if (label) label.textContent = active ? 'Tersimpan' : 'Favorit';
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var added = Sayuti.favorites.toggle(app.id);
        sync();
        Sayuti.toast(added ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit');
      });
    });
    sync();
    window.addEventListener('sayuti:favorites-changed', sync);
  }

  /* ---------- unduhan ---------- */
  function initDownload(app) {
    var link = $('#detailDownload');
    if (!link) return;
    if (link.getAttribute('data-disabled') === 'true') {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        Sayuti.toast('Tautan unduhan belum tersedia untuk aplikasi ini.', { error: true });
      });
      return;
    }
    link.addEventListener('click', function () {
      var total = Sayuti.downloads.bump(app.id, app.downloads);
      var counter = $('#detailDownloadCount');
      if (counter) counter.textContent = Sayuti.formatNumber(total) + ' unduhan';
      Sayuti.toast('Mengunduh ' + app.title + '...');
    });
  }

  /* ---------- bagikan ---------- */
  function initShare(app, shareUrl) {
    var copyButton = $('#shareCopy');
    var copyIcon = $('#shareCopyIcon');
    var nativeButtons = $$('[data-share-native]');
    var urlField = $('#shareUrl');

    if (urlField) urlField.textContent = shareUrl.replace(/^https?:\/\//, '');

    if (copyButton) {
      copyButton.addEventListener('click', async function () {
        var copied = await Sayuti.copyText(shareUrl);
        Sayuti.toast(copied ? 'Tautan aplikasi disalin' : 'Salin manual: ' + shareUrl, {
          error: !copied,
          duration: copied ? 2600 : 5000
        });
      });
    }

    if (copyIcon) {
      copyIcon.addEventListener('click', async function () {
        var copied = await Sayuti.copyText(shareUrl);
        Sayuti.toast(copied ? 'Tautan aplikasi disalin' : 'Salin manual: ' + shareUrl, {
          error: !copied,
          duration: copied ? 2600 : 5000
        });
      });
    }

    nativeButtons.forEach(function (nativeButton) {
      nativeButton.addEventListener('click', async function () {
        var result = await Sayuti.share({
          title: app.title + ' — SayutiHub',
          text: app.shortDesc || 'Unduh ' + app.title + ' di SayutiHub',
          url: shareUrl
        });
        if (result === 'copied') Sayuti.toast('Tautan aplikasi disalin');
        else if (result === 'failed') Sayuti.toast('Gagal membagikan tautan', { error: true });
      });
    });
  }

  /* ---------- ulasan ---------- */
  var ratingState = { value: 5 };

  function initReviews(app) {
    var form = $('#reviewForm');
    var ratingInput = $('#ratingInput');
    var nameInput = $('#reviewName');
    var commentInput = $('#reviewComment');
    var errorBox = $('#reviewError');
    var sortSelect = $('#reviewSort');
    var list = $('#reviewList');
    var charCount = $('#reviewCharCount');

    function syncRating() {
      if (!ratingInput) return;
      $$('#ratingInput button').forEach(function (button) {
        var active = Number(button.getAttribute('data-rating')) <= ratingState.value;
        button.classList.toggle('is-on', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    if (ratingInput) {
      ratingInput.addEventListener('click', function (event) {
        var button = event.target.closest('[data-rating]');
        if (!button) return;
        ratingState.value = Number(button.getAttribute('data-rating')) || 5;
        syncRating();
      });
      syncRating();
    }

    if (commentInput && charCount) {
      commentInput.addEventListener('input', function () {
        charCount.textContent = commentInput.value.length + '/500';
      });
    }

    function sorted(list_) {
      var mode = sortSelect ? sortSelect.value : 'newest';
      var copy = list_.slice();
      if (mode === 'rating-desc') return copy.sort(function (a, b) { return b.rating - a.rating; });
      if (mode === 'rating-asc') return copy.sort(function (a, b) { return a.rating - b.rating; });
      return copy.sort(function (a, b) {
        if (a.createdAt && b.createdAt) return new Date(b.createdAt) - new Date(a.createdAt);
        if (a.createdAt) return -1;
        if (b.createdAt) return 1;
        return 0;
      });
    }

    function reviewHtml(review) {
      var isOwn = !review.seeded;
      var marked = Sayuti.reviews.hasMarked(review.id);
      var helpful = Sayuti.reviews.helpfulCount(review.id);
      var date = review.createdAt ? Sayuti.formatDate(review.createdAt) : 'Ulasan kurasi';
      return '<article class="review-item">'
        + '<div class="review-avatar">' + escapeHtml(Sayuti.initials(review.name)) + '</div>'
        + '<div class="review-body">'
        + '<div class="review-head"><strong>' + escapeHtml(review.name) + '</strong>'
        + '<span class="stars" aria-hidden="true">' + Sayuti.starsHtml(review.rating) + '</span>'
        + '<span class="review-date">' + escapeHtml(date) + '</span></div>'
        + '<p class="review-text">' + escapeHtml(review.comment) + '</p>'
        + '<div class="review-actions">'
        + '<button class="review-action' + (marked ? ' is-on' : '') + '" type="button" data-helpful="' + escapeHtml(review.id) + '"><i class="fa-solid fa-circle-check"></i> Berguna' + (helpful ? ' (' + helpful + ')' : '') + '</button>'
        + (isOwn ? '<button class="review-action danger" type="button" data-delete-review="' + escapeHtml(review.id) + '"><i class="fa-solid fa-trash"></i> Hapus</button>' : '')
        + '</div></div></article>';
    }

    function render() {
      var stats = Sayuti.reviews.stats(app);
      var avg = $('#ratingAvg');
      if (avg) avg.textContent = stats.count ? stats.average.toFixed(1) : '0.0';
      var stars = $('#ratingStars');
      if (stars) stars.innerHTML = Sayuti.starsHtml(stats.average);
      var count = $('#ratingCount');
      if (count) count.textContent = stats.count ? stats.count + ' ulasan' : 'Belum ada ulasan';

      var bars = $('#ratingBars');
      if (bars) {
        var html = '';
        for (var star = 5; star >= 1; star -= 1) {
          var value = stats.distribution[star] || 0;
          var percent = stats.count ? Math.round((value / stats.count) * 100) : 0;
          html += '<div class="rating-bar-row"><span>' + star + ' <i class="fa-solid fa-star" style="font-size:8px;color:var(--amber)"></i></span>'
            + '<div class="bar-track"><div class="bar-fill" style="width:' + percent + '%"></div></div>'
            + '<strong>' + value + '</strong></div>';
        }
        bars.innerHTML = html;
      }

      var chip = $('#chipRating');
      if (chip) {
        chip.innerHTML = '<i class="fa-solid fa-star"></i> ' + (stats.count ? stats.average.toFixed(1) + ' (' + stats.count + ')' : 'Belum ada rating');
      }

      if (!list) return;
      var items = sorted(Sayuti.reviews.forApp(app));
      list.innerHTML = items.length
        ? items.map(reviewHtml).join('')
        : '<div class="review-empty"><i class="fa-solid fa-comments"></i><br>Belum ada ulasan. Jadilah yang pertama!</div>';
    }

    if (sortSelect) sortSelect.addEventListener('change', render);

    if (list) {
      list.addEventListener('click', function (event) {
        var helpful = event.target.closest('[data-helpful]');
        if (helpful) {
          Sayuti.reviews.toggleHelpful(helpful.getAttribute('data-helpful'));
          render();
          return;
        }
        var remove = event.target.closest('[data-delete-review]');
        if (remove) {
          if (!confirm('Hapus ulasan kamu?')) return;
          Sayuti.reviews.remove(app.id, remove.getAttribute('data-delete-review'));
          render();
          Sayuti.toast('Ulasan dihapus');
        }
      });
    }

    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var result = Sayuti.reviews.submit(app, {
          name: nameInput ? nameInput.value : '',
          comment: commentInput ? commentInput.value : '',
          rating: ratingState.value
        });
        if (!result.ok) {
          if (errorBox) {
            errorBox.textContent = result.error;
            errorBox.hidden = false;
          }
          return;
        }
        if (errorBox) errorBox.hidden = true;
        if (nameInput) nameInput.value = '';
        if (commentInput) commentInput.value = '';
        if (charCount) charCount.textContent = '0/500';
        ratingState.value = 5;
        syncRating();
        render();
        Sayuti.toast('Ulasan berhasil dikirim. Terima kasih!');
      });
    }

    window.addEventListener('sayuti:reviews-changed', render);
    render();
  }

  /* ---------- hash scroll ---------- */
  function initSmoothHash() {
    if (!location.hash) return;
    var target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    window.setTimeout(function () {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }

  /* ---------- PWA ---------- */
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('../sw.js').catch(function () {});
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
