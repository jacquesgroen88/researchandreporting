(function () {
  // mobile menu
  var menu = document.querySelector('.menu'), list = document.getElementById('mnav');
  if (menu && list) menu.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // check-in badge, South African time (check-in 14:00 to 19:00)
  function sast() {
    var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Johannesburg', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var h = 0, m = 0;
    p.forEach(function (x) { if (x.type === 'hour') h = +x.value; if (x.type === 'minute') m = +x.value; });
    return h * 60 + m;
  }
  var now = sast(), OPEN = 14 * 60, CLOSE = 19 * 60;
  document.querySelectorAll('[data-open]').forEach(function (el) {
    var t = el.querySelector('.t');
    if (now >= OPEN && now < CLOSE) { el.classList.add('is-open'); t.textContent = 'Check-in open now, until 19:00'; }
    else if (now < OPEN) { t.textContent = 'Check-in opens today at 14:00'; }
    else { t.textContent = 'Check-in closed for today, opens 14:00'; }
  });

  // forms: prefill WhatsApp or email
  function iso(d) { return d.toISOString().slice(0, 10); }
  function nice(v) {
    var d = new Date(v + 'T12:00:00');
    return d.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  }
  var today = new Date();

  function stayLines(f) {
    var ci = f.elements.ci, co = f.elements.co;
    var lines = ["Hi The Elizabeth, I'd like to book."];
    if (f.elements.r.value) lines.push('Room: ' + f.elements.r.value);
    if (ci.value) lines.push('Check-in: ' + nice(ci.value));
    if (co.value) {
      var n = ci.value ? Math.round((new Date(co.value) - new Date(ci.value)) / 864e5) : 0;
      lines.push('Check-out: ' + nice(co.value) + (n ? ' (' + n + (n === 1 ? ' night)' : ' nights)') : ''));
    }
    lines.push('Guests: ' + f.elements.g.value);
    lines.push('Breakfast: yes / no');
    lines.push('Name: ');
    return lines;
  }
  function confLines(f) {
    var lines = ['Hi The Elizabeth, please quote for the conference room.'];
    if (f.elements.d.value) lines.push('Date: ' + nice(f.elements.d.value));
    lines.push('Delegates: ' + (f.elements.n.value || ''));
    lines.push('Type: ' + f.elements.t.value);
    lines.push('Catering: ' + f.elements.c.value);
    lines.push('Overnight rooms: ' + f.elements.o.value);
    lines.push('Company or name: ' + (f.elements.nm.value || ''));
    return lines;
  }

  document.querySelectorAll('form.bk').forEach(function (f) {
    var kind = f.getAttribute('data-kind'), err = f.querySelector('.err');
    if (kind === 'stay') {
      var ci = f.elements.ci, co = f.elements.co;
      ci.min = iso(today); co.min = iso(new Date(today.getTime() + 864e5));
      ci.addEventListener('change', function () {
        if (!ci.value) return;
        var next = new Date(new Date(ci.value + 'T12:00:00').getTime() + 864e5);
        co.min = iso(next);
        if (!co.value || co.value <= ci.value) co.value = iso(next);
      });
    } else {
      f.elements.d.min = iso(today);
    }
    function valid() {
      var ok = true;
      if (kind === 'stay') ok = !(f.elements.ci.value && f.elements.co.value && f.elements.co.value <= f.elements.ci.value);
      else { var n = +f.elements.n.value; ok = !n || (n >= 1 && n <= 30); }
      err.hidden = ok;
      return ok;
    }
    function lines() { return kind === 'stay' ? stayLines(f) : confLines(f); }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid()) return;
      window.open('https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(lines().join('\n')), '_blank', 'noopener');
    });
    var mail = f.querySelector('.mail');
    if (mail) mail.addEventListener('click', function () {
      if (!valid()) return;
      var subj = kind === 'stay' ? 'Booking enquiry' : 'Conference quote request';
      location.href = 'mailto:' + f.getAttribute('data-mail') + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines().join('\n'));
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
