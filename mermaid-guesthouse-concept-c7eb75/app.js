(function () {
  var menu = document.querySelector('.menu'), list = document.getElementById('mnav');
  if (menu && list) menu.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // booking forms: prefill an email enquiry to the guesthouse's public address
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
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (ci.value && co.value && co.value <= ci.value) { err.hidden = false; return; }
      err.hidden = true;
      var lines = ['Hi Mermaid Guest House,', '', "I'd like to book a stay."];
      if (f.elements.r.value) lines.push('Room: ' + f.elements.r.value);
      if (ci.value) lines.push('Check-in: ' + nice(ci.value));
      if (co.value) {
        var n = ci.value ? Math.round((new Date(co.value) - new Date(ci.value)) / 864e5) : 0;
        lines.push('Check-out: ' + nice(co.value) + (n ? ' (' + n + (n === 1 ? ' night)' : ' nights)') : ''));
      }
      lines.push('Guests: ' + f.elements.g.value, '', 'Name: ', 'Phone: ');
      var subj = 'Booking enquiry' + (ci.value ? ' for ' + nice(ci.value) : '');
      location.href = 'mailto:' + f.getAttribute('data-mail') + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  });

  document.querySelectorAll('[data-room]').forEach(function (a) {
    a.addEventListener('click', function () {
      var s = document.querySelector('form.bk select[name=r]');
      if (s) s.value = a.getAttribute('data-room');
    });
  });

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
