// A tiny pixel landscape built from layered ridgelines, reflections and a night ferry.
function lake(canvas) {
  const ctx = canvas.getContext("2d"),
    W = (canvas.width = 400),
    H = (canvas.height = 250);
  const bg = document.createElement("canvas");
  bg.width = W;
  bg.height = H;
  const b = bg.getContext("2d");
  let seed = 2157;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const r = (g, x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  };
  const grad = (y1, y2, colors) => {
    let gr = b.createLinearGradient(0, y1, 0, y2);
    colors.forEach((c, i) => gr.addColorStop(i / (colors.length - 1), c));
    r(b, 0, y1, W, y2 - y1, gr);
  };
  const disk = (g, x, y, R, c) => {
    for (let i = -R; i <= R; i++) {
      let dx = Math.round(Math.sqrt(R * R - i * i));
      r(g, x - dx, y + i, dx * 2, 1, c);
    }
  };
  grad(0, 143, ["#5240aa", "#9265cf", "#ee7ba3", "#ff9666", "#ffda8a"]);
  for (let i = 0; i < 110; i++) {
    let x = rand() * W,
      y = rand() * 75;
    r(b, x, y, 1 + rand() * 1.6, 1, "#fff3d984");
  }
  for (let i = 0; i < 19; i++) {
    let x = rand() * W,
      y = 18 + rand() * 87;
    for (let j = 0; j < 8; j++)
      r(
        b,
        x + rand() * 68 - 34,
        y + rand() * 6,
        10 + rand() * 42,
        1 + rand() * 2,
        j < 3 ? "#ffbb9977" : "#ff9ca255",
      );
  }
  disk(b, 252, 99, 44, "#ffad643d");
  disk(b, 252, 99, 36, "#ffd5896b");
  disk(b, 252, 99, 31, "#fff1a4");
  for (let i = 0; i < 6; i++) r(b, 218, 101 + i * 5, 68, i / 2 + 1, "#ff9966");
  const hill = (pts, c, s = 1) => {
    let noise = 0;
    for (let i = 1; i < pts.length; i++) {
      let [x1, y1] = pts[i - 1],
        [x2, y2] = pts[i];
      for (let x = x1; x < x2; x++) {
        noise = 0.84 * noise + (rand() - 0.5) * s;
        let y = Math.floor(y1 + ((x - x1) * (y2 - y1)) / (x2 - x1) + noise);
        r(b, x, y, 1, 150 - y, c);
      }
    }
  };
  hill(
    [
      [0, 79],
      [60, 98],
      [109, 75],
      [136, 88],
      [155, 85],
      [206, 107],
      [226, 112],
      [242, 118],
      [257, 116],
      [278, 110],
      [294, 113],
      [320, 81],
      [360, 99],
      [400, 75],
    ],
    "#bb669b",
    2,
  );
  hill(
    [
      [0, 100],
      [49, 80],
      [115, 113],
      [139, 100],
      [155, 96],
      [187, 115],
      [206, 119],
      [234, 130],
      [274, 126],
      [299, 119],
      [321, 106],
      [337, 109],
      [390, 78],
      [400, 80],
    ],
    "#784992",
    2,
  );
  hill(
    [
      [0, 94],
      [18, 81],
      [36, 82],
      [66, 108],
      [101, 116],
      [133, 111],
      [182, 125],
      [215, 139],
      [296, 136],
      [345, 110],
      [380, 94],
      [400, 96],
    ],
    "#473377",
    2.5,
  );
  for (let x = 0; x < 400; x += 3) {
    let h = rand() * (x > 175 && x < 310 ? 6 : 12);
    r(b, x, 143 - h, 3 + rand() * 6, h + 2, "#392a68");
    if (rand() > 0.52) r(b, x + 1, 145 - h, 2, 1, "#ffaf6b");
  }
  hill(
    [
      [0, 88],
      [50, 102],
      [106, 116],
      [136, 120],
      [155, 134],
      [175, 142],
      [222, 148],
      [290, 146],
      [352, 135],
      [400, 115],
    ],
    "#211c50",
    3,
  );
  const tower = (x, y) => {
    let ink = "#1f194b";
    r(b, x - 2, y - 75, 4, 72, ink);
    r(b, x - 1, y - 87, 2, 30, ink);
    [0, 3, 6, 9].forEach((k) => r(b, x - 2, y - 84 + k, 5, 1, ink));
    for (let i = 0; i < 6; i++) {
      let w = 14 - i * 1.1,
        yy = y - i * 11;
      r(b, x - w, yy - 9, w * 2, 12, ink);
      r(b, x - w, yy - 10, 2 * w, 2, "#da7773");
      for (let j = -w + 2; j < w - 1; j += 4)
        r(b, x + j, yy - 7, 2, 4, rand() > 0.25 ? "#ffba61" : "#ae5569");
      for (let t = -22; t <= 22; t++) {
        if (Math.abs(t) > w + 7) continue;
        let roof = Math.abs(t) / (w + 7),
          z = yy - 11 - (1 - roof) ** 2 * 8 - Math.pow(roof, 6) * 4;
        r(b, x + t, z, 1, 3, ink);
      }
      r(b, x - w - 1, yy - 13, w * 2 + 2, 3, ink);
    }
    r(b, x - 18, y, 37, 6, ink);
  };
  tower(99, 115);
  for (let i = 0; i < 100; i++) {
    let x = rand() * 170;
    disk(b, x, 102 + x * 0.245, (rand() * 4 + 2) | 0, "#211c50");
  }
  grad(146, 250, ["#ec7f9c", "#9153a5", "#543992", "#25215f"]);
  for (let y = 146; y < 250; y++) {
    let p = (y - 146) / 104;
    b.globalAlpha = 0.58 * (1 - p);
    b.drawImage(bg, 0, 145 - Math.floor((y - 146) * 0.73), 400, 1, Math.sin(y) * 4, y, 400, 1);
  }
  b.globalAlpha = 1;
  for (let i = 0; i < 680; i++) {
    let x = rand() * W,
      y = rand() * 105 + 146;
    r(b, x, y, rand() * 22 + 1, 1, rand() > 0.5 ? "#ee98ba3a" : "#24145630");
  }
  for (let i = 0; i < 92; i++) {
    let y = rand() * 85;
    r(
      b,
      252 + (rand() - 0.5) * (85 - y * 0.75) - 8,
      146 + y,
      rand() * 21 + 2,
      1 + rand() * 1.7,
      y < 32 ? "#ffd280" : "#fb8e8f",
    );
  }
  for (let i = 0; i < 120; i++) {
    let x = rand() * W,
      y = 250 - Math.pow(Math.abs(x - 204) / 212, 5) * 43 - rand() * 4;
    disk(b, x, y, (rand() * 8 + 1) | 0, "#151441");
    r(b, x, y, 5, 60, "#151441");
  }
  function paint(t = 0) {
    ctx.drawImage(bg, 0, 0);
    for (let i = 0; i < 46; i++) {
      let u = i * 75.91,
        p = (Math.sin(u) + 1) * 0.5;
      r(
        ctx,
        241 + Math.cos(i * 52) * 28 + 12 * Math.sin(u + t * 0.001),
        149 + Math.floor(p * 64),
        3 + 7 * (1 + Math.cos(t * 0.003 + u)),
        1,
        "#fff4a7b0",
      );
    }
    for (let i = 0; i < 5; i++) {
      let x = ((170 + i * 13 + t * 0.008) % 485) - 45,
        y = 44 + Math.sin(i) * 8 + Math.cos(i + 0.0006 * t) * 5;
      let flap = Math.sin(t * 0.005 + i) > 0;
      for (let k of [-1, 1]) {
        r(ctx, x + k, y, 2, 1, "#352255");
        r(ctx, x + 3 * k, y - (flap ? 1 : 0), 2, 1, "#352255");
        r(ctx, x + 4 * k, y - (flap ? 2 : -1), 2, 1, "#352255");
      }
    }
    let x = 147 + Math.sin(t * 0.00015) * 86,
      y = 191 + Math.sin(t * 0.002);
    for (let i = 0; i < 4; i++) r(ctx, x + i * 2, y + i, 40 - i * 4, 1, "#19174c");
    r(ctx, x + 10, y - 6, 18, 6, "#252157");
    r(ctx, x + 8, y - 7, 22, 2, "#1c1849");
    for (let i = 0; i < 4; i++) r(ctx, x + 12 + 4 * i, y - 4, 2, 3, "#ffd677");
    r(ctx, x + 31, y - 10, 1, 11, "#1b1643");
    r(ctx, x + 31, y - 11, 2, 2, "#fff6b1");
    for (let i = 0; i < 7; i++) {
      r(
        ctx,
        x + 9 + Math.sin(t * 0.005 + i) * 5,
        y + 6 + i * 2,
        16 - i * 2,
        1,
        i % 2 ? "#ff9e71" : "#27164b",
      );
    }
  }
  return paint;
}
