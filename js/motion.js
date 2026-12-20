(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('mo');

  /* scroll reveal with stagger */
  var SEL = [
    '.hero .tag', '.hero h1', '.hero p', '.hero-ctas', '.avatars',
    '.sec-head', '.sec .h2', '.mission', '.bento3 > *', '.nums .num', '.track', '.step', '.why-col > *', '.why-row > *',
    '.pt', '.plan', '.qa', '.faq-img', '.cta-card', '.g-hero > .wrap > *', '.g-item', '.ap-hero-copy > *', '.ap-hero-phone', '.ap-tour .sec-head', '.ap-feat', '.ap-tour-phone', '.ap-card', '.ap-cta-in > *', '.acard', '.asum-in', '.a-submit'
  ].join(',');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target; io.unobserve(t); t.classList.add('in');
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  function prime(root) {
    $$(SEL, root).forEach(function (el) {
      if (el.classList.contains('rv')) return;
      var sib = el.parentNode ? [].indexOf.call(el.parentNode.children, el) : 0;
      el.classList.add('rv'); el.style.setProperty('--d', Math.min(sib, 6) * 70 + 'ms');
      io.observe(el);
    });
  }
  prime(document);

  /* views: re-prime on route change (hidden views never intersect until shown) */
  window.addEventListener('hashchange', function () { setTimeout(function () { prime(document); }, 30); });

  /* hero parallax on the photo */
  var heroPhoto = $('.hero .photo'), ticking = false;
  if (heroPhoto) window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { var y = Math.min(window.scrollY, 700); heroPhoto.style.transform = 'translate3d(0,' + (y * .12).toFixed(1) + 'px,0) scale(1.06)'; ticking = false; });
  }, { passive: true });

  /* header: shrink + shadow after scroll */
  var hd = $('.site-header');
  if (hd) { var f = function () { hd.classList.toggle('scrolled', window.scrollY > 24); }; window.addEventListener('scroll', f, { passive: true }); f(); }

  /* magnetic pill buttons */
  $$('.btn-lime,.btn-dark').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height;
      b.style.transform = 'translate(' + (x * 6).toFixed(1) + 'px,' + (y * 4).toFixed(1) + 'px)';
    });
    b.addEventListener('pointerleave', function () { b.style.transform = ''; });
  });

  /* animated total on the athlete page */
  var tot = $('#sumTotal');
  if (tot) {
    var cur = 0, raf = 0;
    new MutationObserver(function () {
      var to = parseInt(tot.textContent.replace(/[^\d]/g, ''), 10) || 0;
      if (to === cur || tot._busy) return;
      cancelAnimationFrame(raf); var from = cur, t0 = performance.now();
      tot._busy = true;
      (function step(t) {
        var k = Math.min(1, (t - t0) / 420), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
        tot.textContent = '₹' + v.toLocaleString('en-IN'); cur = v;
        if (k < 1) raf = requestAnimationFrame(step); else { cur = to; tot.textContent = '₹' + to.toLocaleString('en-IN'); setTimeout(function () { tot._busy = false; }, 0); }
      })(t0);
    }).observe(tot, { childList: true, characterData: true, subtree: true });
  }
})();
