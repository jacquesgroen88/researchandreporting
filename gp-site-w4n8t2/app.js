/* Good & Proper concept site: shared behaviour for both variations */
(function () {
  var WA = '27722297122';
  var MIN = 80;
  var root = document.documentElement;
  root.classList.add('js');

  // mobile nav
  var tog = document.querySelector('.nav-toggle');
  if (tog) tog.addEventListener('click', function () {
    var open = root.classList.toggle('nav-open');
    tog.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // WhatsApp links get a prefilled message
  function waLink(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waLink(a.getAttribute('data-wa') || 'Hi Good & Proper, I would like a proposal for an event.');
    a.target = '_blank'; a.rel = 'noopener';
  });

  // version E: tap the food you want, and it travels with the enquiry (also to the proposal page)
  var LK = 'gpLineup';
  var picks = [].slice.call(document.querySelectorAll('input[name=lineup]'));
  var hasLineup = document.body.classList.contains('v-e');
  function lineup() {
    if (!hasLineup) return [];
    if (picks.length) return picks.filter(function (i) { return i.checked; }).map(function (i) { return i.value; });
    try { return JSON.parse(sessionStorage.getItem(LK) || '[]'); } catch (err) { return []; }
  }
  function paintLineup() {
    var l = lineup();
    picks.forEach(function (i) { i.closest('.pick').classList.toggle('on', i.checked); i.parentNode.querySelector('.pick-state').textContent = i.checked ? 'Added' : 'Add'; });
    var list = document.querySelector('.ticket-list'), empty = document.querySelector('.ticket-empty');
    if (list) {
      list.textContent = '';
      l.forEach(function (n) { var li = document.createElement('li'); li.textContent = n; list.appendChild(li); });
      list.hidden = !l.length; empty.hidden = !!l.length;
    }
    document.querySelectorAll('form.proposal:not(#f-lineup)').forEach(function (f) {
      var p = f.querySelector('.lineup-line');
      if (!p) { p = document.createElement('p'); p.className = 'lineup-line'; f.insertBefore(p, f.querySelector('.form-alt')); }
      p.textContent = 'Your lineup: ' + l.join(', '); p.hidden = !l.length;
    });
  }
  if (hasLineup) {
    if (picks.length) {
      var saved = []; try { saved = JSON.parse(sessionStorage.getItem(LK) || '[]'); } catch (err) {}
      picks.forEach(function (i) {
        i.checked = saved.indexOf(i.value) > -1;
        i.addEventListener('change', function () { try { sessionStorage.setItem(LK, JSON.stringify(lineup())); } catch (err) {} paintLineup(); });
      });
    }
    paintLineup();
  }

  // version E: event types switch the photo beside them
  var evs = document.querySelectorAll('.ev-item');
  evs.forEach(function (it) {
    it.querySelector('button').addEventListener('click', function () {
      evs.forEach(function (x) { var on = x === it; x.classList.toggle('on', on); x.querySelector('button').setAttribute('aria-expanded', on ? 'true' : 'false'); });
    });
  });

  // proposal forms
  document.querySelectorAll('form.proposal').forEach(function (f) {
    var guests = f.querySelector('[name=guests]');
    var note = f.querySelector('.fit-note');
    var date = f.querySelector('[name=date]');
    if (date) {
      var t = new Date(); t.setDate(t.getDate() + 1);
      date.min = t.toISOString().slice(0, 10);
    }
    function checkGuests() {
      if (!guests || !note) return true;
      var n = parseInt(guests.value, 10);
      var small = n > 0 && n < MIN;
      note.hidden = !small;
      return !small;
    }
    if (guests) guests.addEventListener('input', checkGuests);
    f.querySelectorAll('.chip-pick input').forEach(function (r) {
      r.addEventListener('change', function () {
        f.querySelectorAll('.chip-pick').forEach(function (c) { c.classList.toggle('on', c.querySelector('input').checked); });
      });
    });
    // two-step version: date and guests first, contact details second
    var two = f.classList.contains('two');
    function stepOneOk() {
      var bad = [date, guests].filter(function (i) { return i && !i.checkValidity(); })[0];
      if (bad) { bad.reportValidity(); return false; }
      if (!checkGuests()) { guests.focus(); return false; }
      return true;
    }
    function goTwo() {
      if (!stepOneOk()) return;
      f.classList.add('on-two');
      var p = f.querySelector('.picked');
      p.querySelector('b').textContent = guests.value + ' guests, ' + new Date(date.value + 'T12:00:00').toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });
      p.hidden = false;
      f.querySelector('.s2-title').focus({ preventScroll: true });
      var r = f.getBoundingClientRect();
      if (r.top < 90 || r.bottom > window.innerHeight) window.scrollTo({ top: window.scrollY + r.top - 100, behavior: 'smooth' });
    }
    if (two) {
      f.querySelector('.next').addEventListener('click', goTwo);
      f.querySelector('.change').addEventListener('click', function () { f.classList.remove('on-two'); date.focus(); });
      [date, guests].forEach(function (i) { i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); goTwo(); } }); });
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (two && !f.classList.contains('on-two')) { goTwo(); return; }
      if (!f.reportValidity()) return;
      if (!checkGuests()) { guests.focus(); return; }
      var d = {};
      new FormData(f).forEach(function (v, k) { d[k] = v; });
      if (hasLineup) d.lineup = lineup().join(', ');
      try { sessionStorage.setItem('gpEnquiry', JSON.stringify(d)); } catch (err) {}
      location.href = f.getAttribute('action');
    });
  });

  // thank-you page personalisation
  var ty = document.querySelector('[data-thanks]');
  if (ty) {
    var d = null;
    try { d = JSON.parse(sessionStorage.getItem('gpEnquiry') || 'null'); } catch (err) {}
    if (d && d.name) {
      var first = String(d.name).trim().split(/\s+/)[0];
      var h = document.querySelector('[data-thanks-name]');
      if (h) h.textContent = 'Thank you, ' + first + '.';
      var s = document.querySelector('[data-thanks-sum]');
      if (s) {
        var bits = [];
        if (d.guests) bits.push(d.guests + ' guests');
        if (d.date) bits.push(new Date(d.date + 'T12:00:00').toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
        if (d.type) bits.push(d.type.toLowerCase());
        if (bits.length) { s.textContent = 'Your enquiry: ' + bits.join(', ') + '.' + (d.lineup ? ' You asked for: ' + d.lineup + '.' : ''); s.hidden = false; }
      }
      var w = document.querySelector('[data-thanks-wa]');
      if (w) w.href = waLink('Hi Good & Proper, it is ' + d.name + '. I just sent an enquiry for ' + (d.guests || '') + ' guests on ' + (d.date || '') + '.' + (d.lineup ? ' We would love: ' + d.lineup + '.' : ''));
    }
  }

  // cuisine filter
  var fb = document.querySelectorAll('.filters button');
  fb.forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-f');
      fb.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('[data-cat]').forEach(function (c) {
        c.hidden = !(k === 'all' || c.getAttribute('data-cat').split(' ').indexOf(k) > -1);
      });
    });
  });

  // sticky mobile bar appears after the hero
  var bar = document.querySelector('.mobile-cta');
  var hero = document.querySelector('[data-hero]');
  if (bar && hero) {
    var onScroll = function () { bar.classList.toggle('show', window.scrollY > hero.offsetHeight * 0.6); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  var hdr = document.querySelector('.site-header');
  if (hdr) {
    var s2 = function () { hdr.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', s2, { passive: true }); s2();
  }
})();
