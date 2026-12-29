/* The answers page: pick a video, guess, see the clue, get the game. The list is /answers.json, the same file the game reads. */
(function () {
  'use strict';
  var T = {
    en: { h: 'Saw the video? Here’s who it was.', s: 'Pick your video, take a guess, see the clue.', q: 'A name or a word from it', g: 'About the game', p: 'Privacy policy', l: 'Español', ask: 'Who do you think? Then you see the clue.', two: 'It was two of them. Pick one, then you see the clues.', was: 'It was ', and: ' and ', got: 'You got it', said: 'You said ', next: 'Think you’d catch them in a real group chat?', free: 'Free on iPhone and Android', more: 'More videos', none: 'Not here yet. New videos show up the day they go out.', ios: 'Get it on the App Store', and2: 'Get it on Google Play', other: { ios: 'On Android? Get it on Google Play', and: 'On iPhone? Get it on the App Store' } },
    es: { h: '¿Viste el video? Mira quién fue.', s: 'Elige tu video, adivina y mira la pista.', q: 'Un nombre o una palabra', g: 'Sobre el juego', p: 'Política de privacidad', l: 'English', ask: '¿Quién crees que fue? Luego ves la pista.', two: 'Fueron dos. Elige a una y luego ves las pistas.', was: 'Fue ', and: ' y ', got: 'Le atinaste', said: 'Dijiste ', next: '¿Las descubrirías en un chat de verdad?', free: 'Gratis en iPhone y Android', more: 'Más videos', none: 'Todavía no está. Los videos nuevos aparecen el día que salen.', ios: 'Bájalo en la App Store', and2: 'Bájalo en Google Play', other: { ios: '¿Tienes Android? Bájalo en Google Play', and: '¿Tienes iPhone? Bájalo en la App Store' } }
  };
  var IOS = 'https://apps.apple.com/app/id6841280035', PLAY = 'https://play.google.com/store/apps/details?id=com.sportspheremedia.whosreal&referrer=utm_source%3Dwhosrealgame.com%26utm_medium%3Dwebsite%26utm_content%3Danswers';
  var $ = function (i) { return document.getElementById(i); }, L = 'en', V = [], open = '', said = {};
  try { L = localStorage.getItem('wr-lang') || (/^es/i.test(navigator.language || '') ? 'es' : 'en'); said = JSON.parse(localStorage.getItem('wr-said') || '{}') || {}; } catch (e) {}
  if (!T[L]) L = 'en';
  var ua = navigator.userAgent || '', kind = /android/i.test(ua) ? 'and' : /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : '';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) p.appendChild(arguments[i]); return p; }
  function tx(r, k) { return L === 'es' && r[k + 'e'] ? r[k + 'e'] : r[k]; }
  function good(r) { return r && typeof r.i === 'string' && typeof r.h === 'string' && Array.isArray(r.a) && r.a.length > 1 && Array.isArray(r.w) && r.w.length && typeof r.y === 'string'; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function save() { try { localStorage.setItem('wr-lang', L); localStorage.setItem('wr-said', JSON.stringify(said)); } catch (e) {} }
  function right(r) { return r.w.indexOf(said[r.i]) >= 0; }
  function list() {
    var q = $('q').value.trim().toLowerCase(), box = $('list'), n = 0; box.textContent = '';
    V.forEach(function (r) {
      if (q && (r.h + ' ' + (r.he || '') + ' ' + r.a.join(' ')).toLowerCase().indexOf(q) < 0) return; n++;
      var b = el('button', 'v'), g = said[r.i]; b.type = 'button';
      add(b, el('i', '', r.e || '🎬'), add(el('span'), el('b', '', tx(r, 'h')), el('small', '', r.a.join(', '))), el('u', g == null ? '' : right(r) ? 'ok' : 'no', g == null ? '›' : right(r) ? '✓' : '✕'));
      b.onclick = function () { go(r.i); }; add(box, add(el('li'), b));
    });
    if (!n) add(box, el('li', 'none', T[L].none));
  }
  function store(k, big) { var a = el('a', big ? 'cta' + (k === 'ios' ? ' ios' : '') : 'fine', big ? (k === 'ios' ? T[L].ios : T[L].and2) : T[L].other[kind]); a.href = k === 'ios' ? IOS : PLAY; a.rel = 'noopener'; return a; }
  function one() {
    var r = V.filter(function (v) { return v.i === open; })[0], box = $('one'); $('all').hidden = !!r; box.hidden = !r; box.textContent = ''; if (!r) return;
    var t = T[L], g = said[r.i], back = el('button', 'link', t.more); back.type = 'button'; back.onclick = function () { go(''); };
    if (g == null) {
      var names = el('div', 'names'); add(box, el('div', 'em', r.e || '🎬'), el('h2', '', tx(r, 'h')), el('p', 'ask', r.w.length > 1 ? t.two : t.ask), names);
      r.a.forEach(function (n, k) { var b = el('button'); b.type = 'button'; add(b, el('i', '', (r.p === 'n' ? 'ABCDEFG' : '1234567').charAt(k)), document.createTextNode(n)); b.onclick = function () { said[r.i] = k; save(); one(); scrollTo(0, 0); }; add(names, b); });
      add(box, back); return;
    }
    var ok = right(r), who = r.w.map(function (k) { return r.a[k]; }).join(t.and), st = el('div', 'stores');
    add(box, el('div', 'em', ok ? '👑' : '👀'), el('h2', '', (r.i === 'herex' ? '' : t.was) + who), el('p', 'said ' + (ok ? 'ok' : 'no'), ok ? t.got : t.said + r.a[g]), el('p', 'why', tx(r, 'y')), el('p', 'next', t.next), st);
    if (kind) { add(st, store(kind, true)); add(box, store(kind === 'ios' ? 'and' : 'ios', false)); } else { add(st, store('ios', true), store('and', true)); add(box, el('p', 'fine', t.free)); }
    add(box, back);
  }
  function paint() { document.documentElement.lang = L; document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = T[L][e.getAttribute('data-t')]; }); $('q').placeholder = T[L].q; $('q').setAttribute('aria-label', T[L].q); $('lang').textContent = T[L].l; list(); one(); }
  function go(i) { open = i; if ((location.hash || '').slice(1) !== i) { if (i) location.hash = i; else history.pushState(null, '', location.pathname); } one(); if (!i) list(); scrollTo(0, 0); }
  window.addEventListener('hashchange', function () { open = (location.hash || '').slice(1); one(); if (!open) list(); });
  window.addEventListener('popstate', function () { open = (location.hash || '').slice(1); one(); if (!open) list(); });
  $('q').addEventListener('input', list); $('lang').onclick = function () { L = L === 'es' ? 'en' : 'es'; save(); paint(); };
  fetch('/answers.json?d=' + today()).then(function (r) { return r.json(); }).then(function (j) {
    var d = today(); V = j.filter(good).filter(function (r) { return !r.d || r.d <= d; }); open = (location.hash || '').slice(1); paint();
  }).catch(function () { paint(); });
})();
