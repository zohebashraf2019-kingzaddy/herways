(function () {
  var f = document.getElementById('ask'), said = document.getElementById('said'), backup = document.getElementById('backup');
  var send = f.querySelector('[type=submit]'), KEY = 'hm-question', ids = ['name', 'reach', 'topic', 'message'];
  var val = function (id) { return document.getElementById(id).value.trim(); };
  var note = function () { return 'Hi Hayley, this is ' + val('name') + ' (' + val('reach') + '). ' + val('topic') + ': ' + val('message'); };

  // Keep an unsent question if the page reloads
  try { var d = JSON.parse(sessionStorage.getItem(KEY) || '{}'); ids.forEach(function (i) { if (d[i]) document.getElementById(i).value = d[i]; }); } catch (e) {}
  f.addEventListener('input', function (e) {
    e.target.removeAttribute('aria-invalid');
    backup.hidden = true;
    try { var o = {}; ids.forEach(function (i) { o[i] = document.getElementById(i).value; }); sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (err) {}
  });

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = null;
    var check = function (id, ok) { var el = document.getElementById(id); if (ok) el.removeAttribute('aria-invalid'); else { el.setAttribute('aria-invalid', 'true'); bad = bad || id; } };
    var r = val('reach');
    check('name', val('name'));
    check('reach', /^\S+@\S+\.\S+$/.test(r) || r.replace(/\D/g, '').length >= 10);
    check('message', val('message'));
    if (bad) {
      said.textContent = { name: 'Add your name.', reach: 'Add a full phone number or email so Hayley can reply.', message: 'Type your question.' }[bad];
      document.getElementById(bad).focus(); return;
    }
    send.disabled = true; said.textContent = 'Sending…';
    fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: val('name'), reach: r, topic: val('topic'), message: val('message'), company: val('company') })
    }).then(function (res) { return res.ok ? res.json() : Promise.reject(); }).then(function (j) {
      if (!j.sent) throw 0;
      f.reset(); try { sessionStorage.removeItem(KEY); } catch (err) {}
      said.textContent = 'Question sent. Hayley will reply to ' + r + '.';
    }).catch(function () {
      document.getElementById('text').href = 'sms:+17753763050?&body=' + encodeURIComponent(note());
      said.textContent = 'Your question hasn’t been sent yet. Text it to Hayley at (775) 376-3050 and it’s ready to go.';
      backup.hidden = false;
    }).then(function () { send.disabled = false; });
  });
  document.getElementById('copy').addEventListener('click', function () {
    navigator.clipboard.writeText(note()).then(function () { said.textContent = 'Copied. Paste it in a text to (775) 376-3050.'; },
      function () { said.textContent = 'Couldn’t copy. Text your question to (775) 376-3050.'; });
  });
})();
