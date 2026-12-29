/* Bütün piksel çizimleri burada, kodla üretiliyor. */
const Piksel = (() => {
  const KOYU = "#432a4a";

  // Kenar yumuşatması olmayan küçük çizim katmanı
  function katman(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.max(1, w); c.height = Math.max(1, h);
    return firca(c);
  }
  function firca(c) {
    const g = c.getContext("2d", { willReadFrequently: true });
    const k = {
      c, g,
      r(x, y, w, h, renk) { g.fillStyle = renk; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); return k; },
      e(cx, cy, rx, ry, renk) {
        g.fillStyle = renk;
        for (let y = Math.ceil(-ry); y <= ry; y++) {
          const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry))));
          if (w > 0) g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 1);
        }
        return k;
      },
      halka(cx, cy, r, renk) {
        g.fillStyle = renk;
        for (let a = 0; a < 64; a++) {
          const t = a / 64 * Math.PI * 2;
          g.fillRect(Math.round(cx + Math.cos(t) * r), Math.round(cy + Math.sin(t) * r), 1, 1);
        }
        return k;
      },
      cizgi(x1, y1, x2, y2, renk, kalin = 1) {
        const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
        for (let i = 0; i <= n; i++) k.r(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n, kalin, kalin, renk);
        return k;
      },
      // Şeklin çevresine 1 piksel koyu çizgi
      cevre(renk = KOYU) {
        const { width: w, height: h } = c, d = g.getImageData(0, 0, w, h).data;
        const dolu = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0;
        g.fillStyle = renk;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++)
          if (!dolu(x, y) && (dolu(x - 1, y) || dolu(x + 1, y) || dolu(x, y - 1) || dolu(x, y + 1))) g.fillRect(x, y, 1, 1);
        return k;
      },
      koy(o, x, y) { g.drawImage(o.c, Math.round(x), Math.round(y)); return k; },
    };
    return k;
  }

  function rastgele(tohum) {
    return () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
  }

  /* ---------- KARAKTER ---------- */
  // goz: acik, kapali, mutlu, siki, kirpSol, kirpSag, yildiz | agiz: gulus, acik, o, dil | bak: [-1 sol / 1 sağ, 1 aşağı]
  const IFADELER = {
    normal: {}, kapali: { goz: "kapali" },
    mutlu: { goz: "mutlu", agiz: "acik", yanak: 1 }, utangac: { goz: "mutlu", yanak: 1 }, siki: { goz: "siki", agiz: "o", yanak: 1 },
    kirpSol: { goz: "kirpSol", agiz: "acik" }, kirpSag: { goz: "kirpSag", agiz: "acik" }, dil: { goz: "kirpSag", agiz: "dil", yanak: 1 },
    saskin: { goz: "acik", agiz: "o", kas: -2 }, yildiz: { goz: "yildiz", agiz: "acik", yanak: 1, kas: -1 },
    gulen: { agiz: "acik" }, utanBak: { bak: [1, 1], yanak: 1 },
    asagi: { bak: [0, 1] }, solaGulen: { bak: [-1, 0], agiz: "acik", yanak: 1 }, sagaGulen: { bak: [1, 0], agiz: "acik", yanak: 1 },
    solaMerak: { bak: [-1, 0], agiz: "o", kas: -2 }, sagaMerak: { bak: [1, 0], agiz: "o", kas: -2 },
  };
  function karakter(ad) {
    const { goz = "acik", agiz = "gulus", yanak = 0, kas = 0, bak = [0, 0] } = IFADELER[ad];
    const k = katman(104, 118), x0 = 52;
    const SAC = "#5e2c42", SAC_K = "#411d35", SAC_KK = "#2c1427", SAC_A = "#8f4463", SAC_P = "#c07a9c";
    const TEN = "#f6d3ae", TEN_G = "#e8b48e", TEN_K = "#d3957a";
    const KAZAK = "#f0a3bb", KAZAK_K = "#d27a9a", KAZAK_A = "#f9c3d2";
    const ayna = f => { f(x => x, 1); f(x => 103 - x, -1); };
    const yan = (X, yon, x, y, w, h, renk) => k.r(yon > 0 ? X(x) : X(x + w - 1), y, w, h, renk);

    // sarmal lüle: aşağı doğru dönen, ucu incelen tek tutam
    const lule = (x, y1, y2, gen, faz, yon = 1, kok = 0) => {
      for (let y = y1; y < y2; y++) {
        const p = ((y + faz) % 10) / 10, uc = Math.min(1, (y2 - y) / 7);
        const yari = gen / 2 * (.78 + .3 * Math.sin(Math.PI * p)) * (.35 + .65 * uc) * (kok ? Math.min(1, .2 + (y - y1) / kok) : 1);
        const m = x + Math.sin((y + faz) / 10 * Math.PI) * 1.6 * yon + (kok ? Math.max(0, 1 - (y - y1) / kok) * 7 * (x < x0 ? 1 : -1) : 0), a = Math.round(m - yari), b = Math.round(m + yari);
        for (let i = a; i <= b; i++) {
          const u = (i - a) / Math.max(1, b - a), d = (p + (yon > 0 ? u : 1 - u) * .5 + 1) % 1;
          k.r(i, y, 1, 1, i === a || i === b ? SAC_KK : d < .12 ? SAC_KK : d < .3 ? SAC_K : d < .52 ? SAC : d < .68 ? SAC_A : SAC);
        }
      }
    };

    // arkadaki kabarık saç ve uzun lüleler
    k.e(x0, 38, 35, 31, SAC_K).r(20, 38, 64, 38, SAC_K);
    ayna((X, yon) => {
      const f = yon > 0 ? 0 : 4;
      lule(X(28), 60, 100, 9, 3 + f, yon); lule(X(13), 30, 76, 9, 1 + f, yon, 18); lule(X(20), 38, 97, 10, 6 + f, yon);
    });

    // boyun ve kazak
    k.e(x0, 100, 26, 20, KAZAK).r(26, 100, 52, 18, KAZAK);
    k.r(47, 70, 10, 13, TEN_K).e(x0, 82, 7, 3, TEN_G);
    k.r(43, 82, 4, 3, "#fff6ea").r(57, 82, 4, 3, "#fff6ea").r(45, 84, 14, 2, "#fff6ea");
    k.r(46, 88, 12, 1, KAZAK_A);

    // yuvarlak, tombul yüz
    for (let y = 34; y < 75; y++) {
      const alt = Math.max(0, y - 58), w = Math.round(25 * Math.sqrt(1 - (alt / 17) ** 2 * .93));
      k.r(x0 - w, y, w * 2, 1, TEN);
      if (y > 60) k.r(x0 - w, y, 2, 1, TEN_G).r(x0 + w - 2, y, 2, 1, TEN_G);
      if (y > 72) k.r(x0 - w, y, w * 2, 1, TEN_G);
    }

    // tepe: dalgalı kenar, ayrıktan inen kıvrımlı teller
    for (let y = 6; y < 40; y++) {
      const w = 35 * Math.sqrt(Math.max(0, 1 - ((y - 38) / 32) ** 2)), d = Math.sin(y / 1.9) * 1.2;
      if (y < 31) k.r(x0 - w - d, y, w * 2 + d * 2, 1, SAC);
      else k.r(x0 - w - d, y, 14, 1, SAC).r(x0 + w + d - 14, y, 14, 1, SAC);
    }
    for (let x = 29; x < 76; x++) k.r(x, 38, 1, 5, TEN_G);
    // kâkül: kısa lüleler
    [[52, 38, 4], [45, 40, 1], [59, 40, 8], [38, 42, 6], [66, 42, 3], [31, 46, 2], [73, 46, 7]].forEach(([x, y, f]) => lule(x, 25, y, 9, f, x < x0 ? 1 : -1));
    for (let n = -6; n <= 6; n++) for (let i = 0; i <= 40; i++) {
      const t = i / 40, x = 48 + n * 6.2 * Math.pow(t, .55) + (n > 0 ? t * 2 : 0) + Math.sin(t * 13 + n) * 1.4, y = 8 + t * (21 + Math.abs(n) * 1.6);
      if (Math.abs(x - x0) > 33 * Math.sqrt(Math.max(0, 1 - ((y - 38) / 32) ** 2))) continue;
      k.r(x, y, 1, 1, SAC_K);
      if (t > .3 && t < .72) k.r(x + 2, y, 2, 1, t > .4 && t < .55 && Math.abs(n) < 5 ? SAC_P : SAC_A);
    }
    // yanaklara düşen lüleler
    ayna((X, yon) => { lule(X(24), 38, 81, 9, yon > 0 ? 5 : 1, yon); });
    // çiçek toka
    k.r(74, 24, 4, 11, "#fffaf2").r(70, 28, 12, 4, "#fffaf2").r(72, 26, 8, 8, "#fffaf2").r(74, 28, 4, 4, "#f4bd55");

    // kocaman, ışıltılı gözler
    ayna((X, yon) => {
      const g = 33; // gözün dış kenarı
      const tur = goz === "kirpSol" ? (yon > 0 ? "mutlu" : "acik") : goz === "kirpSag" ? (yon > 0 ? "acik" : "mutlu") : goz;
      const p = (x, y, w, h, renk) => yan(X, yon, g + x, y, w, h, renk);
      p(3, 43 + kas, 5, 1, SAC_K);
      if (tur === "kapali") { p(2, 54, 8, 2, KOYU); p(1, 56, 2, 2, KOYU); p(9, 56, 2, 2, KOYU); return; }
      if (tur === "mutlu") { p(3, 52, 5, 2, KOYU); p(1, 54, 3, 2, KOYU); p(7, 54, 3, 2, KOYU); p(0, 56, 2, 2, KOYU); p(9, 56, 2, 2, KOYU); return; }
      if (tur === "siki") { for (let i = 0; i < 4; i++) { p(1 + i * 2, 50 + i, 3, 2, KOYU); p(1 + i * 2, 57 - i, 3, 2, KOYU); } return; }
      p(0, 49, 11, 12, "#fffaf4");
      // bakılan yöne kayan iris: ayna olduğu için sol ve sağ göz ayrı hesaplanır
      const kay = bak[0] === -yon ? -2 : 0;
      p(2 + kay, 48, 9, 14, "#3b2230"); p(3 + kay, 55, 7, 6, "#8c5238"); p(4 + kay, 58, 5, 3, "#d08d58"); p(5 + kay, 52, 3, 5, "#2a1724");
      p(2, 61, 1, 1, TEN); p(10, 61, 1, 1, TEN);
      const kapak = bak[1] ? 4 : 0;
      if (kapak) p(0, 46, 11, kapak + 1, TEN);
      p(2, 46 + kapak, 7, 2, KOYU); p(0, 47 + kapak, 11, 2, KOYU); p(-1, 49 + kapak, 2, 2, KOYU); p(-2, 50 + kapak, 1, 1, KOYU);
      const sx = (yon > 0 ? 36 + kay : 61 - kay);
      if (tur === "yildiz") k.r(sx + 1, 51, 2, 8, "#ffe9a0").r(sx - 2, 54, 8, 2, "#ffe9a0").r(sx, 53, 4, 4, "#ffe9a0").r(sx + 1, 54, 2, 2, "#fff").r(sx + 4, 58, 2, 2, "#fff");
      else k.r(sx, 50 + kapak, 4, 4 - kapak / 2, "#fff").r(sx + 5, 57, 2, 2, "#fff");
    });

    // pembe yanaklar
    for (const x of [30, 66]) {
      if (yanak) k.r(x, 62, 8, 1, "#f39a98").r(x - 1, 63, 10, 4, "#f08a90").r(x, 67, 8, 1, "#f39a98").r(x + 1, 64, 1, 2, "#fbd0c4").r(x + 4, 64, 1, 2, "#fbd0c4").r(x + 7, 64, 1, 2, "#fbd0c4");
      else k.r(x + 1, 63, 6, 1, "#f5a9a0").r(x, 64, 8, 2, "#f5a9a0").r(x + 1, 66, 6, 1, "#f5a9a0").r(x + 2, 64, 1, 2, "#fbd0c4").r(x + 5, 64, 1, 2, "#fbd0c4");
    }
    const DUDAK = "#8a3a48";
    if (agiz === "acik") k.r(47, 64, 10, 2, DUDAK).r(48, 66, 8, 2, DUDAK).r(49, 68, 6, 1, DUDAK).r(50, 69, 4, 1, DUDAK).r(49, 65, 6, 1, "#fffaf4").r(50, 67, 4, 2, "#f08a98");
    else if (agiz === "o") k.r(50, 65, 4, 5, DUDAK).r(49, 66, 6, 3, DUDAK).r(51, 67, 2, 2, "#e77f8f");
    else {
      k.r(48, 65, 1, 2, DUDAK).r(55, 65, 1, 2, DUDAK).r(49, 67, 6, 1, DUDAK);
      if (agiz === "dil") k.r(50, 67, 5, 4, "#f08a98").r(51, 71, 3, 1, "#f08a98").r(52, 68, 1, 2, "#d0607a");
      else k.r(50, 68, 4, 1, "#e77f8f");
    }

    // masadaki açık kitap
    for (let y = 101; y < 118; y++) {
      const w = 25 + Math.round((y - 101) * .4);
      k.r(x0 - w - 2, y, w * 2 + 4, 1, y > 114 ? "#8d4a68" : "#b0607f");
      if (y < 115) k.r(x0 - w, y, w * 2, 1, "#fff8e8").r(x0 - 1, y, 2, 1, "#d9bfae").r(x0 - 3, y, 2, 1, "#f0dfce").r(x0 + 1, y, 2, 1, "#f0dfce");
    }
    for (const [x, y, w, r] of [[30, 107, 14, "#c3a9c4"], [29, 110, 17, "#c3a9c4"], [28, 113, 9, "#efb26f"], [59, 107, 15, "#c3a9c4"], [59, 110, 9, "#e77f9f"], [59, 113, 17, "#c3a9c4"]]) k.r(x, y, w, 1, r);
    // kollar ve eller
    ayna((X, yon) => {
      for (let i = 0; i < 14; i++) yan(X, yon, 27 + i, 88 + Math.round(i * .75), 5, 11 - Math.round(i * .15), i > 11 ? KAZAK_K : KAZAK);
      for (let i = 0; i < 12; i++) yan(X, yon, 28 + i, 98 + Math.round(i * .7), 3, 1, KAZAK_K);
      yan(X, yon, 35, 87, 1, 5, KAZAK_K); yan(X, yon, 36, 91, 1, 4, KAZAK_K);
      yan(X, yon, 44, 98, 6, 8, TEN); yan(X, yon, 50, 99, 1, 6, TEN); yan(X, yon, 44, 106, 5, 1, TEN_K); yan(X, yon, 47, 102, 3, 1, TEN_K);
    });
    // kalem
    k.cizgi(66, 89, 59, 103, "#8d7fc4", 2).r(58, 104, 2, 2, KOYU);
    return k.cevre();
  }

  /* ---------- EŞYALAR ---------- */
  const KEDI = { K: "#fff6ea", G: "#efd9cc", GK: "#cfa9a4", T: "#f0b782", TA: "#f8cf9f", TK: "#cc8757", P: "#f4a5b8" };
  function kediKafa(ifade) {
    const k = katman(36, 30), { K, G, T, TA, TK, P } = KEDI;
    // kulaklar
    for (let i = 0; i < 9; i++) {
      const w = 2 + Math.round(i * .95);
      k.r(5, 2 + i, w, 1, T).r(31 - w, 2 + i, w, 1, K);
      if (i > 2 && i < 8) k.r(7, 2 + i, w - 4, 1, P).r(33 - w, 2 + i, w - 4, 1, P);
    }
    // tombul yanaklı kafa
    k.e(18, 16, 13, 10, K).e(18, 19, 15, 8, K);
    k.g.globalCompositeOperation = "source-atop";
    k.r(4, 24, 28, 1, G).r(3, 25, 30, 4, G);
    k.e(9, 9, 8, 7, T).e(8, 7, 5, 3, TA).e(28, 7, 4, 3, "#a9808a");
    k.r(17, 6, 1, 4, TK).r(14, 6, 1, 3, TK).r(20, 6, 1, 3, G).r(3, 14, 4, 1, TK).r(4, 17, 3, 1, TK);
    k.g.globalCompositeOperation = "source-over";
    // gözler
    for (const x of [9, 22]) {
      if (ifade === "acik") k.r(x, 14, 5, 6, KOYU).r(x + 1, 13, 3, 8, KOYU).r(x + 1, 17, 3, 3, "#7fae86").r(x + 1, 14, 2, 2, "#fff").r(x + 3, 18, 1, 1, "#fff");
      else if (ifade === "mutlu") k.r(x + 1, 15, 3, 1, KOYU).r(x, 16, 2, 1, KOYU).r(x + 3, 16, 2, 1, KOYU).r(x - 1, 17, 1, 1, KOYU).r(x + 5, 17, 1, 1, KOYU);
      else k.r(x - 1, 16, 1, 1, KOYU).r(x + 5, 16, 1, 1, KOYU).r(x, 17, 1, 1, KOYU).r(x + 4, 17, 1, 1, KOYU).r(x + 1, 18, 3, 1, KOYU);
    }
    // burun, ağız, yanak
    k.r(16, 19, 4, 1, "#e0788f").r(17, 20, 2, 1, "#e0788f").r(14, 21, 1, 1, KOYU).r(21, 21, 1, 1, KOYU).r(15, 22, 2, 1, KOYU).r(19, 22, 2, 1, KOYU).r(17, 21, 2, 1, KOYU);
    if (ifade === "mutlu") k.r(17, 23, 2, 2, "#f08a98");
    const y = ifade === "uyku" ? "#f8c6c0" : "#f39aa6";
    k.r(6, 20, 4, 2, y).r(26, 20, 4, 2, y);
    k.cevre();
    k.r(1, 18, 4, 1, "#a9808a").r(2, 21, 3, 1, "#a9808a").r(31, 18, 4, 1, "#a9808a").r(31, 21, 3, 1, "#a9808a");
    return k;
  }
  // ifade: uyku, acik, mutlu | kuyruk: -1..1 | egim: kafanın yaslandığı yön | pati: hamur yoğuran pati
  function kedi(ifade, kuyruk = 0, egim = 0, pati = 0) {
    const k = katman(66, 46), { K, G, GK, T, TA, TK } = KEDI, uyku = ifade === "uyku";
    // arkadan kıvrılan kuyruk
    if (!uyku) for (let i = 0; i <= 26; i++) {
      const t = i / 26, x = 54 + Math.sin(t * 2.6) * 6 + kuyruk * t * t * 4, y = 34 - t * 24;
      k.e(x, y, 3.2, 3, i > 20 ? K : i % 8 > 5 ? TK : T);
    }
    // yuvarlak gövde
    k.e(38, 31, 21, 13, K).r(20, 38, 38, 5, K);
    k.g.globalCompositeOperation = "source-atop";
    k.e(46, 21, 11, 6, T).e(45, 19, 8, 2, TA);
    for (const x of [40, 45, 50]) k.r(x, 17, 2, 7, TK).r(x + 1, 24, 1, 2, TK);
    k.e(26, 21, 4, 3, "#a9808a");
    k.r(16, 41, 46, 3, G).e(60, 34, 4, 8, G);
    // arka bacağın kıvrımı
    for (let i = 0; i <= 20; i++) { const a = Math.PI * (1.08 + i / 20 * .8); k.r(49 + Math.cos(a) * 8, 38 + Math.sin(a) * 8, 1, 1, GK); }
    k.g.globalCompositeOperation = "source-over";
    if (uyku) for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      k.e(59 - t * 24, 37 + Math.sin(t * 2.4) * 5, 3, 2.6, i > 21 ? K : i % 8 > 5 ? TK : T);
    }
    k.cevre();
    // ön patiler
    [[15, pati > 0 ? -2 : 0], [26, pati < 0 ? -2 : 0]].forEach(([x, dy]) => {
      const p = katman(13, 9);
      p.e(6, 4, 5, 3, K).r(2, 6, 9, 1, G).r(4, 5, 1, 2, GK).r(7, 5, 1, 2, GK);
      k.koy(p.cevre(), x, 36 + dy);
    });
    // mor tasma ve kalpli künye
    k.koy(kediKafa(ifade), 4 + egim, uyku ? 11 : 7);
    if (!uyku) k.r(15 + egim, 36, 14, 2, "#8d6fc0").r(20 + egim, 37, 2, 2, "#f4bd55").r(22 + egim, 37, 2, 2, "#f4bd55").r(21 + egim, 39, 2, 1, "#f4bd55");
    return k;
  }
  function fincan() {
    const k = katman(32, 26);
    k.e(24, 13, 6, 6, "#9a78b8").e(24, 13, 3, 3, "#e9ddae");
    k.r(4, 4, 20, 19, "#b394cc").r(5, 23, 18, 1, "#9a78b8").r(20, 6, 4, 17, "#9a78b8");
    k.r(4, 3, 20, 3, "#d6bfe3").r(6, 4, 16, 1, "#6a4038");
    kalp(k, 9, 11, "#f8c4d0");
    return k.cevre();
  }
  function kalp(k, x, y, renk) {
    k.r(x, y, 3, 3, renk).r(x + 4, y, 3, 3, renk).r(x, y + 1, 7, 2, renk).r(x + 1, y + 3, 5, 1, renk).r(x + 2, y + 4, 3, 1, renk).r(x + 3, y + 5, 1, 1, renk);
  }
  function kurbaga() {
    const k = katman(36, 34), Y = "#9fbf8c";
    k.e(9, 9, 5, 6, Y).e(26, 9, 5, 6, Y).e(17.5, 20, 15, 12, Y).e(17.5, 25, 9, 6, "#dfe8b8");
    k.r(9, 9, 2, 3, KOYU).r(25, 9, 2, 3, KOYU).r(15, 14, 6, 1, KOYU).r(6, 14, 4, 2, "#ef9fb4").r(26, 14, 4, 2, "#ef9fb4");
    kalp(k, 14, 21, "#e58aa8");
    return k.cevre();
  }
  function rafKitap(k, x, y, w, h, z) {
    const renk = ["#e58aa8", "#8d5f9a", "#a4bd8e", "#efc47e", "#7d8fc4", "#c76b6b", "#cdb0dc"];
    let i = x;
    while (i < x + w - 4) {
      const g = 3 + Math.floor(z() * 4), b = h - Math.floor(z() * 8), r = renk[Math.floor(z() * renk.length)];
      if (i + g > x + w) break;
      k.r(i, y + h - b, g, b, r).r(i + g - 1, y + h - b, 1, b, "#00000030").r(i, y + h - b + 3, g - 1, 1, "#fff3d6");
      i += g + 1;
    }
  }
  function kitaplik() {
    const w = 104, k = katman(w + 2, 128), z = rastgele(77);
    k.r(1, 1, w, 126, "#a8705a").r(1, 1, w, 3, "#c98f6f");
    [[7, 36], [48, 36], [89, 36]].forEach(([y, h], s) => {
      k.r(6, y, w - 10, h, "#8f6577");
      if (s === 0) {
        rafKitap(k, 8, y + 8, 24, 28, z);
        k.r(35, y + 33, 14, 3, "#8a5a45").r(41, y + 28, 2, 5, "#8a5a45").e(42, y + 19, 10, 10, "#8fb3c9");
        k.e(39, y + 16, 5, 4, "#a4bd8e").e(46, y + 23, 4, 3, "#a4bd8e").r(36, y + 12, 3, 2, "#d9ecef");
        rafKitap(k, 80, y + 8, 18, 28, z);
      } else rafKitap(k, 8, y + 6, 90, 30, z);
      k.r(6, y + h, w - 10, 3, "#c98f6f");
    });
    return k.cevre();
  }
  function pano() {
    const k = katman(66, 66);
    k.r(1, 1, 64, 64, "#8a5a75");
    for (const [x, y] of [[4, 4], [34, 4], [4, 34], [34, 34]]) k.r(x, y, 28, 28, "#d9c7cf").r(x, y, 28, 1, "#f3e6e6");
    ["kep", "defter", "takvim", "bilgisayar"].forEach((ad, i) => k.koy(ikon(ad), 7 + (i % 2) * 30, 7 + (i >> 1) * 30));
    return k.cevre();
  }
  function askiliCicek() {
    const k = katman(48, 74), z = rastgele(9);
    k.cizgi(24, 0, 13, 24, "#a8705a").cizgi(24, 0, 34, 24, "#a8705a");
    k.r(11, 24, 26, 12, "#c98f6f").r(13, 36, 22, 3, "#a8705a").r(11, 24, 26, 3, "#e0ad88");
    for (let i = 0; i < 9; i++) {
      let x = 7 + i * 4, boy = 14 + z() * 28;
      for (let y = 0; y < boy; y += 3) { x += z() * 2 - 1; k.e(x, 22 + y, 2, 2, z() > .5 ? "#7f9f78" : "#a4bd8e"); }
    }
    return k.cevre();
  }
  function pencere() {
    const k = katman(72, 62);
    k.r(1, 1, 70, 60, "#fff3e2").r(6, 6, 60, 48, "#3c3a78").r(6, 34, 60, 20, "#6d5a9c").r(6, 45, 60, 9, "#b97fb0");
    k.e(50, 17, 8, 8, "#fbe8a8").e(54, 14, 7, 7, "#3c3a78");
    [[14, 14], [26, 22], [18, 38], [30, 11], [58, 40], [44, 36]].forEach(([x, y]) => k.r(x, y, 1, 1, "#fff").r(x, y + 1, 1, 1, "#d8c4ef"));
    k.r(34, 6, 4, 48, "#fff3e2").r(6, 28, 60, 4, "#fff3e2").r(1, 56, 70, 5, "#dcb9c6");
    return k.cevre();
  }
  function saksi() {
    const k = katman(36, 46);
    [[18, 14, 4, 12], [10, 18, 4, 9], [26, 18, 4, 9], [6, 25, 4, 5], [30, 25, 4, 5]].forEach(([x, y, a, b], i) => k.e(x, y, a, b, i % 2 ? "#7f9f78" : "#a4bd8e"));
    k.r(9, 29, 18, 14, "#e58aa8").r(7, 27, 22, 4, "#f3b3c6").r(23, 31, 4, 12, "#c96d8d");
    return k.cevre();
  }
  function kitapYigini() {
    const k = katman(44, 24);
    k.r(4, 16, 36, 7, "#8d5f9a").r(37, 17, 3, 5, "#fff3d6").r(7, 9, 30, 7, "#efc47e").r(7, 10, 3, 5, "#fff3d6").r(5, 2, 31, 7, "#c76b6b").r(33, 3, 3, 5, "#fff3d6");
    return k.cevre();
  }

  /* ---------- İKONLAR (22x22) ---------- */
  function ikon(ad) {
    const k = katman(22, 22);
    const cizimler = {
      kalp() {
        const P = "#e77f9f";
        k.r(3, 5, 7, 5, P).r(12, 5, 7, 5, P).r(4, 4, 5, 1, P).r(13, 4, 5, 1, P).r(3, 7, 16, 4, P);
        for (let i = 0; i < 7; i++) k.r(4 + i, 11 + i, 14 - i * 2, 1, P);
        k.r(5, 6, 3, 1, "#fff").r(5, 7, 1, 2, "#fff").r(16, 8, 2, 3, "#c65c80");
      },
      bilgisayar() {
        k.r(3, 3, 16, 12, "#cdb0dc").r(5, 5, 12, 8, "#43407c").r(6, 6, 4, 1, "#f3a8c0").r(8, 8, 6, 1, "#fff3d6").r(8, 10, 4, 1, "#a4d0b0");
        k.r(9, 15, 4, 2, "#9a78b8").r(2, 17, 18, 3, "#cdb0dc").r(4, 18, 11, 1, "#6d5088");
      },
      takvim() {
        k.r(3, 4, 16, 15, "#fff8e8").r(3, 4, 16, 4, "#e77f9f").r(6, 2, 2, 4, "#8d5f9a").r(14, 2, 2, 4, "#8d5f9a");
        for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) k.r(5 + x * 3, 10 + y * 3, 2, 2, x === 2 && y === 1 ? "#e77f9f" : "#cbb7cc");
      },
      kep() {
        for (let i = 0; i < 5; i++) k.r(11 - (i + 1) * 2, 4 + i, (i + 1) * 4, 1, "#74589a").r(11 - (5 - i) * 2, 9 + i, (5 - i) * 4, 1, "#74589a");
        k.r(6, 12, 10, 5, "#54407a").r(6, 12, 10, 1, KOYU).r(18, 9, 1, 6, "#efb24f").r(17, 15, 3, 4, "#efb24f").r(10, 8, 2, 1, "#efb24f");
      },
      defter() {
        k.r(4, 2, 14, 17, "#c9647f").r(4, 2, 3, 17, "#953f5e").r(5, 18, 13, 2, "#fff3d6").r(9, 6, 7, 5, "#fff3d6").r(10, 8, 5, 1, "#953f5e").r(13, 11, 3, 6, "#efc47e");
      },
      zarf() {
        k.r(2, 5, 18, 13, "#fff3d6");
        for (let i = 0; i < 8; i++) k.r(2 + i, 5 + i, 2, 1, "#b58aa8").r(18 - i, 5 + i, 2, 1, "#b58aa8");
        kalp(k, 8, 10, "#e77f9f");
      },
    };
    (cizimler[ad] || cizimler.kalp)();
    return k.cevre();
  }

  /* ---------- KLASÖR VE FOTOKART ÇIKARTMALARI ---------- */
  function klasor() {
    const k = katman(29, 24), P = "#e577a5", A = "#f0b2cb", B = "#fbf1f5";
    k.r(4, 0, 8, 1, A).r(10, 0, 2, 1, P).r(3, 1, 1, 1, A).r(4, 1, 8, 1, B).r(12, 1, 1, 1, P).r(2, 2, 1, 1, P).r(3, 2, 10, 1, "#f3dbe7").r(13, 2, 1, 1, P);
    k.r(1, 3, 1, 1, A).r(2, 3, 12, 1, "#f3dbe7").r(14, 3, 14, 1, P);
    k.r(0, 4, 29, 20, P).r(0, 4, 1, 7, A).r(1, 4, 27, 19, B);
    const renk = [["#d3caf0", "#dfd3f0"], ["#e2d6f1", "#ead9ea"], ["#ecd3e2", "#eedde8"], ["#dcc3e2", "#ecd0de"], ["#ebb0ca", "#f0c6d6"]];
    for (let y = 5; y < 23; y++) for (let x = 2; x < 28; x++) k.r(x, y, 1, 1, renk[y < 10 ? 0 : y < 14 ? 1 : y < 19 ? 2 : y < 21 ? 3 : 4][(x + y) % 2]);
    for (const [x, y] of [[7, 7], [14, 7], [22, 8], [4, 11], [13, 11], [16, 13], [26, 13], [22, 15], [3, 18], [15, 18], [26, 18]]) k.r(x, y, 1, 1, "#fff");
    for (const [x, y] of [[19, 10], [7, 15]]) k.r(x - 1, y, 3, 1, "#fff").r(x, y - 1, 1, 3, "#fff");
    return k;
  }
  function cikartma(ad) {
    const k = katman(26, 26);
    ({
      cicek() {
        for (const [x, y] of [[8, 8], [18, 8], [8, 18], [18, 18]]) k.e(x, y, 6, 6, "#fff");
        k.r(8, 8, 10, 10, "#fff");
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          k.cizgi(12.5 + a * 3, 12.5 + b * 3, 12.5 + a * 7, 12.5 + b * 7, "#f29cc4", 2);
          k.cizgi(12.5 + a * 2, 12.5 + b * 2, 12.5 + a * 5, 12.5 + b * 5, "#8fdcf0", 1);
        }
        k.r(11, 11, 4, 4, "#fbe08a");
      },
      atac() {
        const G = "#b9b3c4";
        k.r(8, 2, 10, 2, G).r(6, 4, 2, 17, G).r(18, 4, 2, 13, G).r(8, 21, 7, 2, G).r(15, 8, 2, 13, G).r(11, 6, 4, 2, G).r(9, 8, 2, 10, G);
      },
      yildiz() {
        k.r(11, 2, 4, 6, "#fbd873").r(2, 8, 22, 4, "#fbd873").r(4, 12, 18, 3, "#fbd873").r(6, 15, 14, 4, "#fbd873").r(4, 19, 6, 3, "#fbd873").r(16, 19, 6, 3, "#fbd873").r(9, 6, 8, 3, "#fbd873");
        k.r(9, 11, 2, 3, KOYU).r(15, 11, 2, 3, KOYU).r(12, 14, 2, 1, KOYU).r(7, 14, 2, 1, "#f29c9c").r(17, 14, 2, 1, "#f29c9c");
      },
      fiyonk() {
        for (let i = 0; i < 9; i++) k.r(11 - i, 11 - i * .7, 1, 5 + i * 1.4, "#f29cc4").r(14 + i, 11 - i * .7, 1, 5 + i * 1.4, "#f29cc4");
        k.cizgi(11, 15, 7, 22, "#e577a5", 3).cizgi(13, 15, 17, 22, "#e577a5", 3).r(10, 10, 6, 7, "#e577a5").r(4, 9, 3, 1, "#fff").r(19, 9, 3, 1, "#fff");
      },
      kedi() {
        k.e(13, 15, 10, 8, "#fff4e4").r(4, 5, 4, 8, "#fff4e4").r(18, 5, 4, 8, "#fff4e4").r(5, 7, 2, 3, "#f29cb4").r(19, 7, 2, 3, "#f29cb4");
        k.r(7, 14, 3, 1, KOYU).r(16, 13, 2, 3, KOYU).r(12, 17, 2, 1, "#d9738f").r(11, 18, 1, 1, KOYU).r(14, 18, 1, 1, KOYU).r(5, 17, 3, 1, "#f5a9a0").r(18, 17, 3, 1, "#f5a9a0");
      },
      kiraz() {
        k.cizgi(8, 15, 14, 4, "#7f9f78", 2).cizgi(18, 14, 14, 4, "#7f9f78", 2).e(19, 5, 5, 3, "#a4bd8e").e(8, 18, 5, 5, "#e0587c").e(18, 17, 5, 5, "#e0587c").r(5, 15, 2, 2, "#fff").r(15, 14, 2, 2, "#fff");
      },
      parsomen() {
        k.r(5, 5, 16, 18, "#ffd3c8").r(3, 3, 17, 5, "#ffc0c4").r(3, 3, 14, 2, "#ffe3da").r(18, 3, 4, 5, "#fb97ad").r(19, 8, 2, 15, "#fb97ad").r(5, 8, 14, 1, "#5b62d6");
        for (const [x, y, w] of [[9, 11, 6], [7, 13, 4], [12, 13, 5], [7, 15, 8], [7, 17, 3], [11, 17, 6], [7, 19, 7]]) k.r(x, y, w, 1, "#f04a72");
      },
      ask() {
        k.r(3, 6, 9, 7, "#ffc4bf").r(14, 6, 9, 7, "#fb97ad").r(5, 4, 6, 2, "#ffc4bf").r(15, 4, 6, 2, "#fb97ad").r(11, 8, 4, 5, "#ffb0b6");
        for (let i = 0; i < 10; i++) k.r(3 + i, 13 + i, 20 - i * 2, 1, "#fb97ad").r(3 + i, 13 + i, Math.max(0, 9 - i), 1, "#ffc4bf");
        k.r(18, 6, 2, 2, "#fff").r(20, 8, 1, 1, "#fff");
      },
      kilic() {
        for (let i = 0; i < 13; i++) k.r(9 + i, 14 - i, 3, 2, "#ffc4bf").r(9 + i, 14 - i, 1, 1, "#fff").r(10 + i, 15 - i, 1, 1, "#f04a72");
        k.cizgi(6, 11, 14, 19, "#8f95ee", 2).cizgi(8, 17, 4, 21, "#fb97ad", 2).r(2, 21, 3, 3, "#f04a72");
      },
    })[ad]();
    return k.cevre(ad === "atac" ? "#6f6680" : ["parsomen", "ask", "kilic"].includes(ad) ? "#5b62d6" : KOYU);
  }

  /* ---------- BELGE ÇERÇEVELERİ ----------
     36x36 karo: köşeler 12x12, kenarlar 12 adımda bir tekrar eder (border-image). */
  function cerceve(ad) {
    const N = 36, k = katman(N, N);
    // kenar(boyunca, derinlik): dört kenara birden; kose(x, y): dört köşeye birden
    const kenar = (a, d, w, h, renk) => {
      k.r(12 + a, d, w, h, renk).r(12 + a, N - d - h, w, h, renk).r(d, 12 + a, h, w, renk).r(N - d - h, 12 + a, h, w, renk);
    };
    const kose = (x, y, w, h, renk) => {
      for (const X of [x, N - x - w]) for (const Y of [y, N - y - h]) k.r(X, Y, w, h, renk);
    };
    const hat = (d, h, renk) => { kenar(0, d, 12, h, renk); kose(d, d, 12 - d, h, renk); kose(d, d, h, 12 - d, renk); };
    const zemin = renk => k.r(6, 6, 24, 24, renk);
    ({
      gorev() {
        zemin("#ffe9da");
        hat(2, 2, "#5b62d6"); hat(4, 2, "#fb97ad");
        kose(0, 0, 6, 6, "#fb97ad"); kose(6, 6, 4, 4, "#fb97ad");
        kose(2, 2, 2, 2, "#f04a72"); kose(4, 4, 2, 2, "#ffc4bf"); kose(6, 6, 2, 2, "#f04a72");
      },
      dantel() {
        zemin("#fff4f8");
        hat(5, 2, "#b58ad6"); hat(8, 1, "#e6cdf3");
        for (const a of [0, 6]) { kenar(a, 3, 6, 2, "#f6bcd6"); kenar(a + 1, 1, 4, 2, "#f6bcd6"); kenar(a + 2, 2, 2, 1, "#fff"); }
        kose(1, 1, 10, 10, "#f6bcd6"); kose(2, 0, 8, 12, "#f6bcd6"); kose(0, 2, 12, 8, "#f6bcd6");
        for (const X of [0, 24]) for (const Y of [0, 24]) {
          for (const [x, y, w, h] of [[3, 3, 2, 2], [7, 3, 2, 2], [2, 4, 8, 2], [3, 6, 6, 1], [4, 7, 4, 1], [5, 8, 2, 1]]) k.r(X + x, Y + y, w, h, "#e5588c");
          k.r(X + 3, Y + 4, 1, 1, "#fff");
        }
      },
      gece() {
        zemin("#f3f0ff");
        hat(1, 1, "#f2c14f"); hat(2, 6, "#343a86"); hat(8, 1, "#f2c14f");
        kenar(2, 4, 1, 1, "#fff"); kenar(8, 5, 3, 1, "#f9e08c"); kenar(9, 4, 1, 3, "#f9e08c"); kenar(5, 6, 1, 1, "#9aa5f0");
        kose(1, 1, 10, 10, "#343a86"); kose(5, 1, 2, 10, "#f2c14f"); kose(1, 5, 10, 2, "#f2c14f"); kose(3, 3, 6, 6, "#f2c14f"); kose(5, 5, 2, 2, "#fff6cf");
      },
      bahce() {
        zemin("#fbfaea");
        hat(5, 2, "#6fa37a");
        kenar(1, 3, 3, 2, "#9cc78f"); kenar(5, 7, 3, 2, "#9cc78f"); kenar(8, 3, 3, 3, "#f79ab8"); kenar(9, 4, 1, 1, "#fbe08a");
        kose(4, 0, 4, 12, "#ffb3cb"); kose(0, 4, 12, 4, "#ffb3cb"); kose(2, 2, 8, 8, "#f58cb0"); kose(4, 4, 4, 4, "#fbe08a"); kose(5, 5, 2, 2, "#e8a63c");
      },
      kareli() {
        zemin("#fffaf0");
        for (let y = 0; y < N; y += 2) for (let x = 0; x < N; x += 2) if (Math.min(x, y, N - 2 - x, N - 2 - y) < 8) k.r(x, y, 2, 2, ["#fff", "#f9c0cf", "#ee7f9e"][(x / 2) % 2 + (y / 2) % 2]);
        hat(0, 1, "#c94f78"); hat(8, 1, "#c94f78");
        kose(2, 3, 3, 6, "#6f7fe0"); kose(7, 3, 3, 6, "#6f7fe0"); kose(5, 5, 2, 2, "#4652b8"); kose(3, 4, 1, 1, "#fff"); kose(8, 4, 1, 1, "#fff");
      },
    })[ad]();
    const b = katman(N * 4, N * 4);
    b.g.imageSmoothingEnabled = false;
    b.g.drawImage(k.c, 0, 0, N * 4, N * 4);
    return b.c;
  }

  /* ---------- ODA ---------- */
  function Oda(tuval) {
    const k = firca(tuval), onbellek = {};
    const al = (ad, yap) => onbellek[ad] ||= yap();
    const kiz = ad => al("kiz-" + ad, () => karakter(ad));
    const kediAl = (i, q, e, p) => al(["kedi", i, q, e, p].join(), () => kedi(i, q, e, p));
    const fincanK = fincan(), kurbagaK = kurbaga(), yiginK = kitapYigini(), saksiK = saksi();
    // Dokunulan şeye göre kızın ifadeleri; aynı şeye tekrar dokununca sıradaki gelir
    const YUZLER = {
      sac: ["saskin", "utangac", "mutlu"], papatya: ["yildiz"], goz: ["kirp", "siki"], agiz: ["dil", "saskin"], yuz: ["utangac", "saskin", "mutlu"],
      kitap: ["asagi", "mutlu"], kedi: ["solaGulen"], kurbaga: ["solaGulen", "solaMerak"], fincan: ["mutlu", "sagaGulen"], raf: ["solaMerak", "yildiz"],
      pano: ["sagaGulen"], pencere: ["yildiz"], yigin: ["sagaMerak"], yiginSol: ["solaMerak"], bitki: ["sagaGulen"], bitkiSol: ["solaGulen"],
    };
    let tepki = null, sev = null, parcalar = [], sayac = {}, sonKalp = 0;
    // Mimiklerin akışı: [bitiş ms, ifade]; listede olmayan ifade süresi boyunca aynı kalır
    const AKIS = {
      kirpSol: [[520, "kirpSol"], [800, "gulen"], [1250, "kirpSol"], [9e9, "gulen"]], kirpSag: [[520, "kirpSag"], [800, "gulen"], [1250, "kirpSag"], [9e9, "gulen"]],
      saskin: [[1300, "saskin"], [1430, "kapali"], [9e9, "gulen"]], utangac: [[1000, "utanBak"], [9e9, "utangac"]], siki: [[1100, "siki"], [9e9, "utanBak"]],
    };
    const mimik = (yuz, gecen) => AKIS[yuz]?.find(([son]) => gecen < son)[1] ?? yuz;
    const suruyor = t => tepki && t >= tepki.bas && t < tepki.bas + tepki.sure;
    let arka, W, H, cx, D, olcek;
    function boyutla() {
      const vw = tuval.parentElement.clientWidth;
      olcek = vw < 700 ? 2 : vw < 1750 ? 3 : 4;
      H = 172; W = Math.ceil(vw / olcek); cx = W >> 1; D = 146;
      tuval.width = W; tuval.height = H;
      tuval.style.width = W * olcek + "px"; tuval.style.height = H * olcek + "px";
      arka = katman(W, H);
      arka.r(0, 0, W, H, "#f0e7ab");
      for (let y = 4; y < 104; y += 8) for (let x = (cx % 12) + (y % 16 ? 6 : 0) - 12; x < W; x += 12) arka.r(x, y, 1, 1, "#d9c98a");
      arka.r(0, 104, W, 42, "#cdb0cf").r(0, 104, W, 2, KOYU).r(0, 106, W, 3, "#e5cfe2");
      for (let x = cx % 14; x < W; x += 14) arka.r(x, 109, 1, 37, "#aa87b0");
      arka.koy(pencere(), cx + 138, 42);
      arka.koy(kitaplik(), cx - 100, 19);
      arka.koy(pano(), cx + 56, 30);
      // masa
      arka.r(0, D, W, H - D, "#8b6896").r(0, D, W, 1, KOYU).r(0, D + 1, W, 3, "#b892bd").r(0, H - 3, W, 3, KOYU);
      const z = rastgele(31);
      for (let i = 0; i < W / 7; i++) arka.r(z() * W, D + 6 + z() * 15, 6 + z() * 16, 1, "#77557f");
      if (W > 560) arka.koy(askiliCicek(), cx + 225, 0);
    }
    // Masadaki oynak eşyalar: [ad, çizim, x, y]
    const esyalar = () => [["kurbaga", kurbagaK, cx - 146, D - 28], ["yigin", yiginK, cx + 96, D - 18], ["bitki", saksiK, cx + 150, D - 38], ["yiginSol", yiginK, cx - 202, D - 18],
      ...(W > 560 ? [["bitkiSol", saksiK, cx - 262, D - 38]] : [])];

    function ciz(t) {
      k.koy(arka, 0, 0);
      const s = suruyor(t) ? tepki : null, gecen = s ? t - s.bas : 0, sonum = s ? Math.max(0, 1 - gecen / 900) : 0;
      for (const [ad, c, x, y] of esyalar()) {
        const o = s && s.ad === ad;
        k.koy(c, x + (o && ad !== "kurbaga" ? Math.sin(gecen / 45) * 2 * sonum : 0), y - (o && ad === "kurbaga" ? Math.abs(Math.sin(gecen / 170)) * 14 * sonum : 0));
      }
      const zipla = s && ["mutlu", "dil", "yildiz"].includes(s.yuz) ? Math.round(Math.abs(Math.sin(gecen / 130)) * 2 * sonum) : s && s.yuz === "saskin" && gecen < 260 ? 3 : 0;
      const sallan = s && s.ad === "sac" ? Math.round(Math.sin(gecen / 70) * 1.4 * sonum) : 0;
      k.koy(kiz(s ? mimik(s.yuz, gecen) : t % 4200 > 4050 ? "kapali" : "normal"), cx - 52 + sallan, D - 114 - zipla);

      // kedi: uyurken nefes alır, sevilince uyanıp mırlar
      const mir = sev && t >= sev.bas && t < sev.bit;
      if (mir) {
        const yeni = t - sev.bas < 380, q = Math.round(Math.sin(t / 210));
        k.koy(kediAl(yeni ? "acik" : "mutlu", q, yeni ? 0 : sev.egim, yeni ? 0 : Math.floor(t / 320) % 2 ? 1 : -1), cx - 98, D - 38 - (yeni ? 2 : Math.floor(t / 160) % 2));
      } else {
        const nefes = Math.floor(t / 900) % 2;
        k.koy(kediAl("uyku", 0, 0, 0), cx - 98, D - 38 + nefes);
        const z = t % 5200;
        for (let i = 0; i < 2; i++) { const q = z - i * 700; if (q > 0 && q < 2200) zzz(cx - 92 - q / 260 - i * 2, D - 33 - q / 130, i); }
      }
      k.koy(fincanK, cx + 44, D - 16);
      for (let i = 0; i < 12; i++) {
        const y = i + Math.floor(t / 120) % 4;
        k.r(cx + 53 + Math.sin(i / 2 + t / 500) * 2, D - 19 - y, 2, 1, "#fffaf0");
        k.r(cx + 60 + Math.sin(i / 2 + 2 + t / 500) * 2, D - 20 - y, 1, 1, "#fffaf0");
      }
      if (s && s.ad === "fincan") kalp(k, Math.round(cx + 52 + Math.sin(gecen / 200) * 2), Math.round(D - 24 - gecen / 90), "#f39ab4");
      parcalar = parcalar.filter(p => t < p.bas + p.omur);
      for (const p of parcalar) {
        const g = (t - p.bas) / 1000;
        if (g < 0) continue;
        const x = Math.round(p.x + p.vx * g + Math.sin(g * 5 + p.faz) * p.dal), y = Math.round(p.y + p.vy * g + p.agir * g * g);
        if (p.tur === "kalp") { if (g < p.omur / 1400) kalp(k, x - 3, y - 3, p.renk); else k.r(x - 1, y - 1, 1, 1, p.renk).r(x + 1, y - 1, 1, 1, p.renk).r(x - 1, y, 3, 1, p.renk).r(x, y + 1, 1, 1, p.renk); }
        else if (p.tur === "yildiz") pirilti(k, x, y, p.renk, Math.floor(t / 90 + p.faz) % 4);
        else if (p.tur === "kayan") { for (let i = 0; i < 9; i++) k.r(x - i, y - i * .5, i ? 1 : 2, i ? 1 : 2, i < 3 ? "#fff" : "#fbe8a8"); }
        else k.r(x, y, 2, 1, p.renk).r(x + (Math.floor(g * 6) % 2), y + 1, 2, 1, p.renk);
      }
      [[-34, 14, "#e58aa8"], [44, 20, "#8d7fc4"], [52, 96, "#e58aa8"], [128, 40, "#8fb3a0"]].forEach(([x, y, r], i) => pirilti(k, cx + x, y, r, Math.floor(t / 350 + i * 1.7) % 4));
    }
    function zzz(x, y, buyuk) {
      const b = 3 + buyuk;
      k.r(x, y, b, 1, "#7d6bb0").r(x, y + b - 1, b, 1, "#7d6bb0");
      for (let i = 1; i < b - 1; i++) k.r(x + b - 1 - i, y + i, 1, 1, "#7d6bb0");
    }
    function sac(tur, adet, x, y, t, renkler, o = {}) {
      for (let i = 0; i < adet && parcalar.length < 60; i++) parcalar.push({
        tur, x: x + (Math.random() - .5) * (o.en ?? 16), y: y + (Math.random() - .5) * 6, vx: (Math.random() - .5) * (o.hiz ?? 18), vy: (o.vy ?? -20) * (.7 + Math.random() * .6),
        agir: o.agir ?? 0, dal: o.dal ?? 2, faz: Math.random() * 6, bas: t + i * (o.ara ?? 90), omur: o.omur ?? 1500, renk: renkler[i % renkler.length],
      });
    }
    // Tuvalin (x, y) pikselinde ne var?
    function bul(x, y) {
      const ic = (c, a, b) => { const i = Math.floor(x - a), j = Math.floor(y - b); return i >= 0 && j >= 0 && i < c.c.width && j < c.c.height && c.g.getImageData(i, j, 1, 1).data[3] > 0; };
      const kutu = (a, b, w, h) => x >= a && x < a + w && y >= b && y < b + h;
      if (ic(kediAl("uyku", 0, 0, 0), cx - 98, D - 38) || kutu(cx - 94, D - 32, 58, 36)) return "kedi";
      if (kutu(cx + 44, D - 24, 32, 34)) return "fincan";
      if (ic(kiz("normal"), cx - 52, D - 114)) {
        const a = x - cx + 52, b = y - D + 114;
        const in_ = (x1, y1, x2, y2) => a >= x1 && a <= x2 && b >= y1 && b <= y2;
        if (in_(69, 23, 83, 37)) return "papatya";
        if (in_(31, 46, 45, 61)) return "gozSol";
        if (in_(58, 46, 72, 61)) return "gozSag";
        if (in_(46, 63, 57, 71)) return "agiz";
        if (((a - 52) / 25) ** 2 + ((b - 58) / 17) ** 2 <= 1 || in_(45, 74, 58, 83)) return "yuz";
        return in_(27, 83, 77, 118) || b > 100 ? "kitap" : "sac";
      }
      const e = esyalar().find(([, c, a, b]) => kutu(a, b, c.c.width, c.c.height));
      if (e) return e[0];
      if (kutu(cx - 100, 19, 106, 127)) return "raf";
      if (kutu(cx + 56, 30, 66, 66)) return "pano";
      if (kutu(cx + 138, 42, 72, 62)) return "pencere";
      if (W > 560 && kutu(cx + 225, 0, 48, 74)) return "bitki";
      return null;
    }
    // Dokunuşu işler; tepkinin kaç ms süreceğini döndürür (boş yere dokunulduysa 0)
    function dokun(x, y, t) {
      let ad = bul(x, y);
      if (!ad) return 0;
      const taraf = ad === "gozSol" ? "kirpSol" : "kirpSag";
      if (ad.startsWith("goz")) ad = "goz";
      const n = sayac[ad] = (sayac[ad] ?? -1) + 1;
      let yuz = YUZLER[ad][n % YUZLER[ad].length];
      if (yuz === "kirp") yuz = taraf;
      const sure = 2400;
      tepki = { ad, yuz, bas: t, sure };
      const PEMBE = ["#f08aa8", "#f8b4c6", "#e06a90"], ALTIN = ["#f4bd55", "#e58aa8", "#8d7fc4"];
      if (ad === "kedi") {
        const egim = Math.max(-2, Math.min(2, Math.round((x - (cx - 76)) / 8)));
        sev = sev && t < sev.bit ? { ...sev, bit: t + sure, egim } : { bas: t, bit: t + sure, egim };
        sac("kalp", 4, cx - 72, D - 38, t, PEMBE, { en: 34, ara: 220 }); sonKalp = t;
      } else if (ad === "kurbaga") sac("yildiz", 3, cx - 128, D - 30, t, ["#a4bd8e", "#f4bd55"], { en: 30 });
      else if (ad === "papatya") sac("yaprak", 12, cx + 24, D - 86, t, ["#fffaf2", "#fffaf2", "#f4bd55"], { en: 14, hiz: 50, vy: -14, agir: 26, omur: 2200, ara: 30 });
      else if (ad === "yuz" || ad === "agiz") sac("kalp", 4, cx, D - 100, t, PEMBE, { en: 60 });
      else if (ad === "sac") sac("yildiz", 6, x, y, t, ALTIN, { en: 30 });
      else if (ad === "bitki" || ad === "bitkiSol") sac("yaprak", 9, x, y, t, ["#7f9f78", "#a4bd8e"], { en: 22, vy: -10, agir: 20, omur: 2000 });
      else if (ad === "pencere") { sac("kayan", 1, cx + 148, 50, t, ["#fff"], { en: 0, hiz: 0, vy: 26, dal: 0, omur: 900 }); const p = parcalar.at(-1); if (p) p.vx = 60; }
      else if (ad !== "fincan" && ad !== "goz") sac("yildiz", 5, x, y, t, ALTIN, { en: 22 });
      return sure;
    }
    // Basılı tutup okşama: kedi mırlamaya devam eder
    function oksa(x, y, t) {
      if (bul(x, y) !== "kedi") return 0;
      if (!sev || t >= sev.bit) return dokun(x, y, t);
      sev.bit = t + 1800; sev.egim = Math.max(-2, Math.min(2, Math.round((x - (cx - 76)) / 8)));
      if (tepki && tepki.ad === "kedi") tepki.sure = t - tepki.bas + 1800;
      if (t - sonKalp > 260) { sonKalp = t; sac("kalp", 1, x, Math.min(y, D - 30), t, [["#f08aa8", "#f8b4c6", "#e06a90"][Math.floor(t / 260) % 3]], { en: 10 }); }
      return 1800;
    }
    const yerler = () => ({ kedi: [cx - 74, D - 14], yuz: [cx, D - 46] });
    return { boyutla, ciz, dokun, oksa, yerler };
  }
  function pirilti(k, x, y, renk, evre) {
    const u = [1, 2, 4, 2][evre];
    k.r(x, y - u, 1, u * 2 + 1, renk).r(x - u, y, u * 2 + 1, 1, renk).r(x, y, 1, 1, "#fff");
  }

  /* ---------- BAŞLANGIÇ MANZARASI ---------- */
  function cicek(k, x, y, b) {
    k.r(x - 1, y - 4, 3, 3, b).r(x - 4, y - 2, 3, 3, b).r(x + 2, y - 2, 3, 3, b).r(x - 3, y + 2, 3, 3, b).r(x + 1, y + 2, 3, 3, b).r(x - 1, y - 1, 3, 3, "#f3a8c0").r(x, y, 1, 1, "#c94a7a");
  }
  function Manzara(tuval) {
    const k = firca(tuval);
    let arka, sehir, agaclar, W, H, yaprak = [], bulut = [], yildiz = [];
    function boyutla() {
      const vw = innerWidth, vh = innerHeight, s = vw < 700 ? 3 : 4;
      W = Math.ceil(vw / s); H = Math.ceil(vh / s);
      tuval.width = W; tuval.height = H;
      tuval.style.width = W * s + "px"; tuval.style.height = H * s + "px";
      arka = katman(W, H);
      const z = rastgele(2024);
      // gökyüzü: benekli geçişli bantlar
      const gok = ["#b9afd0", "#c7b3d2", "#d7b8d2", "#e7bccf", "#f2c2cf", "#f7cfd4"], b = Math.ceil(H * .72 / gok.length);
      gok.forEach((r, i) => {
        arka.r(0, i * b, W, b + 1, r);
        if (i) for (let x = 0; x < W; x += 2) arka.r(x, i * b - 1, 1, 1, r).r(x + 1, i * b - 3, 1, 1, x % 4 ? r : gok[i - 1]);
      });
      yildiz = Array.from({ length: 45 }, () => ({ x: z() * W, y: z() * H * .3 }));
      const adet = Math.max(4, Math.round(W / 45));
      bulut = Array.from({ length: adet }, (_, i) => {
        const b = katman(64, 20), renk = i % 2 ? "#f9dfe2" : "#f3d3e0";
        for (let j = 0; j < 5; j++) b.e(12 + j * 9, 13 - (j % 2) * 4 - (j === 2 ? 2 : 0), 10, 5, renk);
        return { k: b, x: (i + z() * .6) * (W + 80) / adet, y: H * (.12 + z() * .36), h: 2.5 + z() * 4 };
      });
      sehir = katman(W, H);
      // uzaktaki çatılar
      const ufuk = Math.round(H * .74);
      for (let x = -10; x < W; x += 34) {
        const h = 14 + z() * 26;
        sehir.r(x, ufuk - h, 30, h, "#cf82a6").r(x + 6, ufuk - h + 7, 4, 5, "#f7cfd4").r(x + 17, ufuk - h + 7, 4, 5, "#f7cfd4");
        for (let i = 0; i < 6; i++) sehir.r(x - 5 + i * 2, ufuk - h - i, 40 - i * 4, 1, "#a9557f");
      }
      const px = Math.round(W * .23);
      for (let kat = 0; kat < 4; kat++) {
        const w = 52 - kat * 9, y = ufuk - 24 - kat * 19;
        sehir.r(px - w / 2 + 6, y, w - 12, 24, "#c56f98");
        for (let i = 0; i < 6; i++) sehir.r(px - w / 2 - 3 + i * 2, y - i, w + 6 - i * 4, 1, "#8f4470");
        sehir.r(px - 3, y + 8, 6, 7, "#f7cfd4");
      }
      sehir.r(px, ufuk - 96, 1, 14, "#8f4470");
      // çit
      sehir.r(0, ufuk - 8, W, 30, "#b9648e").r(0, ufuk - 10, W, 3, "#8f4470");
      for (let x = -20; x < W; x += 7) sehir.cizgi(x, ufuk - 7, x + 20, ufuk + 14, "#dd9ab8").cizgi(x + 20, ufuk - 7, x, ufuk + 14, "#dd9ab8");
      // zemin ve dantel şeridi
      sehir.r(0, ufuk + 14, W, H, "#e5a0ba").r(0, ufuk + 14, W, 2, "#8f4470").r(0, ufuk + 17, W, 9, "#f7cfd4");
      for (let x = 0; x < W; x += 10) sehir.e(x + 5, ufuk + 26, 5, 4, "#f7cfd4").r(x + 4, ufuk + 20, 3, 3, "#c56f98");
      for (let y = ufuk + 38; y < H; y += 9) sehir.r(0, y, W, 1, "#c9759a");
      // kiraz ağaçları
      agaclar = [0, 1].map(yon => {
        const agac = katman(W + 28, H); // iki yanda 14 piksel sallanma payı
        const X = x => 14 + (yon ? W - x : x), gen = Math.min(82, W * .27);
        agac.cizgi(X(8), H, X(14), H * .35, "#6d3a58", 5).cizgi(X(14), H * .5, X(gen * .8), H * .3, "#6d3a58", 2).cizgi(X(12), H * .62, X(gen * .7), H * .56, "#6d3a58", 2);
        for (let i = 0; i < 110; i++) {
          const a = z() * 6.28, r = Math.sqrt(z()), x = gen * .32 + Math.cos(a) * r * gen * .75, y = H * .44 + Math.sin(a) * r * H * .3;
          i < 40 ? agac.e(X(x), y, 7, 5, i % 2 ? "#d9789f" : "#eda4bd") : cicek(agac, Math.round(X(x)), Math.round(y), i % 3 ? "#fff4f4" : "#fbd5df");
        }
        return agac;
      });
      // yapraklar ağaçların tepesinden kopar, bir kısmı rüzgârla dışarıdan gelir
      yaprak = Array.from({ length: Math.round(Math.min(130, 40 + W / 4)) }, (_, i) => {
        const gen = Math.min(82, W * .27), yer = i % 5;
        return {
          x: yer < 2 ? z() * gen : yer < 4 ? W - z() * gen : z() * W - W * .3,
          y: yer < 4 ? H * (.2 + z() * .45) : -6,
          h: 9 + z() * 13, yon: yer === 2 || yer === 3 ? -.5 - z() * .6 : .5 + z() * .9,
          f: z() * 60, renk: ["#fff4f4", "#fbd5df", "#f3a8c0", "#e77f9f"][Math.floor(z() * 4)],
        };
      });
    }
    // Ağacı ince şeritler hâlinde kaydırır: kök sabit, tepe en çok sallanır
    function salla(agac, t, faz) {
      for (let y = 0; y < H; y += 2) {
        const guc = Math.max(0, 1 - y / (H * .9)) ** 1.2 * 7;
        const dx = Math.round((Math.sin(t / 1300 + faz) + Math.sin(t / 540 + faz + y / 22) * .3) * guc);
        k.g.drawImage(agac.c, 0, y, W + 28, 2, dx - 14, y, W + 28, 2);
      }
    }
    function ciz(t) {
      k.koy(arka, 0, 0);
      yildiz.forEach((s, i) => { if (Math.sin(t / 600 + i * 2.1) > -.5) k.r(s.x, s.y, 1, 1, "#fff"); });
      for (const b of bulut) k.koy(b.k, (b.x + t / 1000 * b.h) % (W + 80) - 70, b.y + Math.sin(t / 1800 + b.x) * 1.5);
      k.koy(sehir, 0, 0);
      salla(agaclar[0], t, 0); salla(agaclar[1], t, 1.1);
      const s = t / 1000;
      for (const p of yaprak) {
        const yol = H - p.y + 6, dus = (p.f * p.h + s * p.h) % yol;
        const x = Math.round(p.x + dus * p.yon + Math.sin(s * 1.7 + p.f) * 5), y = Math.round(p.y + dus);
        const evre = Math.floor(s * 4 + p.f) % 4;
        if (evre === 0) k.r(x, y, 3, 1, p.renk).r(x + 1, y + 1, 2, 1, p.renk);
        else if (evre === 2) k.r(x, y + 1, 3, 1, p.renk).r(x, y, 2, 1, p.renk);
        else k.r(x + 1, y, 1, 2, p.renk).r(x + (evre === 1 ? 0 : 2), y + 1, 1, 1, p.renk);
      }
    }
    return { boyutla, ciz };
  }

  /* ---------- ŞARKI KAPAĞI ---------- */
  function kapak(tuval) {
    const k = firca(tuval), z = rastgele(5);
    k.r(0, 0, 44, 44, "#1d1760");
    for (let i = 0; i < 26; i++) k.r(z() * 44, z() * 44, 1, 1, i % 3 ? "#f3b3e0" : "#fff");
    k.e(21, 22, 16, 16, "#f6b6e4").e(27, 19, 13, 13, "#1d1760");
    const m = katman(20, 18);
    m.e(9, 11, 6, 5, "#93a4f0").r(4, 3, 3, 6, "#93a4f0").r(12, 3, 3, 6, "#93a4f0").r(7, 10, 1, 2, "#1d1760").r(11, 10, 1, 2, "#1d1760").r(8, 13, 3, 1, "#1d1760");
    k.koy(m.cevre("#dbe1ff"), 18, 13);
  }

  return { Oda, Manzara, ikon, kapak, klasor, cikartma, cerceve };
})();
