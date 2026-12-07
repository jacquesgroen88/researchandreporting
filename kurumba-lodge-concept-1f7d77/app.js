(function () {
  // mobile menu
  var menu = document.querySelector('.menu'), list = document.getElementById('mnav');
  if (menu && list) menu.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // time in South Africa (SAST, UTC+2, no daylight saving)
  var sast = new Date(Date.now() + (new Date().getTimezoneOffset() + 120) * 60000);
  var mins = sast.getHours() * 60 + sast.getMinutes(), day = sast.getDay(); // 0 Sunday
  var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
  // [days, open, close]
  var H = {
    pub: { name: "Jouba's Pub", slots: [[[1, 2, 3, 4, 5, 6], 660, 1260]] },
    restaurant: { name: 'The restaurant', slots: [[[1, 2, 3, 4, 5], 390, 540, 'breakfast'], [[1, 2, 3, 4, 5], 1080, 1200, 'dinner']] }
  };
  function status(key) {
    var h = H[key];
    for (var i = 0; i < h.slots.length; i++) {
      var s = h.slots[i];
      if (s[0].indexOf(day) > -1 && mins >= s[1] && mins < s[2])
        return { on: true, t: h.name + ' is open now' + (s[3] ? ' for ' + s[3] : '') + ', until ' + hm(s[2]) };
    }
    for (var d = 0; d < 8; d++) {
      var dd = (day + d) % 7, best = null;
      h.slots.forEach(function (s) {
        if (s[0].indexOf(dd) > -1 && (d > 0 || s[1] > mins) && (!best || s[1] < best[1])) best = s;
      });
      if (best) return { on: false, t: h.name + ' opens ' + (d === 0 ? 'today' : d === 1 ? 'tomorrow' : names[dd]) + ' at ' + hm(best[1]) + (best[3] ? ' for ' + best[3] : '') };
    }
    return { on: false, t: '' };
  }
  document.querySelectorAll('[data-live]').forEach(function (el) {
    var k = el.getAttribute('data-live'), r;
    if (k === 'checkin') r = { on: mins >= 840, t: mins >= 840 ? 'Check-in is open now, from 14:00' : 'Check-in from 14:00 today' };
    else r = status(k);
    if (r.t) el.querySelector('span').textContent = r.t;
    el.classList.toggle('on', r.on);
  });
  document.querySelectorAll('[data-today]').forEach(function (el) {
    if (el.getAttribute('data-today').split(',').indexOf(String(day)) > -1) el.classList.add('now');
  });

  // forms: prefill an email to the lodge's published bookings address
  function iso(d) { return d.toISOString().slice(0, 10); }
  function nice(v) {
    var d = new Date(v + 'T12:00:00');
    return d.toLocaleDateString('en-ZA', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function val(f, n) { return f.elements[n] ? f.elements[n].value.trim() : ''; }
  var today = new Date();
  document.querySelectorAll('form.bk').forEach(function (f) {
    var kind = f.getAttribute('data-kind'), err = f.querySelector('.err');
    var ci = f.elements.ci, co = f.elements.co;
    if (ci) {
      ci.min = iso(today); co.min = iso(new Date(today.getTime() + 864e5));
      ci.addEventListener('change', function () {
        if (!ci.value) return;
        var next = new Date(new Date(ci.value + 'T12:00:00').getTime() + 864e5);
        co.min = iso(next);
        if (!co.value || co.value <= ci.value) co.value = iso(next);
      });
    }
    if (f.elements.d) f.elements.d.min = iso(today);
    function message() {
      var L;
      if (kind === 'conf') {
        L = ['Hi Kurumba Lodge, I would like to enquire about a conference or function.'];
        if (val(f, 'd')) L.push('Date: ' + nice(val(f, 'd')));
        L.push('Delegates: ' + val(f, 'n'));
        L.push('Venue: ' + val(f, 'v'));
        L.push('Catering: ' + val(f, 'c'));
        L.push('Accommodation for delegates: ' + val(f, 'a'));
      } else {
        L = ['Hi Kurumba Lodge, I would like to book.'];
        if (val(f, 'r')) L.push('Room: ' + val(f, 'r'));
        if (ci.value) L.push('Check-in: ' + nice(ci.value));
        if (co.value) {
          var n = ci.value ? Math.round((new Date(co.value) - new Date(ci.value)) / 864e5) : 0;
          L.push('Check-out: ' + nice(co.value) + (n ? ' (' + n + (n === 1 ? ' night)' : ' nights)') : ''));
        }
        L.push('Guests: ' + val(f, 'g'));
        if (f.elements.b) L.push('Breakfast: ' + val(f, 'b'));
      }
      if (val(f, 'm')) L.push('Notes: ' + val(f, 'm'));
      L.push('Name: ' + val(f, 'nm'));
      L.push('Phone: ' + val(f, 'ph'));
      return L.join('\n');
    }
    function valid() {
      if (ci && ci.value && co.value && co.value <= ci.value) { err.hidden = false; return false; }
      err.hidden = true; return true;
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid()) return;
      var subj = kind === 'conf' ? 'Conference enquiry' : 'Booking enquiry';
      location.href = 'mailto:' + f.getAttribute('data-mail') + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(message());
    });
  });

  // links that preselect a room or venue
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
