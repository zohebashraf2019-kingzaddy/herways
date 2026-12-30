(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a') && nav.classList.contains('open')) btn.click(); });

  // Logo: on the home page, glide back to the top. On other pages the link opens the home page at the top.
  if (document.querySelector('.hero')) document.querySelectorAll('.brand').forEach(function (logo) {
    logo.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (nav.classList.contains('open')) btn.click();
      if (location.hash) try { history.replaceState(null, '', location.pathname + location.search); } catch (err) {}
      scrollTo({ top: 0 });
    });
  });

  // Studio hours, Reno time
  var H = [null, null, [12, 20], [12, 20], [12, 20], [8, 20], [8, 20]];
  var D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var f = function (h) { return (h % 12 || 12) + (h < 12 ? ' AM' : ' PM'); };
  var parts = {};
  new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'long', hour: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
  var day = D.indexOf(parts.weekday), hour = +parts.hour, today = H[day], msg;
  if (today && hour < today[0]) msg = 'Opens today at ' + f(today[0]);
  else if (today && hour < today[1]) msg = 'Open today until ' + f(today[1]);
  else {
    var n = 1; while (!H[(day + n) % 7]) n++;
    msg = 'Closed now, back ' + (n === 1 ? 'tomorrow' : D[(day + n) % 7]) + ' at ' + f(H[(day + n) % 7][0]);
  }
  document.querySelectorAll('[data-status]').forEach(function (el) { el.textContent = msg + '. By appointment only.'; });
  document.querySelectorAll('[data-day="' + day + '"]').forEach(function (el) { el.classList.add('today'); });

  // Videos: play while on screen, tap to pause
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  var label = function (r, on) { r.classList.toggle('playing', on); r.querySelector('.play').textContent = on ? 'Pause' : 'Play'; };
  var reels = [].slice.call(document.querySelectorAll('.reel'));
  var seen = 'IntersectionObserver' in window && !calm ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target.querySelector('video');
      if (e.isIntersecting) { if (!v.dataset.stopped) { var p = v.play(); if (p) p.catch(function () {}); } } else v.pause();
    });
  }, { threshold: .6 }) : null;
  reels.forEach(function (r) {
    var v = r.querySelector('video');
    v.addEventListener('play', function () { label(r, true); });
    v.addEventListener('pause', function () { label(r, false); });
    r.querySelector('button').addEventListener('click', function () {
      if (v.paused) { delete v.dataset.stopped; v.play(); } else { v.dataset.stopped = 1; v.pause(); }
    });
    if (seen) seen.observe(r);
  });

  // Commercial: plays muted on screen, sound only when asked for
  var ad = document.querySelector('.ad .screen');
  if (ad) {
    var v = ad.querySelector('video'), snd = ad.querySelector('.sound');
    v.addEventListener('play', function () { label(ad, true); });
    v.addEventListener('pause', function () { label(ad, false); });
    ad.querySelector('.play').addEventListener('click', function () {
      if (v.paused) { delete v.dataset.stopped; v.play(); } else { v.dataset.stopped = 1; v.pause(); }
    });
    snd.addEventListener('click', function () {
      v.muted = !v.muted;
      if (!v.muted) { v.currentTime = 0; delete v.dataset.stopped; v.play(); }
      snd.setAttribute('aria-pressed', !v.muted);
      snd.textContent = v.muted ? 'Turn sound on' : 'Turn sound off';
    });
    if (seen) seen.observe(ad);
  }

  // Phone booking button appears once the hero buttons are out of the way
  var fl = document.querySelector('.float');
  var show = function () { fl.classList.toggle('on', scrollY > innerHeight * .8); };
  addEventListener('scroll', show, { passive: true }); show();
})();
