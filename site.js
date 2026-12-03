// Beam Reels: play sample reels only while they are on screen, sound toggle, copy email
(function () {
  var vids = document.querySelectorAll('.phone video');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(function () {}); }
        else v.pause();
      });
    }, { rootMargin: '120px' });
    vids.forEach(function (v) { io.observe(v); });
  } else {
    vids.forEach(function (v) { v.preload = 'auto'; v.play().catch(function () {}); });
  }

  document.querySelectorAll('.sound').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.closest('.phone').querySelector('video');
      document.querySelectorAll('.phone video').forEach(function (o) { if (o !== v) o.muted = true; });
      document.querySelectorAll('.sound').forEach(function (o) { if (o !== b) o.textContent = 'Sound'; });
      v.muted = !v.muted; b.textContent = v.muted ? 'Sound' : 'Mute';
      if (!v.muted) { v.currentTime = 0; v.play().catch(function () {}); }
    });
  });

  function select(el) { var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var el = document.getElementById(b.dataset.copy), txt = el.textContent;
      var done = function () { var t = b.textContent; b.textContent = 'Copied'; setTimeout(function () { b.textContent = t; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { select(el); });
      else select(el);
    });
  });
})();

// count up the follower numbers once the banner is on screen
(function () {
  var els = document.querySelectorAll('.sb-count'); if (!els.length) return;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var fmt = function (n, plus) { return (n >= 1000 ? Math.round(n / 1000) + 'K' : String(Math.round(n))) + (plus ? '+' : ''); };
  var io = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return; io.disconnect();
    var t0 = performance.now(), d = 1400;
    (function step(t) { var k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3);
      els.forEach(function (el) { el.textContent = fmt(+el.dataset.to * e, k === 1 && el.dataset.plus); });
      if (k < 1) requestAnimationFrame(step); })(t0);
  }, { threshold: .6 });
  io.observe(els[0]);
})();

// sample reels row: arrow buttons and keyboard
(function () {
  var r = document.getElementById('reels'); if (!r) return;
  var step = function (d) { var c = r.querySelector('.rcard'); r.scrollBy({ left: d * (c.offsetWidth + 16), behavior: 'smooth' }); };
  var p = document.getElementById('prev'), n = document.getElementById('next');
  if (p) p.addEventListener('click', function () { step(-1); }); if (n) n.addEventListener('click', function () { step(1); });
  r.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { step(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); } });
})();
