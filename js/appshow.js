(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ic(n) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var TABS = [['today', 'Today', 'house'], ['plan', 'Plan', 'calendar-days'], ['progress', 'Progress', 'trending-up'], ['squad', 'Squad', 'users']];

  /* ---------- screens ---------- */
  var S = {};
  S.today = function () {
    var days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], st = ['done', 'done', 'rest', 'now', '', '', ''];
    return '<div class="ph-top"><div><div class="ph-sub">Good morning</div><h4>Ravi</h4></div><span class="ph-av" aria-hidden="true">R</span></div>' +
      '<div class="ph-card" data-card><small>Today &middot; Tempo run</small><div class="ph-big">8.0<span>km</span></div>' +
      '<div class="ph-stats"><div><b>10:00</b><span>Warm-up</span></div><div><b>5:40</b><span>Pace /km</span></div><div><b>Zone 3</b><span>Effort</span></div></div>' +
      '<button class="ph-go" type="button" data-act="start">' + ic('play') + 'Start session</button></div>' +
      '<div class="ph-week" aria-label="This week">' + days.map(function (d, i) { return '<div class="ph-day ' + st[i] + '"><i>' + (st[i] === 'done' ? ic('check') : '') + '</i>' + d + '</div>'; }).join('') + '</div>' +
      '<div class="ph-note"><b>From your coach</b>Keep the first 2 km easy and hold your form on the hill.</div>' +
      '<div class="ph-next">' + ic('clock') + '<span>Next up<b>Long run &middot; Sat 6:00 AM</b></span>' + ic('chevron-right') + '</div>';
  };
  var PLAN = [['Mon', 'Easy run', '5 km', 1], ['Tue', 'Strength', '40 min', 1], ['Wed', 'Rest', '', 'rest'], ['Thu', 'Tempo run', '8 km', 0], ['Fri', 'Mobility', '25 min', 0], ['Sat', 'Long run', '14 km', 0]];
  S.plan = function () {
    return '<div class="ph-top"><div><div class="ph-sub">Week 6 of 12</div><h4>Training plan</h4></div></div>' +
      '<div class="ph-race"><small>Race day &middot; sample</small><b>Coimbatore 10K</b><div class="ph-bar" style="--p:0%" data-bar><i></i></div><span data-left></span></div>' +
      '<ul class="ph-list">' + PLAN.map(function (p, i) {
        var rest = p[3] === 'rest';
        return '<li class="' + (p[3] === 1 ? 'done ' : '') + (rest ? 'rest' : '') + '" data-i="' + i + '"><button type="button"' + (rest ? ' disabled' : '') + ' aria-pressed="' + (p[3] === 1) + '"><span class="d">' + p[0] + '</span><span class="t">' + p[1] + (p[2] ? '<small>' + p[2] + '</small>' : '') + '</span>' + (rest ? '' : '<span class="k">' + ic('check') + '</span>') + '</button></li>';
      }).join('') + '</ul>';
  };
  var SETS = { '4W': [5.58, 5.52, 5.49, 5.41], '8W': [6.1, 5.95, 5.9, 5.78, 5.7, 5.62, 5.5, 5.41], '12W': [6.45, 6.3, 6.22, 6.1, 6.05, 5.95, 5.9, 5.78, 5.7, 5.62, 5.5, 5.41] };
  S.progress = function () {
    return '<div class="ph-top"><div><div class="ph-sub">Average pace</div><h4>Progress</h4></div></div>' +
      '<div class="ph-seg" role="group" aria-label="Range"><button type="button" data-r="4W" aria-pressed="false">4 weeks</button><button type="button" data-r="8W" aria-pressed="true">8 weeks</button><button type="button" data-r="12W" aria-pressed="false">12 weeks</button></div>' +
      '<div class="ph-chart"><div class="ph-chart-h"><b data-pace>5:41 /km</b><span data-delta>-0:41</span></div>' +
      '<svg viewBox="0 0 260 112" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="phg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#D9F24F" stop-opacity=".9"/><stop offset="1" stop-color="#D9F24F" stop-opacity="0"/></linearGradient></defs><path class="ar"/><path class="ln"/><circle class="pt" r="5"/></svg></div>' +
      '<div class="ph-tiles"><div><b>38 km</b><span>This week</span></div><div><b>3</b><span>New PBs</span></div></div>' +
      '<div class="ph-pb">' + ic('medal') + '5K<b>24:10</b></div><div class="ph-pb">' + ic('medal') + '10K<b>51:32</b></div>';
  };
  S.squad = function () {
    return '<div class="ph-top"><div><div class="ph-sub">Your group</div><h4>Squad</h4></div></div>' +
      '<div class="ph-run"><small>Saturday &middot; 6:00 AM</small><b>Long run, 14 km</b><p>' + ic('map-pin') + 'Meeting point, sample</p><div class="ph-run-r"><span data-count>12 going</span><button class="ph-go" type="button" data-act="rsvp">I\'m in</button></div></div>' +
      '<div class="ph-chat" data-chat><div class="ph-msg c">Great tempo on Thursday. Same plan on Saturday, easy first 5 km.</div></div>' +
      '<div class="ph-quick" data-quick><button type="button">On my way</button><button type="button">Running late</button><button type="button">Question</button></div>';
  };

  /* ---------- phone ---------- */
  function mount(host) {
    var cur = null, timers = [], paused = false;
    host.innerHTML = '<div class="ph-bezel"><div class="ph-screen"><div class="ph-status"><span>9:41</span><i class="ph-island"></i><span class="ph-sig">' + ic('signal') + ic('wifi') + ic('battery-full') + '</span></div><div class="ph-body"></div>' +
      '<div class="ph-tabs" role="tablist" aria-label="App sections">' + TABS.map(function (t) { return '<button class="ph-tab" role="tab" type="button" data-s="' + t[0] + '" aria-selected="false">' + ic(t[2]) + t[1] + '</button>'; }).join('') + '</div></div></div>';
    var body = $('.ph-body', host);
    function clear() { timers.forEach(function (t) { clearInterval(t); }); timers = []; }

    function show(name) {
      clear(); cur = name;
      body.style.animation = 'none'; body.offsetWidth; body.style.animation = '';
      body.innerHTML = S[name]();
      $$('.ph-tab', host).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-s') === name ? 'true' : 'false'); });
      if (name === 'plan') plan(); if (name === 'progress') progress('8W'); if (name === 'today') today();
      host.dispatchEvent(new CustomEvent('screen', { detail: name }));
    }

    /* today: live session */
    function today() {
      var card = $('[data-card]', body), tpl = card.innerHTML;
      card.addEventListener('click', function (e) {
        var a = e.target.closest('[data-act]'); if (!a) return; var act = a.getAttribute('data-act');
        if (act === 'start') live();
        if (act === 'stop') { clear(); card.innerHTML = tpl; var n = document.createElement('p'); n.className = 'ph-saved'; n.textContent = 'Session saved to your log.'; if (!$('.ph-saved', body)) body.appendChild(n); }
        if (act === 'pause') { paused = !paused; a.innerHTML = paused ? ic('play') + 'Resume' : ic('pause') + 'Pause'; }
      });
      function live() {
        paused = false; var el = 0, C = 2 * Math.PI * 64, dist = 0;
        card.className = 'ph-card ph-live';
        card.innerHTML = '<small>Tempo run &middot; live</small><div class="ph-ring"><svg viewBox="0 0 150 150"><circle class="bg" cx="75" cy="75" r="64"/><circle class="fg" cx="75" cy="75" r="64" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/></svg><div><span data-t>00:00</span><small>ELAPSED</small></div></div>' +
          '<div class="ph-stats"><div><b data-d>0.00</b><span>km</span></div><div><b data-p>5:40</b><span>Pace /km</span></div><div><b data-h>128</b><span>BPM</span></div></div>' +
          '<div class="ph-live-row"><button class="ph-go alt" type="button" data-act="pause">' + ic('pause') + 'Pause</button><button class="ph-go" type="button" data-act="stop">' + ic('square') + 'Finish</button></div>';
        var fg = $('.fg', card), T = $('[data-t]', card), D = $('[data-d]', card), P = $('[data-p]', card), H = $('[data-h]', card);
        var tick = function () {
          if (paused) return;
          el += 20; dist += 20 / 340; var m = Math.floor(el / 60), s = el % 60;
          T.textContent = pad(m) + ':' + pad(s); D.textContent = dist.toFixed(2);
          var pace = 340 + Math.round(Math.sin(el / 120) * 8); P.textContent = Math.floor(pace / 60) + ':' + pad(pace % 60);
          H.textContent = Math.round(Math.min(158, 128 + el / 80 + Math.sin(el / 50) * 3));
          fg.setAttribute('stroke-dashoffset', (C * (1 - Math.min(1, dist / 8))).toFixed(1));
          if (dist >= 8) { clear(); $('[data-act="stop"]', card).click(); }
        };
        tick(); timers.push(setInterval(tick, 1000));
      }
    }

    /* plan */
    function plan() {
      var list = $('.ph-list', body), bar = $('[data-bar]', body), left = $('[data-left]', body);
      function upd() {
        var tot = $$('li:not(.rest)', list).length, done = $$('li.done', list).length;
        bar.style.setProperty('--p', Math.round(done / tot * 100) + '%');
        left.textContent = done + ' of ' + tot + ' sessions done this week \u00B7 38 days to race';
      }
      list.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || b.disabled) return; var li = b.parentNode;
        li.classList.toggle('done'); b.setAttribute('aria-pressed', li.classList.contains('done') ? 'true' : 'false'); upd();
      });
      requestAnimationFrame(upd);
    }

    /* progress chart */
    function progress(range) {
      var svg = $('.ph-chart svg', body), ar = $('.ar', svg), ln = $('.ln', svg), pt = $('.pt', svg);
      function draw(r) {
        var d = SETS[r], mn = 5.3, mx = 6.55, W = 260, H = 112, pd = 10;
        var xy = d.map(function (v, i) { return [pd + i * (W - 2 * pd) / (d.length - 1), pd + (v - mn) / (mx - mn) * (H - 2 * pd - 8)]; });
        var path = xy.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
        ln.setAttribute('d', path); ar.setAttribute('d', path + ' L' + xy[xy.length - 1][0] + ' ' + H + ' L' + xy[0][0] + ' ' + H + ' Z');
        var last = xy[xy.length - 1]; pt.setAttribute('cx', last[0]); pt.setAttribute('cy', last[1]);
        var sec = function (x) { var mm = Math.floor(x + 1e-6); return mm * 60 + Math.round((x - mm) * 100); };
        var v = sec(d[d.length - 1]); $('[data-pace]', body).textContent = Math.floor(v / 60) + ':' + pad(v % 60) + ' /km';
        var diff = sec(d[0]) - v; $('[data-delta]', body).textContent = '-' + Math.floor(diff / 60) + ':' + pad(diff % 60);
        $$('.ph-seg button', body).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-r') === r ? 'true' : 'false'); });
        if (!reduce) { var L = ln.getTotalLength(); ln.style.transition = 'none'; ln.style.strokeDasharray = L; ln.style.strokeDashoffset = L; ln.getBoundingClientRect(); ln.style.transition = 'stroke-dashoffset .9s var(--ease)'; ln.style.strokeDashoffset = 0; }
      }
      $('.ph-seg', body).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) draw(b.getAttribute('data-r')); });
      draw(range);
    }

    /* squad: delegated */
    body.addEventListener('click', function (e) {
      var r = e.target.closest('[data-act="rsvp"]');
      if (r) { var on = r.classList.toggle('on'); r.textContent = on ? 'Going' : "I'm in"; $('[data-count]', body).textContent = (on ? 13 : 12) + ' going'; return; }
      var q = e.target.closest('[data-quick] button');
      if (q) {
        var chat = $('[data-chat]', body), m = document.createElement('div'); m.className = 'ph-msg me'; m.textContent = q.textContent; chat.appendChild(m);
        setTimeout(function () {
          var c = document.createElement('div'); c.className = 'ph-msg c';
          c.textContent = q.textContent === 'Running late' ? 'No problem. We start easy, so jump in.' : q.textContent === 'Question' ? 'Ask away. I will reply here.' : 'Good. See you at 6.';
          chat.appendChild(c); while (chat.children.length > 4) chat.removeChild(chat.firstChild);
        }, 800);
        while (chat.children.length > 4) chat.removeChild(chat.firstChild);
      }
    });
    host.addEventListener('click', function (e) { var t = e.target.closest('.ph-tab'); if (t) { host._manual = true; show(t.getAttribute('data-s')); } });
    host._show = show; show('today');
    return { show: show, cur: function () { return cur; } };
  }

  var hero = $('[data-phone="hero"]'), tour = $('[data-phone="tour"]');
  if (!hero || !tour) return;
  var ph1 = mount(hero), ph2 = mount(tour);

  /* hero auto-cycle until the visitor touches it */
  if (!reduce) {
    var order = ['today', 'plan', 'progress', 'squad'], k = 0;
    var t = setInterval(function () {
      if (hero._manual) { clearInterval(t); return; }
      if (document.getElementById('view-app').hidden) return;
      k = (k + 1) % order.length; ph1.show(order[k]);
    }, 4200);
  }

  /* tour: features <-> phone */
  var feats = $$('#apFeats .ap-feat');
  function setFeat(name) { feats.forEach(function (f) { var on = f.getAttribute('data-s') === name; f.classList.toggle('on', on); f.setAttribute('aria-selected', on ? 'true' : 'false'); }); }
  feats.forEach(function (f) { f.addEventListener('click', function () { var n = f.getAttribute('data-s'); setFeat(n); ph2.show(n); }); });
  tour.addEventListener('screen', function (e) { setFeat(e.detail); });

  /* smooth scroll helper buttons */
  $$('[data-scroll]').forEach(function (b) { b.addEventListener('click', function () { var el = document.getElementById(b.getAttribute('data-scroll')); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }); });
})();
