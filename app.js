// MSR OTT app: search, browse, detail, player states, install.
// Every button gives an honest response; nothing pretends to play.
(function () {
  'use strict';
  var q = document.querySelector('#search');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var emptyEl = document.querySelector('#empty-state');
  var countEl = document.querySelector('#result-count');
  var activeKind = 'all';
  var selectedTitle = '';
  function normalize(s) {
    return (s || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function applyFilter() {
    var v = q ? normalize(q.value) : '';
    var visible = 0;
    cards.forEach(function (c) {
      var kindOk = activeKind === 'all' || (c.dataset.kind || '').split(' ').indexOf(activeKind) >= 0;
      var searchOk = !v || normalize(c.dataset.search).indexOf(v) >= 0;
      c.hidden = !(kindOk && searchOk);
      if (!c.hidden) visible++;
    });
    if (emptyEl) emptyEl.hidden = visible !== 0;
    if (countEl) countEl.textContent = visible + (visible === 1 ? ' title' : ' titles');
  }
  if (q) {
    var timer;
    q.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(applyFilter, 150);
    });
  }
  var form = document.querySelector('#search-form');
  if (form) form.addEventListener('submit', function (e) { e.preventDefault(); applyFilter(); });
  var clearBtn = document.querySelector('#clear-search');
  if (clearBtn) clearBtn.addEventListener('click', function () {
    if (q) q.value = '';
    activeKind = 'all';
    applyFilter();
    if (q) q.focus();
  });
  document.querySelectorAll('[data-browse]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeKind = btn.dataset.browse;
      applyFilter();
      var target = document.querySelector('#catalogue');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
  document.querySelectorAll('[data-detail]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.card');
      if (!card) return;
      selectedTitle = card.dataset.title || '';
      document.querySelector('#detail-title').textContent = selectedTitle;
      document.querySelector('#detail-meta').textContent = card.dataset.meta || '';
      document.querySelector('#detail-desc').textContent = card.dataset.desc || '';
      document.querySelector('#detail').scrollIntoView({ behavior: 'smooth' });
    });
  });
  function playerMessage(msg) {
    var el = document.querySelector('#player-status');
    if (el) el.textContent = msg;
  }
  var honest = 'This title is coming soon. Sign in and we will open it at release.';
  var watchBtn = document.querySelector('#watch-button');
  if (watchBtn) watchBtn.addEventListener('click', function () {
    playerMessage(selectedTitle ? selectedTitle + ': ' + honest : 'Choose a title first. ' + honest);
    document.querySelector('#player').scrollIntoView({ behavior: 'smooth' });
  });
  var playBtn = document.querySelector('#play-button');
  if (playBtn) playBtn.addEventListener('click', function () { playerMessage(honest); });
  var pauseBtn = document.querySelector('#pause-button');
  if (pauseBtn) pauseBtn.addEventListener('click', function () { playerMessage('Nothing is playing yet.'); });
  var watchlistBtn = document.querySelector('#watchlist-button');
  if (watchlistBtn) watchlistBtn.addEventListener('click', function () {
    playerMessage(selectedTitle ? selectedTitle + ' noted for your watchlist after sign-in.' : 'Choose a title first, then add it to your watchlist.');
  });
  var adminBtn = document.querySelector('#admin-button');
  if (adminBtn) adminBtn.addEventListener('click', function () {
    var el = document.querySelector('#admin-status');
    if (el) el.textContent = 'Owner sign-in is required. Please sign in with the owner account.';
  });
  var installPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installPrompt = e; });
  var installBtn = document.querySelector('#install-button');
  if (installBtn) installBtn.addEventListener('click', function () {
    if (installPrompt) { installPrompt.prompt(); installPrompt = null; }
    else playerMessage('To install: open your browser menu and choose Add to Home Screen.');
  });
  applyFilter();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
