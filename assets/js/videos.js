// Play looping research videos only while they are on screen (saves bandwidth and CPU).
(function () {
  var videos = document.querySelectorAll('video.autoplay-video');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return; // posters only
  if (!('IntersectionObserver' in window)) {
    videos.forEach(function (v) { v.preload = 'auto'; v.play().catch(function () {}); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); }
        v.play().catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { rootMargin: '200px 0px', threshold: 0.15 });
  videos.forEach(function (v) { io.observe(v); });
})();
