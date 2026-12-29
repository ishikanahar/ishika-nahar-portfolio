// Serves the team's recorded live_card.json in place of the GPU backend.
(function () {
  var real = window.fetch.bind(window);
  var card = real('../live_card.json').then(function (r) { return r.json(); });
  function json(o) { return new Response(JSON.stringify(o), { status: 200, headers: { 'Content-Type': 'application/json' } }); }
  window.fetch = function (url, opts) {
    var u = String(url);
    if (u.indexOf('api/') !== 0) return real(url, opts);
    return card.then(function (c) {
      return u === 'api/all' || u === 'api/certify_answer' ? json({ CARD: c }) : json({ error: 'offline in this replay' });
    });
  };
})();
