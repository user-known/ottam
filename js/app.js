(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fmt(n) { return n.toLocaleString('en-IN'); }
  var PLANS = { foundation: 'Foundation', performance: 'Performance', endurance: 'Endurance' };

  /* photo slots: show the photo only if the file loads, else keep the branded fallback */
  $$('.photo img').forEach(function (img) {
    var box = img.parentNode;
    function ok() { if (img.naturalWidth > 0) box.classList.add('has-img'); }
    function bad() { box.classList.remove('has-img'); if (img.parentNode) img.parentNode.removeChild(img); }
    if (img.complete) { img.naturalWidth > 0 ? ok() : bad(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', bad); }
  });

  /* dialogs */
  function openDlg(d) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  function closeDlg(d) { if (d.close) d.close(); else d.removeAttribute('open'); }
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d || (e.target.closest && e.target.closest('[data-close]'))) closeDlg(d);
    });
  });

  /* router: top-level pages vs home sections */
  var PAGES = { gallery: 'navGallery', athlete: null, app: 'navApp', programs: 'navPrograms', membership: 'navMembership' };
  var vHome = $('#view-home');
  function route(first) {
    var h = location.hash || '#top', key = h.slice(1), isPage = Object.prototype.hasOwnProperty.call(PAGES, key);
    vHome.hidden = isPage;
    Object.keys(PAGES).forEach(function (k) { var v = $('#view-' + k); if (v) v.hidden = k !== key; });
    $$('.nav-links a').forEach(function (a) { a.removeAttribute('aria-current'); });
    $$('.mobile-menu a').forEach(function (a) { a.removeAttribute('aria-current'); });
    document.body.classList.remove('menu-open');
    $('#menuBtn').setAttribute('aria-expanded', 'false');
    if (isPage) {
      $$('a[href="' + h + '"]', $('.site-header')).forEach(function (a) { a.setAttribute('aria-current', 'page'); });
      window.scrollTo(0, 0);
      if (key === 'athlete' && window._athleteInit) window._athleteInit();
      return;
    }
    var el = null;
    try { el = $(h.length > 1 ? h : '#top'); } catch (e) {}
    if (el) {
      if (first && h === '#top') window.scrollTo(0, 0);
      else el.scrollIntoView({ behavior: 'auto', block: 'start' });
    } else {
      window.location.replace('__ottam_not_found__');
    }
  }
  window.addEventListener('hashchange', function () { route(false); });
  route(true);
  $('#menuBtn').addEventListener('click', function () {
    var o = document.body.classList.toggle('menu-open');
    this.setAttribute('aria-expanded', o ? 'true' : 'false');
  });

  /* impact meter */
  var meter = $('#meter');
  for (var i = 0; i < 30; i++) { var b = document.createElement('i'); if (i < 28) b.className = 'on'; meter.appendChild(b); }

  /* count-up (final value is already in the markup) */
  function fmtCount(el, v) { el.textContent = fmt(v) + (el.getAttribute('data-suffix') || ''); }
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target, end = +el.getAttribute('data-count'), t0 = null;
        function step(t) {
          if (!t0) t0 = t;
          var p = Math.min(1, (t - t0) / 1300), v = 1 - Math.pow(1 - p, 3);
          fmtCount(el, Math.round(end * v));
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    $$('[data-count]').forEach(function (el) { io.observe(el); });
  }

  /* carousels (scroll-snap + arrows) */
  $$('.arrows[data-for]').forEach(function (a) {
    var tr = document.getElementById(a.getAttribute('data-for'));
    $$('button', a).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = tr.firstElementChild, step = card.getBoundingClientRect().width + 16;
        tr.scrollBy({ left: step * parseInt(btn.getAttribute('data-dir'), 10), behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  });

  /* how to join accordion (one open) */
  $$('#steps .step').forEach(function (s) {
    $('button', s).addEventListener('click', function () {
      $$('#steps .step').forEach(function (x) {
        var on = x === s;
        x.classList.toggle('open', on);
        $('button', x).setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    });
  });

  /* why us image carousel */
  var whyPh = $$('#whyImg .photo'), whyDots = $$('#whyDots button'), whyI = 0, whyT;
  function why(i) {
    whyI = i;
    whyPh.forEach(function (p, k) { p.hidden = k !== i; });
    whyDots.forEach(function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
  }
  whyDots.forEach(function (d, k) { d.addEventListener('click', function () { why(k); clearInterval(whyT); }); });
  if (!reduce) whyT = setInterval(function () { why((whyI + 1) % whyPh.length); }, 5000);

  /* testimonials */
  var QUOTES = [
    '“I could not run for five minutes when I joined. Eight weeks later I finished my first 5K without stopping, and the coaches never rushed me.”',
    '“My 10K came down by four minutes in one season. Getting splits after every session made it obvious what to fix next.”',
    '“The long runs and the taper plan got me through my first half marathon. Training with the squad made the early mornings easy.”'
  ];
  var pts = $$('.pt');
  pts.forEach(function (p, i) {
    p.addEventListener('click', function () {
      pts.forEach(function (x) { x.setAttribute('aria-selected', x === p ? 'true' : 'false'); });
      $('#quote').textContent = QUOTES[i];
    });
  });

  /* faq accordion */
  $$('#faqList .qa').forEach(function (q) {
    $('button', q).addEventListener('click', function () {
      var open = !q.classList.contains('open');
      $$('#faqList .qa').forEach(function (x) { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); });
      if (open) { q.classList.add('open'); $('button', q).setAttribute('aria-expanded', 'true'); }
    });
  });

  /* custom dropdowns (native select stays as the source of truth) */
  function enhanceSelect(sel) {
    var wrap = document.createElement('div'); wrap.className = 'dd';
    sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel); sel.classList.add('dd-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'dd-btn';
    btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    var lab = document.querySelector('label[for="' + sel.id + '"]'); if (lab) { lab.id = lab.id || sel.id + 'L'; btn.setAttribute('aria-labelledby', lab.id); lab.addEventListener('click', function (e) { e.preventDefault(); btn.focus(); }); }
    btn.innerHTML = '<span class="dd-val"></span><svg class="ic dd-chev" aria-hidden="true"><use href="#i-chevron-down"/></svg>';
    var list = document.createElement('ul'); list.className = 'dd-list'; list.setAttribute('role', 'listbox'); list.id = sel.id + 'List'; list.hidden = true;
    btn.setAttribute('aria-controls', list.id);
    var opts = [].slice.call(sel.options), act = -1;
    opts.forEach(function (o, i) {
      var li = document.createElement('li'); li.setAttribute('role', 'option'); li.id = sel.id + 'O' + i;
      li.innerHTML = '<span></span><svg class="ic dd-tick" aria-hidden="true"><use href="#i-check"/></svg>';
      li.firstChild.textContent = o.textContent;
      li.addEventListener('mousedown', function (e) { e.preventDefault(); });
      li.addEventListener('click', function () { pick(i); close(); btn.focus(); });
      li.addEventListener('mousemove', function () { hl(i); });
      list.appendChild(li);
    });
    wrap.appendChild(btn); wrap.appendChild(list);
    function sync() {
      var i = sel.selectedIndex; btn.querySelector('.dd-val').textContent = opts[i].textContent;
      [].forEach.call(list.children, function (li, k) { li.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    }
    function hl(i) { act = i; [].forEach.call(list.children, function (li, k) { li.classList.toggle('act', k === i); }); if (i > -1) btn.setAttribute('aria-activedescendant', list.children[i].id); }
    function pick(i) { sel.selectedIndex = i; sync(); sel.dispatchEvent(new Event('change', { bubbles: true })); }
    function isOpen() { return !list.hidden; }
    function open() { list.hidden = false; wrap.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); hl(sel.selectedIndex); }
    function close() { list.hidden = true; wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.removeAttribute('aria-activedescendant'); }
    btn.addEventListener('click', function () { isOpen() ? close() : open(); });
    btn.addEventListener('blur', function () { close(); });
    btn.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (!isOpen()) { open(); return; } hl(Math.max(0, Math.min(opts.length - 1, act + (k === 'ArrowDown' ? 1 : -1)))); }
      else if (k === 'Home' && isOpen()) { e.preventDefault(); hl(0); }
      else if (k === 'End' && isOpen()) { e.preventDefault(); hl(opts.length - 1); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (isOpen()) { pick(act); close(); } else open(); }
      else if (k === 'Escape' && isOpen()) { e.preventDefault(); e.stopPropagation(); close(); }
      else if (k === 'Tab') close();
    });
    sel._sync = sync; sync();
    var f = sel.form; if (f) f.addEventListener('reset', function () { setTimeout(sync, 0); });
  }
  $$('#eForm select, #aForm select').forEach(enhanceSelect);

  /* join dialog + form */
  var dlg = $('#join-dlg'), eForm = $('#eForm');
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-join]') : null;
    if (!t) return;
    e.preventDefault();
    var id = t.getAttribute('data-join');
    if (id && PLANS[id]) { $('#ePlan').value = id; $('#ePlan')._sync(); }
    $('#jForm').hidden = false; $('#jOk').hidden = true;
    openDlg(dlg);
    setTimeout(function () { $('#eName').focus(); }, 30);
  });
  function setErr(id, inp, msg) {
    $(id).textContent = msg;
    if (msg) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid');
  }
  eForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#eName'), m = $('#eEmail');
    var okName = !!n.value.trim(), okMail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value.trim());
    setErr('#eNameErr', n, okName ? '' : 'Enter your name.');
    setErr('#eEmailErr', m, okMail ? '' : 'Enter a valid email address.');
    if (!okName) { n.focus(); return; }
    if (!okMail) { m.focus(); return; }
    $('#okTitle').textContent = 'Thanks, ' + n.value.trim().split(' ')[0] + '.';
    $('#okText').textContent = 'We have your enquiry for ' + PLANS[$('#ePlan').value] + ' (' + $('#eBatch').value.toLowerCase() + ' batch). A coach will call to confirm.';
    $('#jForm').hidden = true; $('#jOk').hidden = false;
    window._lead = { name: n.value.trim(), email: m.value.trim() };
    $('#okText').textContent = 'Enquiry received. Taking you to your athlete details.';
    eForm.reset(); $$('#eForm select').forEach(function (s) { s._sync(); });
    setTimeout(function () { closeDlg(dlg); location.hash = '#athlete'; }, 1400);
  });

  /* gallery: filter + lightbox */
  var items = $$('#masonry .g-item'), cur = 0, vis = [];
  function applyFilter(f) {
    items.forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-cat') === f); });
    vis = items.filter(function (it) { return !it.hidden; });
    $('#gCount').textContent = vis.length + (vis.length === 1 ? ' photo' : ' photos');
  }
  $$('#gFilter .pillbtn').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#gFilter .pillbtn').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      applyFilter(b.getAttribute('data-f'));
    });
  });
  applyFilter('all');
  var lb = $('#lightbox'), AR = { r1: 0.8, r2: 1, r3: 1.3333, r4: 0.75 };
  function showLb(i) {
    cur = (i + vis.length) % vis.length;
    var it = vis[cur], ph = $('.photo', it).cloneNode(true), cls = it.className.match(/r\d/);
    var stage = $('#lbStage');
    stage.innerHTML = '';
    stage.style.setProperty('--ar', AR[cls ? cls[0] : 'r3']);
    stage.appendChild(ph);
    $('#lbCat').textContent = $('.g-cap small', it).textContent;
    $('#lbTitle').textContent = it.getAttribute('data-title');
    $('#lbCount').textContent = (cur + 1) + ' / ' + vis.length;
  }
  items.forEach(function (it) {
    it.addEventListener('click', function () { var i = vis.indexOf(it); if (i < 0) return; showLb(i); openDlg(lb); });
  });
  $('#lbPrev').addEventListener('click', function () { showLb(cur - 1); });
  $('#lbNext').addEventListener('click', function () { showLb(cur + 1); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') showLb(cur - 1);
    else if (e.key === 'ArrowRight') showLb(cur + 1);
  });
})();
