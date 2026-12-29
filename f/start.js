/* starts the friend's page on the website (the test copy of the game starts it its own way) */
(function () {
  var ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
  var DOC = 'projects/whosreal-fd426/databases/(default)/documents', URL_ = 'https://firestore.googleapis.com/v1/' + DOC + ':commit';
  window.FRIEND(document.getElementById('r'), {
    q: location.search, id: document.body.getAttribute('data-c'), es: document.documentElement.lang === 'es' ? true : null, ios: ios, android: android, base: 'https://whosrealgame.com/f/',
    get: function (id, es) { return fetch('/f/d/' + id + (es ? '.es' : '') + '.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); },
    face: function (id) { return '/f/g/' + id + '.webp'; },
    /* totals only, nothing about the person. Plain text, as Google's own web library sends it: with a JSON heading the browser first asks
       permission, and that question gets lost when the page is closing */
    send: function (doc, keys, told) {
      fetch(URL_, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ writes: [{ transform: { document: DOC + '/' + doc, fieldTransforms: Object.keys(keys).map(function (k) { return { fieldPath: k, increment: { integerValue: String(keys[k]) } }; }) } }] }) })
        .then(function (r) { if (told) told(r.status); }, function () { if (told) told(0); });
    },
    share: function (text, url, copied) {
      var copy = function () { navigator.clipboard.writeText(text + ' ' + url).then(copied, function () {}); };
      if (navigator.share) navigator.share({ text: text, url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); }); else copy();
    }
  });
})();
