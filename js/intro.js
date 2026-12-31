/* Intro animation: a secure-channel trace that plays once per visit.
   - Click, tap or any key skips it.
   - Not shown to people who ask for reduced motion (see the gate script in index.html).
   - The real page is already loaded underneath, so the intro never delays the site.
   Tweak SPEED to make it faster (bigger) or slower (smaller). 1.3 ≈ 3.4 seconds. */
(() => {
  'use strict';
  const root = document.documentElement;
  const el = document.getElementById('intro');
  if (!el) return;

  // "Replay intro" link in the footer
  const replay = document.getElementById('replay');
  if (replay) replay.addEventListener('click', () => { try { sessionStorage.removeItem('qi-intro-seen'); } catch (_) {} location.hash = ''; location.reload(); });

  if (!root.classList.contains('intro-on')) return; // gate said no

  const SPEED = 1.3;
  const END = 4400;                // timeline length in ms (before SPEED)
  const CAPTURE = location.hash === '#capture';
  const HEX = '0123456789abcdef';
  const $ = (id) => document.getElementById(id);
  const cv = $('bg'), cx = cv.getContext('2d');
  const sp = $('spark'), sx = sp.getContext('2d');
  const stage = $('istage');
  const SITE = window.SITE || {};
  const N = (window.PROJECTS || []).length;
  const pad = (n) => String(n).padStart(2, '0');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // personalise the text
  if (SITE.name) $('iEyebrow').textContent = 'Case file · ' + SITE.name;
  $('iCount').textContent = pad(N);
  $('v-ex').textContent = '0 / ' + N;
  const indexHash = window.__indexHash || 'b1249847c405';
  $('iHash').textContent = indexHash;

  const rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hash = (a, b, c) => { let x = (Math.imul(a + 1, 374761393) + Math.imul(b + 7, 668265263) + Math.imul((c | 0) + 3, 2246822519)) >>> 0; x = Math.imul(x ^ x >>> 13, 1274126177) >>> 0; return (x ^ x >>> 16) >>> 0; };

  /* ───────── layout: pick wide or tall, size the canvas, scale the stage ───────── */
  let mode = '', vw = 0, vh = 0, dpr = 1, SW = 1920, SH = 1080, BW = 1920, BH = 1080, s = 1, c = 1;
  let nodes = [], edges = [], cols = [], tags = [];

  function build() {
    const R = rng(7), wide = mode === 'wide';
    const nCount = wide ? 46 : 20, maxD = wide ? 400 : 190, colCount = wide ? 70 : 22, colGap = BW / colCount;
    nodes = Array.from({ length: nCount }, () => ({ x: 30 + R() * (BW - 60), y: 30 + R() * (BH - 60), ph: R(), r: 2 + R() * 2.2 }));
    edges = []; const seen = new Set();
    nodes.forEach((a, i) => {
      nodes.map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) })).filter((o) => o.j !== i).sort((p, q) => p.d - q.d).slice(0, 3).forEach((o) => {
        const k = i < o.j ? i + '-' + o.j : o.j + '-' + i;
        if (seen.has(k) || o.d > maxD) return; seen.add(k);
        edges.push({ a: i, b: o.j, sp: .22 + R() * .5, ph: R(), g: R() < .3, n: R() < .4 ? 2 : 1, flip: R() < .5 });
      });
    });
    cols = Array.from({ length: colCount }, (_, k) => ({ x: 8 + k * colGap, sp: 45 + R() * 140, off: R() * 3000, len: 8 + Math.floor(R() * 15) }));
    tags = nodes.map((n, i) => (i % 5 === 0 ? '10.' + (hash(i, 1, 0) % 12) + '.' + (hash(i, 2, 0) % 250) + '.' + (hash(i, 3, 0) % 250) : null));
  }

  function layout() {
    vw = window.innerWidth; vh = window.innerHeight;
    const m = vw / vh >= 1.2 && vw >= 760 ? 'wide' : 'tall';
    if (m !== mode) {
      mode = m;
      el.classList.toggle('tall', m === 'tall'); el.classList.toggle('wide', m === 'wide');
      SW = m === 'wide' ? 1920 : 430; SH = m === 'wide' ? 1080 : 932;
      BW = m === 'wide' ? 1920 : 540; BH = m === 'wide' ? 1080 : 960;
      build();
    }
    s = Math.min(vw / SW, vh / SH, 1.25);
    c = Math.max(vw / BW, vh / BH);
    stage.style.setProperty('--s', s.toFixed(4));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    while (vw * vh * dpr * dpr > 3.2e6 && dpr > 1) dpr = Math.max(1, dpr - .25);
    cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
  }

  /* ───────── background: grid, radar, hex rain, mesh and packets, hex dumps, HUD ───────── */
  function drawBG(t) {
    const S = t / 1000, wide = mode === 'wide';
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, vw, vh);

    // layer A: fills the whole screen (cover)
    cx.save(); cx.translate((vw - BW * c) / 2, (vh - BH * c) / 2); cx.scale(c, c);
    cx.font = '14px "Plex Mono", monospace';

    cx.strokeStyle = 'rgba(120,150,190,0.045)'; cx.lineWidth = 1; cx.beginPath();
    const gx = (S * 9) % 192, gy = (S * 5) % 192;
    for (let x = -gx; x < BW; x += 192) { cx.moveTo(x + .5, 0); cx.lineTo(x + .5, BH); }
    for (let y = -gy; y < BH; y += 192) { cx.moveTo(0, y + .5); cx.lineTo(BW, y + .5); }
    cx.stroke();

    // radar
    const k = wide ? 1 : .5, RX = BW / 2, RY = BH * (wide ? .48 : .46), ang = S * 1.1, rMax = 640 * k;
    cx.strokeStyle = 'rgba(242,184,75,0.07)';
    [200, 340, 480, 640].forEach((r) => { cx.beginPath(); cx.arc(RX, RY, r * k, 0, 6.2832); cx.stroke(); });
    cx.strokeStyle = 'rgba(242,184,75,0.10)'; cx.beginPath();
    for (let i = 0; i < 72; i++) { const a = i * Math.PI / 36, r1 = rMax, r2 = rMax - (i % 6 === 0 ? 22 : 10) * k; cx.moveTo(RX + Math.cos(a) * r1, RY + Math.sin(a) * r1); cx.lineTo(RX + Math.cos(a) * r2, RY + Math.sin(a) * r2); }
    cx.stroke();
    cx.beginPath(); cx.moveTo(RX - rMax - 20, RY); cx.lineTo(RX + rMax + 20, RY); cx.moveTo(RX, RY - rMax); cx.lineTo(RX, RY + rMax); cx.strokeStyle = 'rgba(242,184,75,0.045)'; cx.stroke();
    if (cx.createConicGradient) {
      const cg = cx.createConicGradient(ang, RX, RY);
      cg.addColorStop(0, 'rgba(242,184,75,0)'); cg.addColorStop(.72, 'rgba(242,184,75,0)'); cg.addColorStop(.995, 'rgba(242,184,75,0.11)'); cg.addColorStop(1, 'rgba(242,184,75,0)');
      cx.fillStyle = cg; cx.beginPath(); cx.arc(RX, RY, rMax, 0, 6.2832); cx.fill();
    }
    cx.strokeStyle = 'rgba(242,184,75,0.30)'; cx.beginPath(); cx.moveTo(RX, RY); cx.lineTo(RX + Math.cos(ang) * rMax, RY + Math.sin(ang) * rMax); cx.stroke();

    // hex rain
    for (let i = 0; i < cols.length; i++) {
      const col = cols[i], span = BH + col.len * 18 + 240, head = ((S * col.sp + col.off) % span) - col.len * 18;
      for (let j = 0; j < col.len; j++) {
        const y = head - j * 18; if (y < -20 || y > BH + 20) continue;
        cx.fillStyle = j === 0 ? 'rgba(190,245,220,0.34)' : 'rgba(79,212,160,' + (0.17 * (1 - j / col.len)).toFixed(3) + ')';
        cx.fillText(HEX[hash(i, j, Math.floor(S * 11 + j * 3)) & 15], col.x, y);
      }
    }

    // mesh
    cx.lineWidth = 1; cx.strokeStyle = 'rgba(100,130,170,0.13)'; cx.beginPath();
    edges.forEach((e) => { const a = nodes[e.a], b = nodes[e.b]; cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); });
    cx.stroke();
    edges.forEach((e) => {
      const a = nodes[e.a], b = nodes[e.b];
      for (let q = 0; q < e.n; q++) for (let tr = 0; tr < 5; tr++) {
        let u = ((S * e.sp + e.ph + q / e.n - tr * 0.012) % 1 + 1) % 1; if (e.flip) u = 1 - u;
        cx.fillStyle = (e.g ? 'rgba(79,212,160,' : 'rgba(242,184,75,') + ((1 - tr / 5) * .85).toFixed(3) + ')';
        cx.beginPath(); cx.arc(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, tr === 0 ? 2.6 : 1.8, 0, 6.2832); cx.fill();
      }
    });
    nodes.forEach((n, i) => {
      cx.fillStyle = 'rgba(160,185,215,0.55)'; cx.beginPath(); cx.arc(n.x, n.y, n.r, 0, 6.2832); cx.fill();
      if (i % 4 === 0) {
        const ph = (S / 2.2 + n.ph) % 1; cx.strokeStyle = (i % 8 === 0 ? 'rgba(79,212,160,' : 'rgba(242,184,75,') + ((1 - ph) * .38).toFixed(3) + ')';
        cx.beginPath(); cx.arc(n.x, n.y, n.r + ph * 30, 0, 6.2832); cx.stroke();
      }
      if (tags[i]) { cx.font = '11px "Plex Mono", monospace'; cx.fillStyle = 'rgba(139,154,173,0.34)'; cx.fillText(tags[i], n.x + 10, n.y - 8); }
    });

    // scan band
    const sy = ((S / 2.4) % 1) * (BH + 240) - 120, sg = cx.createLinearGradient(0, sy - 100, 0, sy + 100);
    sg.addColorStop(0, 'rgba(242,184,75,0)'); sg.addColorStop(.5, 'rgba(242,184,75,0.055)'); sg.addColorStop(1, 'rgba(242,184,75,0)');
    cx.fillStyle = sg; cx.fillRect(0, sy - 100, BW, 200);
    cx.restore();

    // layer B: lines up with the design stage (hex dumps, HUD)
    cx.save(); cx.translate((vw - SW * s) / 2, (vh - SH * s) / 2); cx.scale(s, s);
    if (wide) {
      cx.font = '12.5px "Plex Mono", monospace';
      [16, 1744].forEach((x0, side) => {
        const p = S * 52, rowH = 20, base = Math.floor(p / rowH);
        for (let i = 0; i < 56; i++) {
          const y = i * rowH - (p % rowH) + 30, r = base + i + side * 999;
          const fade = Math.min(1, y / 140, (SH - y) / 140); if (fade <= 0) continue;
          let line = ''; for (let b = 0; b < 8; b++) line += (hash(r, b, side) & 255).toString(16).padStart(2, '0') + ' ';
          cx.fillStyle = hash(r, 99, 0) % 21 === 0 ? 'rgba(242,184,75,' + (0.42 * fade).toFixed(3) + ')' : 'rgba(139,154,173,' + (0.26 * fade).toFixed(3) + ')';
          cx.fillText(line, x0, y);
        }
      });
    }
    const ix = wide ? 40 : 14, iy = wide ? 44 : 24, len = wide ? 34 : 18;
    cx.strokeStyle = 'rgba(242,184,75,0.55)'; cx.lineWidth = 2;
    [[ix, iy, 1, 1], [SW - ix, iy, -1, 1], [ix, SH - ix, 1, -1], [SW - ix, SH - ix, -1, -1]].forEach(([x, y, dx, dy]) => { cx.beginPath(); cx.moveTo(x, y + dy * len); cx.lineTo(x, y); cx.lineTo(x + dx * len, y); cx.stroke(); });
    if (wide) { // corner readouts (skipped on phones: no room)
      cx.font = '13px "Plex Mono", monospace'; cx.fillStyle = 'rgba(139,154,173,0.6)';
      const ty = 72, by = SH - 60, tx = ix + 22;
      cx.fillText('SYS // ARCHIVE.NODE-07', tx, ty);
      const tt = 'T+ ' + S.toFixed(3) + ' s'; cx.fillText(tt, SW - tx - cx.measureText(tt).width, ty);
      cx.fillText('ENC AES-256-GCM · SEQ ' + String(Math.floor(S * 340)).padStart(5, '0'), tx, by);
      const nn = 'NODES ' + nodes.length + ' · LINKS ' + edges.length; cx.fillText(nn, SW - tx - cx.measureText(nn).width, by);
    }
    cx.restore();

    // vignette
    const rad = Math.hypot(vw, vh) / 2, vg = cx.createRadialGradient(vw / 2, vh / 2, rad * .32, vw / 2, vh / 2, rad);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)');
    cx.fillStyle = vg; cx.fillRect(0, 0, vw, vh);
  }

  function drawSpark(t) {
    const prog = clamp((t - 300) / 2900); sx.clearRect(0, 0, 568, 124);
    for (let i = 0; i < 24; i++) {
      const v = .22 + .78 * Math.abs(Math.sin(i * .83 + t / 210)) * (.35 + .65 * prog), h = Math.max(4, v * 112);
      sx.fillStyle = i > 19 ? 'rgba(79,212,160,0.9)' : 'rgba(242,184,75,0.75)'; sx.fillRect(i * 23.7, 124 - h, 15, h);
    }
  }

  const fmt = (n) => n.toLocaleString('en-US');
  function update(t) {
    const p = clamp((t - 300) / 2900), e = 1 - Math.pow(1 - p, 2.2);
    $('pct').textContent = Math.round(p * 100) + '%';
    $('v-pk').textContent = fmt(Math.floor(e * 12480));
    $('v-tp').textContent = (t < 400 ? 0 : Math.round(210 + 120 * Math.sin(t / 170) + 60 * Math.sin(t / 61))) + ' Mb/s';
    $('v-lt').textContent = (t < 400 ? 0 : Math.round(17 + 5 * Math.sin(t / 95))) + ' ms';
    $('v-hp').textContent = (t < 800 ? 0 : t < 1500 ? 1 : t < 2150 ? 2 : 3) + ' / 3';
    $('v-ci').textContent = t > 1200 ? 'AES-256-GCM' : '—';
    $('v-ky').textContent = t > 1200 ? 'x25519' : '—';
    const done = t > 2750; $('v-in').textContent = done ? 'verified' : 'pending'; $('v-in').className = done ? 'g' : 'a';
    $('v-ex').textContent = (t < 2150 ? 0 : N) + ' / ' + N;
    const st = t > 3200 ? ['granted', 'g'] : ['negotiating', 'a']; $('v-st').textContent = st[0]; $('v-st').className = st[1];
  }
  const frame = (t) => { drawBG(t); drawSpark(t); update(t); };

  /* ───────── run / skip / finish ───────── */
  let raf = 0, finished = false, revealed = false;
  function finish() {
    if (finished) return; finished = true;
    cancelAnimationFrame(raf);
    root.classList.remove('intro-on');
    removeEventListener('resize', layout); removeEventListener('keydown', skip); el.removeEventListener('click', skip);
    window.scrollTo(0, 0);
  }
  function reveal() { if (!revealed) { revealed = true; root.classList.add('intro-reveal'); setTimeout(() => root.classList.remove('intro-reveal'), 1000); } }
  function skip() {
    if (finished) return;
    cancelAnimationFrame(raf); reveal();
    el.classList.add('skip');
    setTimeout(finish, 280);
  }

  layout();
  addEventListener('resize', layout);

  if (CAPTURE) { // test hook: #capture lets a script step the animation to exact times
    window.setT = (t) => { el.getAnimations({ subtree: true }).forEach((a) => { a.pause(); a.currentTime = t; }); frame(t); };
    window.introReady = false;
    Promise.all([document.fonts.load('14px "Plex Mono"'), document.fonts.load('600 14px "Plex Mono"')]).then(() => { window.introReady = true; });
    return;
  }

  try { sessionStorage.setItem('qi-intro-seen', '1'); } catch (_) {}
  addEventListener('keydown', skip);
  el.addEventListener('click', skip);

  const fontsReady = Promise.race([
    Promise.all([document.fonts.load('14px "Plex Mono"'), document.fonts.load('600 14px "Plex Mono"')]),
    new Promise((r) => setTimeout(r, 1200)),
  ]);
  fontsReady.then(() => {
    if (finished) return;
    const start = performance.now();
    frame(0);
    el.classList.add('run');
    el.getAnimations({ subtree: true }).forEach((a) => { a.playbackRate = SPEED; });
    const loop = (now) => {
      const t = (now - start) * SPEED;
      frame(t);
      if (t >= 3800) reveal();
      if (t >= END) { finish(); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  });
})();
