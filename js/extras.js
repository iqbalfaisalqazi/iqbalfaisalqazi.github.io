/* Renders the Certificates and Activities dropdowns from js/projects.js. You normally don't need to edit this file. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CHEV = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6"/></svg>';
  const row = (k, v, cls) => (v ? `<div><dt>${k}</dt><dd${cls ? ` class="${cls}"` : ''}>${esc(v)}</dd></div>` : '');
  const shot = (src, alt, cap) => `<figure class="shot"><button type="button" data-zoom="${esc(src)}" data-alt="${esc(alt)}" data-cap="${esc(cap)}" aria-label="Enlarge: ${esc(cap)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button></figure>`;

  function card(x, i, prefix, slot, left, right) {
    return `
      <li class="case" id="${esc(x.id)}" data-status="${prefix === 'CERT' ? 'online' : 'offline'}" data-open="false" style="--i:${i}">
        <div class="face">
          <h3 class="case-h">
            <button class="case-toggle" type="button" aria-expanded="false" aria-controls="p-${esc(x.id)}">
              <span class="tag">${prefix}-${String(i + 1).padStart(2, '0')}</span>
              <span class="case-main"><span class="case-title">${esc(x.title)}</span><span class="case-sub">${esc(x.tagline)}</span></span>
              <span class="case-meta"><span class="kind">${esc(x.type)}</span>${x.date ? `<span class="fp">${esc(x.date)}</span>` : ''}</span>
              <span class="chev">${CHEV}</span>
            </button>
          </h3>
          <div class="slot">${slot}</div>
        </div>
        <div class="case-panel" id="p-${esc(x.id)}" role="region" aria-label="${esc(x.title)} details">
          <div class="panel-clip"><div class="panel-in${right ? '' : ' one'}"><div class="col">${left}</div>${right ? `<div class="col">${right}</div>` : ''}</div></div>
        </div>
      </li>`;
  }

  const certs = $('#certList');
  certs.innerHTML = (window.CERTIFICATES || []).map((c, i) => card(c, i, 'CERT',
    `<a class="btn sm" href="${esc(c.file)}" download aria-label="Download ${esc(c.title)} as PDF">PDF ↓</a>`,
    `<div class="sec"><h4>About</h4><p>${esc(c.about)}</p></div>
     <div class="sec"><h4>Open</h4><div class="actions"><a class="btn" href="${esc(c.file)}" download>Download PDF</a><a class="btn ghost" href="${esc(c.file)}" target="_blank" rel="noopener">View</a></div></div>
     <div class="sec"><h4>Record</h4><dl class="report">${row('Issuer', c.issuer)}${row('Type', c.type)}${row('Date', c.date)}${row('SHA-256', c.sha256, 'fp-full')}</dl></div>`,
    shot(c.image, c.alt, c.title))).join('');

  const acts = $('#actList');
  acts.innerHTML = (window.ACTIVITIES || []).map((a, i) => card(a, i, 'ACT',
    '<span class="hint" aria-hidden="true">Details</span>',
    `<div class="sec"><h4>Details</h4><ul class="feats">${a.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>
     ${a.date || a.place ? `<div class="sec"><h4>Record</h4><dl class="report">${row('Date', a.date)}${row('Place', a.place)}</dl></div>` : ''}`,
    a.image ? shot(a.image, a.alt, a.title) : '')).join('');

  function setOpen(li, open) {
    li.dataset.open = String(open);
    $('.case-toggle', li).setAttribute('aria-expanded', String(open));
  }
  [certs, acts].forEach((list) => list.addEventListener('click', (e) => {
    const t = e.target.closest('.case-toggle');
    if (t) { const li = t.closest('.case'); setOpen(li, li.dataset.open !== 'true'); return; }
    const z = e.target.closest('[data-zoom]');
    if (!z) return;
    $('#lbImg').src = z.dataset.zoom;
    $('#lbImg').alt = z.dataset.alt;
    $('#lbCap').textContent = z.dataset.cap;
    const d = $('#lightbox');
    if (typeof d.showModal === 'function') d.showModal(); else window.open(z.dataset.zoom, '_blank', 'noopener');
  }));

  // yoursite.com/#cert-secleaf opens that card
  function fromHash() {
    const li = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!li || !(certs.contains(li) || acts.contains(li))) return;
    setOpen(li, true);
    setTimeout(() => li.scrollIntoView({ block: 'start' }), 60);
  }
  addEventListener('hashchange', fromHash);
  fromHash();
})();
