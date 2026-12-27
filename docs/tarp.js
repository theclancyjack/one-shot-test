/* The striped nylon tarp. It is painted flat once, then redrawn row by row so the ropes
 * pinch it and the wind moves it. lift 0 = tied down, 1 = hauled up on top of the machine. */
window.Tarp = (function () {
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function paint(w, h, letter, seed) {
    var r = rnd(seed), c = document.createElement('canvas'); c.width = w; c.height = h;
    var g = c.getContext('2d'), B = '#1c4fb4', R = '#d8322a', W = '#f1f5fa';
    // stripes, never quite the same width twice
    g.fillStyle = B; g.fillRect(0, 0, w, h);
    var side = w * (0.2 + r() * 0.05), x = 0, order = [W, R, W, B], i = Math.floor(r() * 4);
    [0, 1].forEach(function (right) {
      x = 0;
      while (x < side) {
        var s = w * (0.022 + r() * 0.035);
        g.fillStyle = order[i++ % 4]; g.fillRect(right ? w - x - s : x, 0, s + 1, h); x += s;
      }
    });
    // stencilled letter
    g.fillStyle = '#f7fafc'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 ' + Math.round(w * 0.44) + 'px Archivo, "Arial Black", sans-serif';
    g.save(); g.translate(w / 2, h * 0.29); g.rotate((r() - 0.5) * 0.1); g.fillText(letter, 0, 0); g.restore();
    // folds hang from the top; the light comes from the left
    for (var k = 0, n = 9; k < n; k++) {
      var fx = w * (k + 0.2 + r() * 0.6) / n, fw = w * (0.02 + r() * 0.05), lean = (r() - 0.5) * w * 0.16, top = r() < 0.4 ? h * r() * 0.4 : 0;
      [['rgba(8,16,48,.34)', 0], ['rgba(255,255,255,.2)', -fw * 0.8]].forEach(function (q) {
        g.fillStyle = q[0]; g.beginPath(); g.moveTo(fx + q[1], top);
        g.quadraticCurveTo(fx + q[1] + lean * 0.2, h * 0.5, fx + q[1] + lean, h);
        g.lineTo(fx + q[1] + lean + fw, h); g.quadraticCurveTo(fx + q[1] + fw * 0.5 + lean * 0.2, h * 0.5, fx + q[1], top); g.fill();
      });
    }
    // the weave
    g.fillStyle = 'rgba(8,16,48,.13)'; for (var y = 0; y < h; y += 3) g.fillRect(0, y, w, 1);
    g.fillStyle = 'rgba(255,255,255,.1)'; for (var v = 0; v < w; v += 3) g.fillRect(v, 0, 1, h);
    // hem: uneven, with grommets
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(0, h);
    for (var e = 0; e <= 12; e++) g.lineTo(w * e / 12, h * (0.955 + r() * 0.035));
    g.lineTo(w, h); g.fill();
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(8,16,48,.3)'; g.fillRect(0, h * 0.93, w, 2);
    g.fillStyle = '#d7dde6'; for (var o = 0; o < 6; o++) { g.beginPath(); g.arc(w * (o + 0.5) / 6, h * 0.94, w * 0.012, 0, 7); g.fill(); }
    return c;
  }
  function rope(g, x0, x1, y, sag, s) {
    function path() { g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + sag, x1, y - sag * 0.2); }
    g.lineCap = 'round'; path(); g.strokeStyle = 'rgba(8,16,48,.4)'; g.lineWidth = s * 1.7; g.stroke();
    path(); g.strokeStyle = '#f3cf4a'; g.lineWidth = s; g.stroke();
    path(); g.strokeStyle = '#a97a12'; g.lineWidth = s; g.setLineDash([s * 0.35, s * 0.9]); g.lineCap = 'butt'; g.stroke(); g.setLineDash([]);
  }
  function make(canvas, letter, seed) {
    var buf = null, W = 0, H = 0;
    return {
      size: function () {
        var d = Math.min(2, window.devicePixelRatio || 1), b = canvas.getBoundingClientRect();
        W = canvas.width = Math.max(2, Math.round(b.width * d)); H = canvas.height = Math.max(2, Math.round(b.height * d));
        buf = paint(W, H, letter, seed);
      },
      draw: function (t, lift, gust) {
        if (!buf) return;
        var g = canvas.getContext('2d'); g.clearRect(0, 0, W, H);
        var full = H * (1 - 0.88 * lift), a = 0.44, b = 0.76, step = lift > 0.5 ? 1 : 2;
        for (var y = 0; y < full; y += step) {
          var v = y / full, pin = Math.exp(-Math.pow((v - a) / 0.035, 2)) + Math.exp(-Math.pow((v - b) / 0.035, 2));
          var free = v < a ? 0.12 : v < b ? 0.35 : (v - b) / (1 - b) + 0.35;
          var sx = 0.93 + 0.05 * v - 0.055 * pin * (1 - lift) + 0.02 * lift;
          var sway = Math.sin(t * 1.7 + v * 5 + seed) * W * 0.011 * free * gust + Math.sin(t * 4.1 + v * 13 + seed) * W * 0.004 * free * gust;
          var w = W * sx * (v < 0.03 ? 0.93 + v * 2.3 : 1);
          g.drawImage(buf, 0, Math.min(H - 1, v * H), W, Math.max(1, step * H / full), (W - w) / 2 + sway, y, w, step + 0.6);
        }
        var s = Math.max(2, W * 0.018);
        if (lift < 0.35) { rope(g, W * 0.065, W * 0.935, full * a, H * 0.012, s); rope(g, W * 0.055, W * 0.945, full * b, H * 0.016, s); }
        else rope(g, W * 0.03, W * 0.97, full * 0.6, H * 0.01, s);
      },
    };
  }
  return { make: make };
})();
