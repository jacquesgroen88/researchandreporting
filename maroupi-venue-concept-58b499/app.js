(function () {
  // mobile menu
  var menu = document.querySelector('.menu'), list = document.getElementById('mnav');
  if (menu && list) menu.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // enquiry forms: prefill a WhatsApp message (or an email)
  function iso(d) { return d.toISOString().slice(0, 10); }
  function nice(v) {
    var d = new Date(v + 'T12:00:00');
    return d.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  var today = iso(new Date());
  function message(f) {
    var el = f.elements, t = el.t.value;
    var lines = ['Hi Maroupi, I\'d like to check a date at the venue.'];
    lines.push('Event: ' + t);
    lines.push('Date: ' + (el.d.value ? nice(el.d.value) : 'not set yet'));
    if (el.f && el.f.checked) lines.push('We are flexible on the date.');
    lines.push('Guests: ' + (el.g.value ? el.g.value : 'not sure yet'));
    if (el.m && el.m.value.trim()) lines.push('Notes: ' + el.m.value.trim());
    lines.push('Name: ' + (el.n && el.n.value.trim() ? el.n.value.trim() : ''));
    return lines.join('\n');
  }
  function valid(f) {
    var err = f.querySelector('.err'), d = f.elements.d.value;
    var bad = d && d < today;
    err.hidden = !bad;
    return !bad;
  }
  document.querySelectorAll('form.bk').forEach(function (f) {
    f.elements.d.min = today;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid(f)) return;
      window.open('https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(message(f)), '_blank', 'noopener');
    });
    var mb = f.querySelector('[data-mailbtn]');
    if (mb) mb.addEventListener('click', function () {
      if (!valid(f)) return;
      var subj = f.elements.t.value + ' enquiry' + (f.elements.d.value ? ', ' + nice(f.elements.d.value) : '');
      window.location.href = 'mailto:' + f.getAttribute('data-mail') + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(message(f));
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
