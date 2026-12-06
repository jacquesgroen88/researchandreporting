(function () {
  // mobile menu
  var menu = document.querySelector('.menu'), list = document.getElementById('mnav');
  if (menu && list) menu.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // time in South Africa (SAST, UTC+2, no daylight saving)
  var sast = new Date(Date.now() + (new Date().getTimezoneOffset() + 120) * 60000);
  var mins = sast.getHours() * 60 + sast.getMinutes(), mon = sast.getMonth() + 1;
  var summer = (mon >= 10 || mon <= 3);   // departure times differ in summer and winter
  var early = summer ? '05:30' : '06:00', earlyM = summer ? 330 : 360;

  // next game drive badge + schedule highlight
  var label, row;
  if (mins < earlyM) { label = 'Next game drive: today at ' + early + ' (Morning and Full Day Safari)'; row = 'morning'; }
  else if (mins < 930) { label = 'Next game drive: Sunset Safari, today at 15:30'; row = 'sunset'; }
  else { label = 'Next game drive: tomorrow at ' + early + ' (Morning and Full Day Safari)'; row = 'morning'; }
  var checkin = mins >= 840 ? 'Check-in open now, from 14:00' : 'Check-in from 14:00 today';
  document.querySelectorAll('[data-live]').forEach(function (el) {
    el.querySelector('span').textContent = el.getAttribute('data-live') === 'checkin' ? checkin : label;
  });
  document.querySelectorAll('[data-season]').forEach(function (el) {
    if (el.getAttribute('data-season') === (summer ? 'summer' : 'winter')) el.classList.add('now');
  });
  document.querySelectorAll('[data-season-note]').forEach(function (el) {
    el.textContent = 'Highlighted: ' + (summer ? 'summer' : 'winter') + ' times, which apply now.';
  });

  // booking forms: prefill WhatsApp (or email) to the lodge
  function iso(d) { return d.toISOString().slice(0, 10); }
  function nice(v) {
    var d = new Date(v + 'T12:00:00');
    return d.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  }
  var today = new Date();
  document.querySelectorAll('form.bk').forEach(function (f) {
    var ci = f.elements.ci, co = f.elements.co, err = f.querySelector('.err');
    ci.min = iso(today); co.min = iso(new Date(today.getTime() + 864e5));
    ci.addEventListener('change', function () {
      if (!ci.value) return;
      var next = new Date(new Date(ci.value + 'T12:00:00').getTime() + 864e5);
      co.min = iso(next);
      if (!co.value || co.value <= ci.value) co.value = iso(next);
    });
    function message() {
      var lines = ["Hi Kruger Adventure Lodge, I'd like to book."];
      if (f.elements.r.value) lines.push('Room: ' + f.elements.r.value);
      if (ci.value) lines.push('Check-in: ' + nice(ci.value));
      if (co.value) {
        var n = ci.value ? Math.round((new Date(co.value) - new Date(ci.value)) / 864e5) : 0;
        lines.push('Check-out: ' + nice(co.value) + (n ? ' (' + n + (n === 1 ? ' night)' : ' nights)') : ''));
      }
      lines.push('Guests: ' + f.elements.g.value);
      if (f.elements.s && f.elements.s.selectedIndex > 0) lines.push('Also interested in: ' + f.elements.s.value);
      lines.push('Name: ');
      return lines.join('\n');
    }
    function valid() {
      if (ci.value && co.value && co.value <= ci.value) { err.hidden = false; return false; }
      err.hidden = true; return true;
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid()) return;
      window.open('https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(message()), '_blank', 'noopener');
    });
    var mail = f.querySelector('[data-mail]');
    if (mail) mail.addEventListener('click', function (e) {
      e.preventDefault();
      if (!valid()) return;
      location.href = 'mailto:' + f.getAttribute('data-mail') + '?subject=' + encodeURIComponent('Booking enquiry') + '&body=' + encodeURIComponent(message());
    });
  });

  // "Check dates" links that preselect a room
  document.querySelectorAll('[data-room]').forEach(function (a) {
    a.addEventListener('click', function () {
      var s = document.querySelector('form.bk select[name=r]');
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
    box.innerHTML = '<img alt=""><button type="button" aria-label="Close">\u00d7</button>';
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
