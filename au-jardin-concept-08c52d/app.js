(function () {
  // mobile menu
  var menu = document.querySelector('.menu'), list = document.getElementById('mnav');
  if (menu && list) menu.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // booking forms: prefill a WhatsApp message
  function iso(d) { return d.toISOString().slice(0, 10); }
  function nice(v) {
    var d = new Date(v + 'T12:00:00');
    return d.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  }
  var today = new Date();
  document.querySelectorAll('form.bk:not(.ev)').forEach(function (f) {
    var ci = f.elements.ci, co = f.elements.co, err = f.querySelector('.err');
    ci.min = iso(today); co.min = iso(new Date(today.getTime() + 864e5));
    ci.addEventListener('change', function () {
      if (!ci.value) return;
      var next = new Date(new Date(ci.value + 'T12:00:00').getTime() + 864e5);
      co.min = iso(next);
      if (!co.value || co.value <= ci.value) co.value = iso(next);
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (ci.value && co.value && co.value <= ci.value) { err.hidden = false; return; }
      err.hidden = true;
      var lines = msg(f);
      window.open('https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
    var mb = f.querySelector('[data-mail]');
    if (mb) mb.addEventListener('click', function () {
      if (ci.value && co.value && co.value <= ci.value) { err.hidden = false; return; }
      err.hidden = true;
      location.href = 'mailto:' + mb.getAttribute('data-mail') + '?subject=' + encodeURIComponent('Booking enquiry') + '&body=' + encodeURIComponent(msg(f).join('\n'));
    });
  });
  function msg(f) {
      var ci = f.elements.ci, co = f.elements.co;
      var lines = ["Hi Au Jardin, I'd like to book."];
      if (f.elements.r.value) lines.push('Room: ' + f.elements.r.value);
      if (ci.value) lines.push('Check-in: ' + nice(ci.value));
      if (co.value) {
        var n = ci.value ? Math.round((new Date(co.value) - new Date(ci.value)) / 864e5) : 0;
        lines.push('Check-out: ' + nice(co.value) + (n ? ' (' + n + (n === 1 ? ' night)' : ' nights)') : ''));
      }
      lines.push('Guests: ' + f.elements.g.value);
      if (f.elements.t && f.elements.t.value) lines.push('Arriving around: ' + f.elements.t.value);
      lines.push('Name: ');
      return lines;
  }

  // conference / function enquiry form
  document.querySelectorAll('form.ev').forEach(function (f) {
    f.elements.d.min = iso(today);
    function emsg() {
      var l = ["Hi Au Jardin, I'd like to ask about a conference or function."];
      l.push('Type: ' + f.elements.k.value);
      if (f.elements.d.value) l.push('Date: ' + nice(f.elements.d.value));
      l.push('People: ' + f.elements.p.value);
      l.push('Accommodation: ' + f.elements.a.value);
      l.push('Name: ');
      return l;
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      window.open('https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(emsg().join('\n')), '_blank', 'noopener');
    });
    var mb = f.querySelector('[data-mail]');
    if (mb) mb.addEventListener('click', function () {
      location.href = 'mailto:' + mb.getAttribute('data-mail') + '?subject=' + encodeURIComponent('Conference or function enquiry') + '&body=' + encodeURIComponent(emsg().join('\n'));
    });
  });

  // check-in open-now badge (SAST, UTC+2)
  var now = new Date(Date.now() + 2 * 3600e3), h = now.getUTCHours() + now.getUTCMinutes() / 60;
  document.querySelectorAll('.opennow').forEach(function (b) {
    var o = +b.getAttribute('data-open'), c = +b.getAttribute('data-close'), s = b.querySelector('span');
    if (h >= o && h < c) { b.classList.add('is-open'); s.textContent = 'Check-in open now · until ' + c + ':00'; }
    else s.textContent = 'Check-in opens at ' + o + ':00 · until ' + c + ':00';
  });

  // "Check dates" links that preselect a room
  document.querySelectorAll('[data-room]').forEach(function (a) {
    a.addEventListener('click', function () {
      var s = document.querySelector('form.bk:not(.ev) select[name=r]');
      if (s) s.value = a.getAttribute('data-room');
    });
  });

  // lightbox
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-lb]');
    if (!a) return;
    e.preventDefault();
    var box = document.createElement('div'), im = a.querySelector('img');
    box.className = 'lb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', im ? im.alt : 'Photo');
    box.innerHTML = '<img alt=""><button type="button" aria-label="Close">×</button>';
    box.querySelector('img').src = a.href;
    box.querySelector('img').alt = im ? im.alt : '';
    function close() { box.remove(); document.removeEventListener('keydown', esc); }
    function esc(k) { if (k.key === 'Escape') close(); }
    box.addEventListener('click', function (ev) { if (ev.target === box || ev.target.tagName === 'BUTTON') close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(box);
    box.querySelector('button').focus();
  });
})();
