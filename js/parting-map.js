/* Draws a top-down map of a style: head facing left, braids running back. */
window.partingMap = function (kind, n) {
  var CX = 118, CY = 110, RX = 88, RY = 74, out = '';
  var strand = function (x, y, a, w, l, twist) {
    var t = 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + a.toFixed(1) + ')';
    if (twist) return '<ellipse transform="' + t + ' rotate(52)" rx="' + (w * .95).toFixed(1) + '" ry="' + (l * .55).toFixed(1) + '"/>';
    return '<path transform="' + t + '" d="M' + (-l) + ' ' + (-w) + 'Q' + (l * .6) + ' ' + (-w * .8) + ' ' + l + ' 0Q' + (l * .6) + ' ' + (w * .8) + ' ' + (-l) + ' ' + w + '"/>';
  };
  // braid along a curve given by f(t) -> [x, y]
  var along = function (f, w, twist) {
    var pts = [], i, d = 0, step = w * 1.15, s = '', prev;
    for (i = 0; i <= 240; i++) pts.push(f(i / 240));
    prev = pts[0];
    for (i = 1; i < pts.length; i++) {
      var dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1];
      d += Math.hypot(dx, dy);
      if (d >= step) { d = 0; s += strand(pts[i][0], pts[i][1], Math.atan2(dy, dx) * 57.3, w, w * .8, twist); }
    }
    return s;
  };
  var bez = function (p) {
    return function (t) {
      var u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t], x = 0, y = 0;
      for (var k = 0; k < 4; k++) { x += c[k] * p[k][0]; y += c[k] * p[k][1]; }
      return [x, y];
    };
  };
  var head = '<g class="head"><path d="M104 38q9-13 24-2M104 182q9 13 24 2"/><ellipse cx="' + CX + '" cy="' + CY + '" rx="' + RX + '" ry="' + RY + '"/></g>';

  if (kind === 'rows') {
    var line = function (k) { // k from -1 to 1
      var y = k * RY * .84, front = CX - RX * Math.sqrt(1 - k * k * .72) + 5;
      return [[front, CY + y * .72], [CX - 30, CY + y * 1.12], [CX + 58, CY + y * 1.05], [CX + RX - 6, CY + y * .42]];
    };
    var parts = '', w = Math.min(9, 30 / n + 2.4);
    for (var i = 0; i < n; i++) {
      var k = n === 1 ? 0 : -1 + (2 * i + 1) / n, p = line(k), e = p[3];
      out += along(bez(p), w);
      out += along(bez([e, [e[0] + 34, e[1] * 1.0], [e[0] + 70, CY + (e[1] - CY) * 1.7], [330, CY + (e[1] - CY) * 2.1]]), w * .9);
      if (i) { var q = line(-1 + 2 * i / n); parts += '<path d="M' + q[0] + 'C' + q[1] + ' ' + q[2] + ' ' + q[3] + '"/>'; }
    }
    out = '<g class="part">' + parts + '</g><g class="hair">' + out + '</g>';
  } else {
    var grid = '', curls = '', twist = kind === 'twist', long = kind === 'long' || kind === 'boho';
    var bw = n * .13 + 1.2, half = Math.ceil(RY / n);
    for (var r = -half; r <= half; r++) {
      var y0 = CY + r * n, reach = RX * Math.sqrt(Math.max(0, 1 - Math.pow(r * n / RY, 2))), last = null;
      for (var x0 = CX + (r % 2 ? n / 2 : 0) - Math.ceil(RX / n + 1) * n; x0 < CX + RX + n; x0 += n) {
        grid += '<rect x="' + (x0 - n / 2).toFixed(1) + '" y="' + (y0 - n / 2).toFixed(1) + '" width="' + n + '" height="' + n + '"/>';
        if (Math.abs(x0 - CX) > reach - n * .42) continue;
        last = x0;
        out += along((function (x, y) { return function (t) { return [x - n * .34 + t * n * .74, y]; }; })(x0, y0), bw, twist);
      }
      if (last === null) continue;
      // braids leaving the head at the back
      var k2 = (y0 - CY) / RY, sx = last + n * .5, end = long ? 334 : 262 - Math.abs(k2) * 26;
      out += along(bez([[sx, y0], [sx + 40, y0], [end - 50, CY + (y0 - CY) * 1.1], [end, CY + (y0 - CY) * 1.3]]), bw, twist);
      if (kind === 'boho') for (var c = 0; c < 3; c++) {
        var cx = CX + RX + 4 + c * 38, cy = CY + (y0 - CY) * (1.02 + c * .08) + n * .42, d = 'M' + cx + ' ' + cy;
        for (var j = 0; j < 5; j++) d += 'q6 ' + (j % 2 ? -10 : 10) + ' 12 0';
        curls += '<path d="' + d + '"/>';
      }
    }
    var id = 'h' + (window.partingMap.n = (window.partingMap.n || 0) + 1);
    out = '<clipPath id="' + id + '"><ellipse cx="' + CX + '" cy="' + CY + '" rx="' + RX + '" ry="' + RY + '"/></clipPath><g class="part" clip-path="url(#' + id + ')">' + grid + '</g><g class="curl">' + curls + '</g><g class="hair">' + out + '</g>';
  }
  return '<svg class="map" viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + head + out + '</svg>';
};
