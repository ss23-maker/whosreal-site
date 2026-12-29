/* The page a friend lands on: a 30-second version of the case she was sent. Nothing to install, no account, no names.
   whosrealgame.com/f/<case>/ (Spanish: /f/es/<case>/) ?d=<friend code, 8><c they'd catch her | f they'd fall for it | n no bet><seed, base 36>
   Older links (/f/?r=&c=&k=) and plain invites (/f/?r=) land here too.
   window.FRIEND(root, o): o = { q: query string, id: case, get(id, es) -> promise of its data, face(id) -> picture, send(record, { name: how many }, told(status)), share(text, url),
   ios, android, box }. The test copy of the game uses the same file with its own o. */
(function () {
  'use strict';
  var HOME = 'housewarming', APPLE = 'https://apps.apple.com/app/id6841280035', PLAY = 'https://play.google.com/store/apps/details?id=com.sportspheremedia.whosreal';
  /* HOME: a plain invite, with no case in it, plays this one */
  /* dealing, exactly as the game does it (deal() in the game file): the same seed gives the same girls the same roles */
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffle(a, R) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function deal(c, k) {
    var g = shuffle(c.cast, rng(k)).slice(0, c.sl.length), w = {}, guy = function (x) { return c.gy.indexOf(x) >= 0; };
    if (c.gy.length) { var m = g.filter(guy), f = g.filter(function (x) { return !guy(x); }); g = c.sl.map(function (s) { return (s[1] ? m.shift() : f.shift()) || null; }).map(function (x) { return x || m.shift() || f.shift(); }); }
    c.sl.forEach(function (s, i) { w[s[0]] = g[i]; }); return w;
  }
  window.FRIEND_DEAL = deal;
  function name(id) { id = id.replace(/_x$/, ''); return id.charAt(0).toUpperCase() + id.slice(1); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function read(q, id) {
    var p = new URLSearchParams(q || ''), d = /^([a-z0-9]{8})([cfn])([0-9a-z]{1,7})$/.exec(p.get('d') || ''), r = p.get('r') || '', c = id || p.get('c') || '', k = NaN;
    if (d) { r = d[1]; k = parseInt(d[3], 36); } else if (/^\d{1,10}$/.test(p.get('k') || '')) k = +p.get('k');
    if (!/^[a-z0-9]{1,40}$/.test(c)) c = '';
    /* a link from a version before the bet: the case still plays here, and a friend who has the game can open the real one */
    var old = !d && c && isFinite(k) ? '&c=' + c + '&k=' + (k >>> 0) + '&st=' + (parseInt(p.get('st'), 10) || 0) + '&p=' + (parseInt(p.get('p'), 10) || 0) : '';
    return { d: !!d, old: old, r: /^[a-z0-9]{8}$/.test(r) ? r : '', b: d ? d[2] : 'n', c: c, k: isFinite(k) && k <= 4294967295 ? k >>> 0 : 7, plain: !c };
  }
  window.FRIEND = function (root, o) {
    var es = false, L = read(o.q, o.id), C = null, W = null, got = null, sel = '', store = false, KEY;
    try { es = /^es/i.test(navigator.language || ''); } catch (e) {} if (o.es != null) es = o.es;
    if (!L.c) L.c = HOME;
    KEY = 'wr-d-' + L.r + '-' + L.c + '-' + L.k;
    try { got = localStorage.getItem(KEY); } catch (e) {}
    function T(en, sp) { return es ? sp : en; }
    var day = function () { return new Date().toISOString().slice(0, 10); };
/* the day's counts go in one record and in one write a visit, when she leaves: the free plan takes 20,000 writes a day, and
       the answers themselves come first. If the database doesn't know the newest names yet, the older ones go on their own */
    var pend = {};
    function count(k) { pend[k] = (pend[k] || 0) + 1; }
    function flush() {
      var k = pend, all = Object.keys(k), old = {}, n = 0; if (!all.length) return; pend = {};
      all.forEach(function (x) { if (/^r/.test(x)) { old[x] = k[x]; n++; } });
      try { o.send('stats/' + day(), k, function (st) { if (st === 403 && n && n < all.length) o.send('stats/' + day(), old); }); } catch (e) {}
    }
    /* an answer that didn't get through (no signal, or the day's limit reached) waits in this browser and goes with the next visit */
    function answer(doc, k) {
      var keep = function (on) { try { var w = JSON.parse(localStorage.getItem('wr-wait') || '{}'); if (on) w[doc + ' ' + k] = Date.now(); else delete w[doc + ' ' + k]; localStorage.setItem('wr-wait', JSON.stringify(w)); } catch (e) {} };
      var ks = {}; ks[k] = 1; try { o.send(doc, ks, function (st) { keep(st === 0 || st === 429 || st >= 500); }); } catch (e) {}
    }
    try { var W0 = JSON.parse(localStorage.getItem('wr-wait') || '{}'); Object.keys(W0).forEach(function (x) { var a = x.split(' '); if (Date.now() - W0[x] < 14 * 864e5) answer(a[0], a[1]); }); } catch (e) {}
    function img(id) { return '<img src="' + o.face(id) + '" alt="">'; }
    function fill(s) { return esc(s).replace(/\{(\w+)\}/g, function (m, k) { return W[k] ? name(W[k]) : m; }); }
    var mx = function () { return C.gy.length > 0; }, him = function (k) { return C.gy.indexOf(W[k]) >= 0; };
    function msg(k, t, i, x) { return '<div class="m' + (x ? ' x' : '') + '" style="--i:' + i + '">' + img(W[k]) + '<div><small>' + name(W[k]) + '</small><p>' + fill(t) + '</p></div></div>'; }
    function people() { var R = rng(L.k ^ 0x5bd1); return shuffle(C.ks, R); }
    function chat() {
      var i = 0, R = rng(L.k ^ 0x2f0d), out = '<section class="chat" aria-label="' + esc(C.t) + '"><div class="ct"><span>' + people().map(function (k) { return img(W[k]); }).join('') + '</span><b>' + esc(C.w) + '</b></div>';
      C.i.forEach(function (t) { out += '<p class="me" style="--i:' + i++ + '">' + fill(t) + '</p>'; });
      C.q.forEach(function (q) { out += '<p class="q" style="--i:' + i++ + '">' + fill(q[0]) + '</p>'; shuffle(C.ks, R).forEach(function (k) { out += msg(k, q[1][k], i++); }); });
      return out + '</section>';
    }
    function top() { return '<div class="bar"><div class="logo">Who’s <i>Real?</i></div><button class="lang" data-a="lang">' + (es ? 'English' : 'Español') + '</button></div>'; }
    function ask() {
      var n = C.ks.length, h = L.b === 'f' ? T('Your friend bets you pick the wrong one 😭', 'Tu amiga apuesta a que eliges mal 😭') : L.b === 'c' ? T('Your friend says you’ll know who’s fake 💅', 'Tu amiga dice que vas a saber quién es ' + (mx() ? 'el falso' : 'la falsa') + ' 💅') : T('One of them is fake. Can you tell?', mx() ? 'Uno de ellos es falso. ¿Sabes quién?' : 'Una de ellas es falsa. ¿Sabes quién?');
      return '<h1>' + h + '</h1><p class="sub">' + T('One of these ' + n + ' is fake, the rest are real friends. Read the chat, then pick.', mx() ? 'Uno de estos ' + n + ' es falso y los demás son amigos de verdad. Lee el chat y elige.' : 'Una de estas ' + n + ' es falsa y las demás son amigas de verdad. Lee el chat y elige.') + '</p>' + chat();
    }
    function picker() { return pick() + (L.old && (o.ios || o.android) ? '<a class="lk" data-a="open" href="' + app() + '">' + T('Already have the game? Play the whole case', '¿Ya tienes el juego? Juega el caso completo') + '</a>' : ''); }
    function pick() {
      return '<div class="pick"><b>' + T('Who’s the fake?', mx() ? '¿Quién es el falso?' : '¿Quién es la falsa?') + '</b><div class="fs">' + people().map(function (k) { return '<button data-a="sel" data-k="' + k + '" aria-pressed="' + (sel === k) + '" class="' + (sel === k ? 'on' : '') + '">' + img(W[k]) + name(W[k]) + '</button>'; }).join('') + '</div>'
        + (sel ? '<button class="go" data-a="lock">' + T('It’s ', 'Es ') + name(W[sel]) + '</button>' : '') + (!L.d || L.plain ? '' : '<p class="tiny">' + (L.b === 'n' ? T('Picks are counted, never who made them.', 'Se cuenta la elección, nunca quién la hizo.') : T('Your friend will see who you pick.', 'Tu amiga verá a quién eliges.')) + '</p>') + '</div>';
    }
    function result() {
      var ok = got === 'imp', F = name(W.imp), h, p;
      if (ok) { h = T('You caught ' + F + ' 💅', '¡Atrapaste a ' + F + '! 💅'); p = L.b === 'f' ? T('And your friend bet you wouldn’t.', 'Y tu amiga apostó a que no.') : L.b === 'c' ? T('Your friend called it.', 'Tu amiga ya lo sabía.') : T('Nothing gets past you.', 'A ti no se te escapa nada.'); }
      else { h = T(F + ' got you 😭', F + ' te engañó 😭'); p = T(name(W[got]) + ' is real. ', name(W[got]) + (him(got) ? ' es un amigo de verdad. ' : ' es una amiga de verdad. ')) + fill(C.ro[got][1]); }
      return '<section class="res' + (ok ? ' ok' : '') + '" role="status">' + img(W.imp) + '<h1>' + h + '</h1><p>' + p + '</p></section>'
        + '<section class="chat then"><h2>' + T('What ' + F + ' did next', 'Lo que hizo ' + F + ' después') + '</h2><p class="q">' + fill(C.rv[0]) + '</p>' + msg('imp', C.rv[1], 1, 1) + '<p class="n">' + fill(C.n) + '</p></section>'
        + '<h2>' + T('That was 30 seconds of one case. There are almost 300.', 'Eso fueron 30 segundos de un caso. Hay casi 300.') + '</h2>'
        + (store ? '<a class="go" data-a="open" href="' + app() + '">' + T('Got it? Open the game', '¿Ya lo tienes? Abre el juego') + '</a>'
          : o.android ? '<a class="go" data-a="play" href="' + play() + '">' + T('Play free on Android', 'Juega gratis en Android') + '</a>'
          : '<a class="go" data-a="apple" href="' + APPLE + '">' + T('Play free on iPhone', 'Juega gratis en iPhone') + '</a>' + (o.ios ? '' : '<a class="sec" data-a="play" href="' + play() + '">' + T('Play free on Android', 'Juega gratis en Android') + '</a>'))
        + '<button class="sec" data-a="pass">' + T('Try it on another friend', 'Pruébalo con otra amiga') + '</button>'
        + (!store && (o.ios || o.android) ? '<a class="lk" data-a="open" href="' + app() + '">' + T('Already have the game? Open it', '¿Ya tienes el juego? Ábrelo') + '</a>' : '');
    }
    function app() { return 'whosreal://f' + ((L.r ? 'r=' + L.r : '') + L.old).replace(/^&/, '').replace(/^/, '?').replace(/^\?$/, ''); }
    function play() { return PLAY + '&referrer=' + encodeURIComponent((L.r ? 'r=' + L.r + '&' : '') + 'utm_source=friend&utm_medium=share'); }
    function draw(up) {
      if (!C) return;
      root.innerHTML = '<div class="fr' + (o.box ? ' box' : '') + '" lang="' + (es ? 'es' : 'en') + '"><div class="in">' + top() + (got ? result() : ask() + picker()) + '</div></div>';
      if (up) { try { (o.scroll || window).scrollTo(0, 0); } catch (e) {} }
    }
    function load(up) { return o.get(L.c, es).then(function (d) { C = d; W = deal(C, L.k); if (got && C.ks.indexOf(got) < 0) got = null; draw(up); }); }
    root.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-a]') : null; if (!t) return; var a = t.getAttribute('data-a');
      if (a === 'lang') { es = !es; load(); }
      else if (a === 'sel') {
        /* only the picker changes, so the chat behind it stays where she was reading */
        sel = t.getAttribute('data-k'); var p = root.querySelector('.pick'); p.outerHTML = pick(); var on = root.querySelector('.fs .on'); if (on) on.focus({ preventScroll: true });
        p = root.querySelector('.pick'); if (p.getBoundingClientRect().bottom > innerHeight) p.scrollIntoView({ block: 'end', behavior: 'smooth' });
      }
      else if (a === 'lock' && sel && !got) {
        got = sel; try { localStorage.setItem(KEY, got); } catch (x) {}
        count('pa'); if (got === 'imp') count('pc');
        if (L.d && !L.plain) answer('dare/' + L.r + '_' + L.c, 'p' + C.ks.indexOf(got));
        if (o.done) o.done(C.ks.indexOf(got)); draw(true);
      }
      else if (a === 'apple' || a === 'play') { count(a === 'play' ? 'rsa' : 'rsi'); flush(); store = true; }
      else if (a === 'open') { count('rop'); flush(); }
      else if (a === 'pass') {
        count('pp'); var u = o.base + (es ? 'es/' : '') + L.c + '/' + (L.r ? '?d=' + L.r + 'n' + L.k.toString(36) : '');
        o.share(T('one of these ' + (mx() ? 'people' : 'girls') + ' is fake. can you tell who?', (mx() ? 'uno de estos es falso' : 'una de estas es falsa') + '. ¿sabes quién?'), u, function () { t.textContent = T('Copied. Paste it to a friend 💌', 'Copiado. Pégaselo a alguien 💌'); });
      }
      if (o.act && (a === 'apple' || a === 'play' || a === 'open' || a === 'pass')) { e.preventDefault(); o.act(a); }
    });
    /* back from the store: the button becomes the way into the game, which is how an iPhone learns who sent her */
    document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); else if (store && got) draw(); }); window.addEventListener('pagehide', flush);
    root.innerHTML = '<div class="fr"><p class="wait">Who’s Real?</p></div>';
    var seen = false; try { seen = sessionStorage.getItem(KEY + 'o') === '1'; sessionStorage.setItem(KEY + 'o', '1'); } catch (e) {}
    if (!seen) { count('rc'); count('rc_' + (o.ios ? 'i' : o.android ? 'a' : 'o')); }
    return load().catch(function () { if (L.c !== HOME) { L.c = HOME; L.plain = true; L.b = 'n'; got = null; return load(); } root.querySelector('.wait').textContent = T('This didn’t load. Try the link again.', 'No cargó. Prueba el link otra vez.'); });
  };
})();
