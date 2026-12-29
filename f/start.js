/* starts the friend's page on the website (the test copy of the game starts it its own way) */
(function () {
  var ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
  var DOC = 'projects/whosreal-fd426/databases/(default)/documents', URL_ = 'https://firestore.googleapis.com/v1/' + DOC + ':commit';
  window.FRIEND(document.getElementById('r'), {
    q: location.search, id: document.body.getAttribute('data-c'), es: document.documentElement.lang === 'es' ? true : null, ios: ios, android: android, base: 'https://whosrealgame.com/f/',
    get: function (id, es) { return fetch('/f/d/' + id + (es ? '.es' : '') + '.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); },
    face: function (id) { return '/f/g/' + id + '.webp'; },
    /* each record on its own, so one that the database refuses never takes the others with it. Totals only, nothing about the person */
    send: function (list) {
      list.forEach(function (x) {
        fetch(URL_, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: [{ transform: { document: DOC + '/' + x[0], fieldTransforms: x[1].map(function (k) { return { fieldPath: k, increment: { integerValue: '1' } }; }) } }] }) }).catch(function () {});
      });
    },
    share: function (text, url, copied) {
      var copy = function () { navigator.clipboard.writeText(text + ' ' + url).then(copied, function () {}); };
      if (navigator.share) navigator.share({ text: text, url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); }); else copy();
    }
  });
})();
