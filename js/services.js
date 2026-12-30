(function () {
  var S = window.HM_SERVICES, C = window.HM_CATEGORIES, BOOK = window.HM_BOOK;
  var list = document.getElementById('menu'), tabs = document.getElementById('tabs'), q = document.getElementById('q'), count = document.getElementById('count');
  var dlg = document.getElementById('detail'), cat = 'all';
  var price = function (s) { return '$' + s.price + (s.plus ? '+' : ''); };
  var time = function (s) { return s.min + (s.minPlus ? '+' : '') + ' min'; };
  var media = function (s) {
    return s.photo ? '<img src="assets/img/' + s.photo + '" alt="' + s.alt + '" loading="lazy" style="object-position:' + s.pos + '">' : window.partingMap(s.map[0], s.map[1]);
  };
  var facts = function (s) {
    return '<li>' + time(s) + '</li>' + (s.options ? '<li>' + s.options + ' options</li>' : '') + (s.deposit ? '<li>$' + s.deposit + ' deposit</li>' : '');
  };

  list.innerHTML = C.map(function (c) {
    return '<section class="cat" id="' + c.id + '" data-cat="' + c.id + '"><div class="cat-head"><h2>' + c.name + '</h2><p>' + c.note + '</p></div><div class="cards">' +
      S.map(function (s, i) {
        return s.cat !== c.id ? '' : '<article class="card" data-i="' + i + '"><div class="media">' + media(s) + '</div><div class="body"><h3>' + s.name +
          '</h3><b class="price">' + price(s) + '</b><p>' + s.text + '</p><ul class="facts">' + facts(s) + '</ul><div class="row"><button class="btn line" type="button" data-open="' + i +
          '" aria-label="View details: ' + s.name + '">View details</button><a class="btn" href="' + BOOK + '" target="_blank" rel="noopener" aria-label="Book now: ' + s.name + '">Book now</a></div></div></article>';
      }).join('') + '</div></section>';
  }).join('');

  tabs.innerHTML = [{ id: 'all', name: 'All services' }].concat(C).map(function (c) {
    return '<button type="button" data-cat="' + c.id + '" aria-pressed="false">' + c.name + '</button>';
  }).join('');

  function apply() {
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean), shown = 0;
    list.querySelectorAll('.cat').forEach(function (sec) {
      var any = 0, c = C.filter(function (c) { return c.id === sec.dataset.cat; })[0], cname = c.name + ' ' + (c.search || '');
      sec.querySelectorAll('.card').forEach(function (el) {
        var s = S[el.dataset.i], hay = (cname + ' ' + s.name + ' ' + s.text + ' ' + s.includes.join(' ')).toLowerCase();
        var ok = (cat === 'all' || s.cat === cat) && words.every(function (w) { return hay.indexOf(w) > -1; });
        el.hidden = !ok; if (ok) { any++; shown++; }
      });
      sec.hidden = !any;
    });
    tabs.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cat === cat); });
    count.textContent = shown ? shown + (shown === 1 ? ' service' : ' services') : 'No service matches that. Try “fade”, “twists” or “beard”, or clear the search.';
  }
  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    cat = b.dataset.cat; apply();
    b.scrollIntoView({ block: 'nearest', inline: 'center' });
    var top = document.querySelector('.tools').offsetTop;
    if (scrollY > top) scrollTo(0, top);
  });
  q.addEventListener('input', apply);

  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (!b) return;
    var s = S[b.dataset.open];
    dlg.querySelector('.inner').innerHTML = '<div class="media">' + media(s) + '</div><div class="body"><h2 id="dt">' + s.name + '</h2><b class="price">' + price(s) +
      '</b><ul class="facts">' + facts(s) + '</ul><h3>What’s included</h3><ul class="inc">' + s.includes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      (s.plus ? '<p>This is the starting price. The final price can change with length, size, style and time.</p>' : '') +
      (s.deposit ? '<p>A $' + s.deposit + ' deposit holds the appointment. <a href="policies.html">Read the cancellation policy</a></p>' : '') +
      '<div class="row"><a class="btn" href="' + BOOK + '" target="_blank" rel="noopener">Book now</a><button class="btn line" type="button" data-close>Close</button></div></div>';
    dlg.showModal(); dlg.scrollTop = 0;
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });

  var fromHash = function () {
    var h = location.hash.slice(1);
    if (C.some(function (c) { return c.id === h; })) { cat = h; apply(); scrollTo(0, document.querySelector('.tools').offsetTop); }
  };
  addEventListener('hashchange', fromHash);
  apply(); fromHash();
})();
