// Makes the tab icon shine while the page is open and visible.
// Starts when the visitor first moves or scrolls, so Google still sees the normal still icons.
(function () {
  var FRAMES = 30, SIZE = 64, STEP = 85;
  if (!window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return;
  var events = ['mousemove', 'scroll', 'keydown'];

  function start() {
    events.forEach(function (e) { window.removeEventListener(e, start); });
    var links = [].slice.call(document.querySelectorAll('link[rel="icon"]'));
    if (!links.length) return;
    var img = new Image();
    img.onload = function () {
      var c = document.createElement('canvas'), x = c.getContext('2d'), urls = [], n = 0, i;
      c.width = c.height = SIZE;
      for (i = 0; i < FRAMES; i++) {
        x.clearRect(0, 0, SIZE, SIZE);
        x.drawImage(img, i * SIZE, 0, SIZE, SIZE, 0, 0, SIZE, SIZE);
        urls.push(c.toDataURL('image/png'));
      }
      setInterval(function () {
        if (document.hidden) return; // rest while the visitor is on another tab
        links.forEach(function (l) { l.type = 'image/png'; l.href = urls[n]; });
        n = (n + 1) % FRAMES;
      }, STEP);
    };
    img.src = '/icon-shine.webp';
  }
  events.forEach(function (e) { window.addEventListener(e, start, { passive: true }); });
})();
