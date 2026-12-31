/* Renders the project cards from js/projects.js. You normally don't need to edit this file. */
(() => {
  'use strict';

  const PROJECTS = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  const SITE = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Only ever link to http(s) addresses.
  const safeUrl = (u) => (/^https?:\/\//i.test(String(u || '').trim()) ? String(u).trim() : '');

  /* ───────── SHA-256 (pure JS, works on file:// and plain http too) ─────────
     Every project gets a real fingerprint of "id|title|period", like a file hash on an evidence log. */
  function sha256(msg) {
    const primes = [];
    for (let n = 2; primes.length < 64; n++) if (primes.every((p) => n % p)) primes.push(n);
    const frac = (x) => Math.floor((x - Math.floor(x)) * 4294967296);
    const K = primes.map((p) => frac(Math.cbrt(p)));
    const h = primes.slice(0, 8).map((p) => frac(Math.sqrt(p)));
    const bytes = new TextEncoder().encode(msg);
    const len = bytes.length;
    const total = ((len + 9 + 63) >> 6) << 6;
    const buf = new Uint8Array(total);
    buf.set(bytes);
    buf[len] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(total - 8, Math.floor((len * 8) / 4294967296));
    dv.setUint32(total - 4, (len * 8) >>> 0);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    const w = new Uint32Array(64);
    for (let o = 0; o < total; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f, g, hh] = h;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (hh + S1 + ch + K[i] + w[i]) | 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      [a, b, c, d, e, f, g, hh].forEach((v, i) => { h[i] = (h[i] + v) | 0; });
    }
    return h.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const short = (hex) => `${hex.slice(0, 8)}…${hex.slice(-4)}`;

  /* ───────── icons ───────── */
  const ICON = {
    chev: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6"/></svg>',
    out: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>',
  };

  /* ───────── build one card ───────── */
  function cardHTML(p, idx) {
    const online = p.status === 'online' && safeUrl(p.url);
    const status = online ? 'online' : 'offline';
    const hash = sha256(`${p.id}|${p.title}|${p.period}`);
    const exhibit = 'EX-' + String(idx + 1).padStart(3, '0');
    const url = safeUrl(p.url);
    const repo = safeUrl(p.repo);
    const pid = 'p-' + esc(p.id);

    const launchFace = online
      ? `<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="Launch ${esc(p.title)} (opens in a new tab)">Launch ${ICON.out}</a>`
      : '<span class="hint" aria-hidden="true">Details</span>';

    const actions = online || repo
      ? `<div class="sec"><h3>Open</h3><div class="actions">
          ${online ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Launch live ${ICON.out}</a>` : ''}
          ${repo ? `<a class="btn ghost" href="${esc(repo)}" target="_blank" rel="noopener noreferrer">Source code ${ICON.out}</a>` : ''}
          ${online ? `<span class="url">${esc(url)}</span>` : ''}
        </div></div>`
      : '';

    const shots = (p.images || []).length
      ? `<div class="sec"><h3>Snapshots</h3><div class="shots">${p.images.map((im) => `
          <figure class="shot"><button type="button" data-zoom="${esc(im.src)}" data-alt="${esc(im.alt)}" data-cap="${esc(im.caption)}" aria-label="Enlarge: ${esc(im.caption)}"><img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy"></button><figcaption>${esc(im.caption)}</figcaption></figure>`).join('')}</div></div>`
      : '';

    return `
      <li class="case" id="${esc(p.id)}" data-status="${status}" data-open="false" style="--i:${idx}">
        <div class="face">
          <h2 class="case-h">
            <button class="case-toggle" type="button" aria-expanded="false" aria-controls="${pid}">
              <span class="tag">${exhibit}</span>
              <span class="case-main"><span class="case-title">${esc(p.title)}</span><span class="case-sub">${esc(p.tagline)}</span></span>
              <span class="case-meta">
                <span class="status ${status}"><i></i>${online ? 'Online' : 'Offline'}</span>
                <span class="fp" title="SHA-256 of ${esc(p.id)}|${esc(p.title)}|${esc(p.period)}">SHA-256 ${short(hash)}</span>
              </span>
              <span class="chev">${ICON.chev}</span>
            </button>
          </h2>
          <div class="slot">${launchFace}</div>
        </div>
        <div class="case-panel" id="${pid}" role="region" aria-label="${esc(p.title)} details">
          <div class="panel-clip"><div class="panel-in">
            <div class="col">
              <div class="sec"><h3>Summary</h3><p>${esc(p.summary)}</p></div>
              ${actions}
              <div class="sec"><h3>Key points</h3><ul class="feats">${(p.features || []).map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>
            </div>
            <div class="col">
              ${shots}
              <div class="sec"><h3>Report</h3><dl class="report">
                <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
                <div><dt>Type</dt><dd>${esc(p.kind)}</dd></div>
                <div><dt>For</dt><dd>${esc(p.org)}</dd></div>
                <div><dt>Period</dt><dd>${esc(p.period)}</dd></div>
                <div><dt>Status</dt><dd>${online ? 'Online. Open it with the Launch button.' : 'Completed. No public link.'}</dd></div>
                <div><dt>Tools</dt><dd><div class="chips">${(p.stack || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div></dd></div>
                <div><dt>SHA-256</dt><dd class="fp-full">${hash}</dd></div>
              </dl></div>
            </div>
          </div></div>
        </div>
      </li>`;
  }

  /* ───────── render ───────── */
  const list = $('#cases');
  list.innerHTML = PROJECTS.map(cardHTML).join('');
  const cases = $$('.case', list);

  // header + stats
  $('#brandName').textContent = SITE.name || 'archive';
  document.title = `${SITE.name || ''} · Project Archive`.trim();
  [['#ghLink', SITE.github], ['#liLink', SITE.linkedin]].forEach(([sel, u]) => { const a = $(sel); a.href = safeUrl(u) || '#'; a.hidden = !safeUrl(u); });
  const indexHash = sha256(PROJECTS.map((p) => `${p.id}|${p.title}|${p.period}`).join('\n')).slice(0, 12);
  $('#idxHash').textContent = indexHash;
  window.__indexHash = indexHash; // reused by the intro so the "verified" hash is the real one
  const onlineN = cases.filter((c) => c.dataset.status === 'online').length;
  const pad = (n) => String(n).padStart(2, '0');
  $('#stats').innerHTML = `
    <div class="stat"><b>${pad(PROJECTS.length)}</b><span>Exhibits</span></div>
    <div class="stat on"><b>${pad(onlineN)}</b><span>Online</span></div>
    <div class="stat off"><b>${pad(PROJECTS.length - onlineN)}</b><span>Offline</span></div>`;

  /* ───────── open / close ───────── */
  function setOpen(li, open) {
    li.dataset.open = open ? 'true' : 'false';
    $('.case-toggle', li).setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function syncToggleAll() {
    const visible = cases.filter((c) => !c.hidden);
    const allOpen = visible.length > 0 && visible.every((c) => c.dataset.open === 'true');
    const btn = $('#toggleAll');
    btn.textContent = allOpen ? 'Collapse all' : 'Expand all';
    btn.hidden = visible.length === 0;
  }
  list.addEventListener('click', (e) => {
    const t = e.target.closest('.case-toggle');
    if (t) {
      const li = t.closest('.case');
      const open = li.dataset.open !== 'true';
      setOpen(li, open);
      try { history.replaceState(null, '', open ? '#' + li.id : location.pathname + location.search); } catch (_) {}
      syncToggleAll();
      return;
    }
    const z = e.target.closest('[data-zoom]');
    if (z) {
      $('#lbImg').src = z.dataset.zoom;
      $('#lbImg').alt = z.dataset.alt;
      $('#lbCap').textContent = z.dataset.cap;
      const d = $('#lightbox');
      if (typeof d.showModal === 'function') d.showModal(); else window.open(z.dataset.zoom, '_blank', 'noopener');
      return;
    }
  });
  $('#toggleAll').addEventListener('click', () => {
    const visible = cases.filter((c) => !c.hidden);
    const open = !visible.every((c) => c.dataset.open === 'true');
    visible.forEach((c) => setOpen(c, open));
    syncToggleAll();
  });

  // click on the dark backdrop closes the image preview
  const lb = $('#lightbox');
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });

  /* ───────── filters ───────── */
  function applyFilter(f) {
    cases.forEach((c) => { c.hidden = !(f === 'all' || c.dataset.status === f); });
    $$('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
    const n = cases.filter((c) => !c.hidden).length;
    $('#count').textContent = `Showing ${n} of ${cases.length}`;
    syncToggleAll();
  }
  $$('.chip').forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
  applyFilter('all');

  /* ───────── deep link: yoursite.com/#dialin opens that card ───────── */
  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const li = id && cases.find((c) => c.id === id);
    if (!li) return;
    if (li.hidden) applyFilter('all');
    setOpen(li, true);
    syncToggleAll();
    setTimeout(() => li.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
