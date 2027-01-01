/* Helper tampilan: pecahan, gambar SVG, tabel, bagan. */
(function () {
  // Pecahan biasa: F(3,4)
  window.F = function (a, b) {
    return '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>';
  };
  // Pecahan campuran: M(2,1,2) => 2 ½
  window.M = function (w, a, b) {
    return '<span class="mixed">' + w + F(a, b) + '</span>';
  };

  // Batang pecahan: n kotak, k diarsir
  window.fracBar = function (n, k, cols) {
    cols = cols || n;
    var rows = Math.ceil(n / cols), s = 34, w = cols * s, h = rows * s, out = '';
    for (var i = 0; i < n; i++) {
      var x = (i % cols) * s, y = Math.floor(i / cols) * s;
      out += '<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (s - 2) + '" height="' + (s - 2) +
        '" rx="3" fill="' + (i < k ? 'var(--fill-shade)' : 'var(--fill-empty)') + '" stroke="var(--line)" stroke-width="1.5"/>';
    }
    return '<svg class="fig" viewBox="0 0 ' + (w + 2) + ' ' + (h + 2) + '" style="max-width:' + (w + 2) + 'px">' + out + '</svg>';
  };

  // Diagram batang
  window.barChart = function (labels, values, opt) {
    opt = opt || {};
    var max = opt.max || Math.max.apply(null, values), step = opt.step || 5;
    var W = opt.small ? 240 : 360, H = opt.small ? 150 : 230, L = 40, B = 34, T = 14, R = 10;
    var ph = H - B - T, pw = W - L - R, bw = pw / labels.length;
    var s = '<svg class="fig' + (opt.small ? ' small' : '') + '" viewBox="0 0 ' + W + ' ' + H + '">';
    for (var v = 0; v <= max; v += step) {
      var y = T + ph - (v / max) * ph;
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="var(--grid)" stroke-width="1"/>';
      s += '<text x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="' + (opt.small ? 9 : 11) + '" fill="var(--ink-2)">' + v + '</text>';
    }
    labels.forEach(function (lb, i) {
      var h = (values[i] / max) * ph, x = L + i * bw + bw * 0.2;
      s += '<rect x="' + x + '" y="' + (T + ph - h) + '" width="' + (bw * 0.6) + '" height="' + h + '" rx="3" fill="var(--bar)"/>';
      s += '<text x="' + (x + bw * 0.3) + '" y="' + (H - B + 16) + '" text-anchor="middle" font-size="' + (opt.small ? 9 : 11) + '" fill="var(--ink)">' + lb + '</text>';
    });
    s += '<line x1="' + L + '" x2="' + L + '" y1="' + T + '" y2="' + (T + ph) + '" stroke="var(--ink-2)"/>';
    s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + (T + ph) + '" y2="' + (T + ph) + '" stroke="var(--ink-2)"/>';
    if (opt.ylabel) s += '<text x="4" y="10" font-size="10" fill="var(--ink-2)">' + opt.ylabel + '</text>';
    if (opt.xlabel) s += '<text x="' + (W / 2) + '" y="' + (H - 2) + '" text-anchor="middle" font-size="10" fill="var(--ink-2)">' + opt.xlabel + '</text>';
    return s + '</svg>';
  };

  // Piktogram: rows = [[label, jumlahIkon], ...]
  window.pikto = function (title, rows, icon, ket) {
    var h = '<div class="pikto"><div class="pikto-t">' + title + '</div><table>';
    rows.forEach(function (r) {
      h += '<tr><td>' + r[0] + '</td><td class="ic">' + new Array(r[1] + 1).join(icon + ' ') + '</td></tr>';
    });
    return h + '</table><div class="pikto-k">Keterangan: ' + icon + ' = ' + ket + '</div></div>';
  };

  // Tabel sederhana
  window.tabel = function (head, rows) {
    var h = '<table class="tbl"><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>';
    rows.forEach(function (r) { h += '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; });
    return h + '</table>';
  };

  // Kubus satuan isometrik. list = [[x,y,z],...]; sisi +y = DEPAN
  window.cubes = function (list, opt) {
    opt = opt || {};
    var a = 20, b = 11.5, c = 23;
    var pts = [];
    function P(X, Y, Z) { return [(X - Y) * a, (X + Y) * b - Z * c]; }
    list.forEach(function (p) {
      [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]].forEach(function (d) {
        pts.push(P(p[0] + d[0], p[1] + d[1], p[2] + d[2]));
      });
    });
    var minX = Math.min.apply(null, pts.map(function (q) { return q[0]; })) - 8;
    var maxX = Math.max.apply(null, pts.map(function (q) { return q[0]; })) + 8;
    var minY = Math.min.apply(null, pts.map(function (q) { return q[1]; })) - 8;
    var floor = Math.max.apply(null, pts.map(function (q) { return q[1]; }));
    var maxY = floor + (opt.noLabel ? 8 : 34);
    var sorted = list.slice().sort(function (p, q) { return (p[0] + p[1] + p[2]) - (q[0] + q[1] + q[2]) || p[2] - q[2]; });
    function poly(arr, fill) {
      return '<polygon points="' + arr.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') +
        '" fill="' + fill + '" stroke="var(--line)" stroke-width="1.4" stroke-linejoin="round"/>';
    }
    var s = '';
    sorted.forEach(function (p) {
      var x = p[0], y = p[1], z = p[2];
      s += poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 'var(--cube-top)');
      s += poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], 'var(--cube-front)');
      s += poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], 'var(--cube-side)');
    });
    if (!opt.noLabel) {
      var frontX = (minX + maxX) / 2;
      s += '<path d="M' + frontX + ' ' + (floor + 19) + ' l9 -5 m-6 -1 l6 1 -2 5" fill="none" stroke="var(--accent-ink)" stroke-width="2"/>' +
        '<text x="' + frontX + '" y="' + (floor + 31) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-ink)">Depan</text>';
    }
    var w = maxX - minX, h = maxY - minY;
    return '<svg class="fig" viewBox="' + minX + ' ' + minY + ' ' + w + ' ' + h + '" style="max-width:' + Math.round(w * 1.3) + 'px">' + s + '</svg>';
  };

  // Gambar petak persegi (untuk jaring-jaring / tampak). rows = ["0100","1111"]
  window.grid = function (rows, size) {
    var s = size || 22, h = rows.length, w = rows[0].length, out = '';
    rows.forEach(function (r, i) {
      r.split('').forEach(function (ch, j) {
        if (ch === '1') out += '<rect x="' + (j * s + 1) + '" y="' + (i * s + 1) + '" width="' + s + '" height="' + s + '" fill="var(--fill-shade)" stroke="var(--line)" stroke-width="1.5"/>';
      });
    });
    return '<svg class="fig inline" viewBox="0 0 ' + (w * s + 2) + ' ' + (h * s + 2) + '" style="max-width:' + (w * s + 2) + 'px">' + out + '</svg>';
  };

  // Bagan sederhana: induk dengan cabang
  window.bagan = function (root, kids) {
    return '<div class="bagan"><div class="bg-root">' + root + '</div><div class="bg-kids">' +
      kids.map(function (k) {
        if (typeof k === 'string') return '<div class="bg-kid">' + k + '</div>';
        var sub = k[1].join('<br>');
        return '<div class="bg-kid">' + k[0] + (sub ? '<div class="bg-sub">' + sub + '</div>' : '') + '</div>';
      }).join('') + '</div></div>';
  };

  // Bangun datar sederhana dengan label (SVG bebas)
  window.svg = function (w, h, inner, maxw) {
    return '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + (maxw || w) + 'px">' + inner + '</svg>';
  };
})();
