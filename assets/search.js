// search the pages listed in search-index.json for every word in ?s=
(function () {
  var base = document.documentElement.dataset.base || '';
  var query = (new URLSearchParams(location.search).get('s') || '').replace(/^'+|'+$/g, '').trim();
  var list = document.getElementById('results');
  document.getElementById('q').value = query;
  if (!query) return;
  var words = query.toLowerCase().split(/\s+/);
  fetch(base + '/search-index.json').then(function (r) { return r.json(); }).then(function (pages) {
    var found = pages.map(function (page) {
      var title = page.title.toLowerCase(), all = title + ' ' + page.text.toLowerCase();
      if (!words.every(function (w) { return all.indexOf(w) >= 0; })) return null;
      var score = words.reduce(function (n, w) { return n + (title.indexOf(w) >= 0 ? 100 : 0) + all.split(w).length - 1; }, 0);
      return { page: page, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; });
    if (!found.length) { list.textContent = 'No pages match “' + query + '”.'; return; }
    found.forEach(function (hit) {
      var item = document.createElement('li'), link = document.createElement('a'), text = document.createElement('p');
      link.href = base + hit.page.url; link.textContent = hit.page.title;
      var at = Math.max(0, hit.page.text.toLowerCase().indexOf(words[0]) - 60);
      text.textContent = hit.page.text.slice(at, at + 180) + '…';
      item.append(link, text); list.append(item);
    });
  });
})();
