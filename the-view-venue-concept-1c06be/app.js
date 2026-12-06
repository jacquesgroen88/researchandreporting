(function () {
  // mobile menu
  var menu = document.querySelector('.menu'), list = document.getElementById('mnav');
  if (menu && list) menu.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  function iso(d) { return d.toISOString().slice(0, 10); }
  function nice(v) {
    var d = new Date(v + 'T12:00:00');
    return d.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  var today = new Date();

  // enquiry forms: prefill WhatsApp or email
  document.querySelectorAll('form.enq').forEach(function (f) {
    var err = f.querySelector('.err'), via = 'wa';
    f.querySelectorAll('input[type=date]').forEach(function (i) { i.min = iso(today); });
    f.querySelectorAll('button[data-via]').forEach(function (b) {
      b.addEventListener('click', function () { via = b.getAttribute('data-via'); });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var el = f.elements, d = el.d && el.d.value, n = el.n ? el.n.value.trim() : 'x';
      if (!d || !n) { err.hidden = false; return; }
      err.hidden = true;
      var lines = ['Hi The View, I would like to check a date.'];
      if (el.n && n) lines.push('Name: ' + n);
      lines.push('Event: ' + el.ev.value);
      lines.push('Date: ' + nice(d));
      if (el.d2 && el.d2.value) lines.push('Second choice: ' + nice(el.d2.value));
      if (el.g && el.g.value) lines.push('Guests: about ' + el.g.value);
      if (el.s && el.s.value && el.s.value !== 'Not sure yet') lines.push('Space: ' + el.s.value);
      if (el.m && el.m.value.trim()) lines.push(el.m.value.trim());
      lines.push('Could we also book a viewing?');
      var text = lines.join('\n');
      if (via === 'mail') {
        location.href = 'mailto:' + f.getAttribute('data-mail') + '?subject=' + encodeURIComponent('Date enquiry: ' + el.ev.value + ', ' + nice(d)) + '&body=' + encodeURIComponent(text);
      } else {
        window.open('https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      }
    });
  });

  // links that preselect a space on the enquiry page
  document.querySelectorAll('[data-space]').forEach(function (a) {
    a.addEventListener('click', function () { try { sessionStorage.setItem('space', a.getAttribute('data-space')); } catch (x) {} });
  });
  try {
    var sp = sessionStorage.getItem('space'), sel = document.querySelector('form.enq select[name=s]');
    if (sp && sel) { sel.value = sp; sessionStorage.removeItem('space'); }
  } catch (x) {}

  // open-now badge in SAST (UTC+2), hours 11:00 to 22:00 daily
  var now = new Date(Date.now() + (today.getTimezoneOffset() + 120) * 60000);
  var mins = now.getHours() * 60 + now.getMinutes(), day = (now.getDay() + 6) % 7;
  var isOpen = mins >= 660 && mins < 1320;
  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.hidden = false;
    b.textContent = isOpen ? 'Open now · until 22:00' : (mins < 660 ? 'Closed now · opens 11:00' : 'Closed now · opens 11:00 tomorrow');
    if (!isOpen) b.classList.add('closed');
  });
  var row = document.querySelector('.hours tr[data-day="' + day + '"]');
  if (row) row.classList.add('today');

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
