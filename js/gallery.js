(function () {
  var pics = [].slice.call(document.querySelectorAll('.wall button')), kinds = document.querySelector('.kinds');
  var box = document.getElementById('light'), img = box.querySelector('img'), cap = document.getElementById('cap'), now = 0;
  var shown = function () { return pics.filter(function (p) { return !p.hidden; }); };
  var show = function (i) {
    var s = shown(); now = (i + s.length) % s.length;
    var im = s[now].querySelector('img');
    img.src = im.src; img.alt = im.alt; cap.textContent = im.alt;
    if (!box.open) box.showModal();
  };
  pics.forEach(function (p) { p.addEventListener('click', function () { show(shown().indexOf(p)); }); });
  kinds.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    kinds.querySelectorAll('button').forEach(function (k) { k.setAttribute('aria-pressed', k === b); });
    pics.forEach(function (p) { p.hidden = b.dataset.kind !== 'all' && p.dataset.kind !== b.dataset.kind; });
  });
  box.addEventListener('click', function (e) {
    var s = e.target.closest('[data-step]');
    if (s) show(now + +s.dataset.step);
    else if (e.target === box || e.target.closest('[data-close]')) box.close();
  });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(now + 1);
    if (e.key === 'ArrowLeft') show(now - 1);
  });
  var x0 = null;
  img.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  img.addEventListener('touchend', function (e) {
    var d = e.changedTouches[0].clientX - x0;
    if (Math.abs(d) > 45) show(now + (d < 0 ? 1 : -1));
  });
  // Opened from a picture on the home page
  var from = pics.filter(function (p) { return p.id === location.hash.slice(1); })[0];
  if (from) show(pics.indexOf(from));
})();
