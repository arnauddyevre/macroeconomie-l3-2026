(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const attr = s => esc(String(s == null ? '' : s).replace(/<[^>]+>/g, ''));
  const NB = ' ';
  const st = n => (n != null ? ` data-step="${n}"` : '');
  let uid = 0;
  const C = window.C = {
    NB,

    n(v, d = 0) { return Math.abs(v).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/ |\s/g, NB).replace(/^/, v < 0 ? '−' : ''); },
    pct(v, d = 1, sign = false) { return (sign && v > 0 ? '+' : '') + C.n(v, d) + NB + '%'; },
    link(url, text) { return `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`; },

    s(step, html, tag = 'div', cls = '') { return `<${tag} class="${cls}" data-step="${step}">${html}</${tag}>`; },

    def(term, text, o = {}) {
      return `<div class="def ${o.cls || ''}" data-term="${attr(o.key || term)}"${st(o.step)}><div class="def-label">${o.label || 'Définition'}</div><div class="def-term">${term}</div><p class="def-text">${text}</p>${o.note ? `<p class="def-note">${o.note}</p>` : ''}</div>`;
    },

    rep(value, label, o = {}) {
      return `<span class="rep" data-rep="${attr(label)}" data-rep-value="${attr(o.value || value)}"${o.sub ? ` data-rep-sub="${attr(o.sub)}"` : ''} title="Repère : ${attr(label)}">${value}</span>`;
    },

    repCard(value, label, o = {}) {
      return `<div class="rep-card ${o.size || ''}" data-rep="${attr(label)}" data-rep-value="${attr(o.value || value)}"${o.sub ? ` data-rep-sub="${attr(o.sub)}"` : ''}${st(o.step)}><div class="rep-tag">Repère</div><div class="rep-value">${value}</div><div class="rep-label">${label}</div>${o.sub ? `<div class="rep-sub">${o.sub}</div>` : ''}</div>`;
    },
    callout(html, o = {}) { return `<div class="callout"${st(o.step)}>${o.label !== false ? `<span class="lbl">${o.label || 'À retenir'}</span>` : ''}${html}</div>`; },
    warn(html, o = {}) { return `<div class="warn"${st(o.step)}><span class="lbl">${o.label || 'Piège'}</span>${html}</div>`; },
    quote(text, src, o = {}) { return `<div${st(o.step)}><blockquote class="quote">${text}</blockquote><div class="quote-src">${src}</div></div>`; },
    frac(a, b) { return `<span class="frac"><span>${a}</span><span>${b}</span></span>`; },
    formula(html, o = {}) { return `<div class="formula ${o.cls || ''}"${st(o.step)}>${html}</div>`; },

    fiche(o = {}) {
      const p = (k, html) => (o.steps && o.steps[k] != null ? ` data-step="${o.steps[k]}"` : '');
      return `<div class="fiche ${o.cls || ''}"${st(o.step)}><div class="fiche-head"><span class="fiche-lbl">${o.label || 'À savoir utiliser'}</span>${o.name ? `<span class="fiche-name">${o.name}</span>` : ''}</div>`
        + `<div class="fiche-f">${o.formula}</div>`
        + (o.vars && o.vars.length ? `<div class="fiche-vars${o.varsInline ? ' inline' : ''}"${p('vars')}>${o.vars.map(([sym, mean]) => (o.varsInline
          ? `<span class="vp"><span class="sym">${sym}</span><span class="mean">${mean}</span></span>` : `<span class="sym">${sym}</span><span class="mean">${mean}</span>`)).join('')}</div>` : '')
        + (o.example ? `<div class="fiche-ex"${p('example')}><span class="lbl">Exemple</span>${o.example}</div>` : '')
        + (o.trap ? `<div class="fiche-trap"${p('trap')}><span class="lbl">Piège</span>${o.trap}</div>` : '')
        + `</div>`;
    },
    kpi(label, value, o = {}) { return `<div class="kpi ${o.color || ''}"${st(o.step)}><div class="k-label">${label}</div><div class="k-value"${o.id ? ` id="${o.id}"` : ''}>${value}</div>${o.sub ? `<div class="k-sub">${o.sub}</div>` : ''}</div>`; },

    photo(slug, o = {}) {
      const c = (window.CREDITS || {})[slug] || {};
      const src = (window.IMAGES || {})[slug] || '';
      return `<figure class="photo ${o.cls || ''}" tabindex="0" aria-expanded="false" title="Cliquer pour afficher la légende et le crédit" style="${o.h ? `height:${o.h}px;` : ''}${o.w ? `width:${o.w}px;` : ''}"${st(o.step)}><img src="${src}" alt="${attr(o.alt || c.caption_fr || '')}" style="object-position:${o.pos || 'center'}"><span class="illu-tag">Illustration <span class="i" aria-hidden="true">i</span></span><figcaption>${o.caption !== false ? `<b>${esc(o.caption || c.caption_fr || '')}</b><br>` : ''}${esc(c.credit_fr || '')}</figcaption></figure>`;
    },

    reveal(label, html, o = {}) {
      const id = 'rv' + (++uid);
      return `<div${st(o.step)}><button class="reveal-btn" aria-expanded="false" aria-controls="${id}">${label}</button><div class="reveal-body" id="${id}" hidden>${html}</div></div>`;
    },

    slider(id, label, min, max, step, value, o = {}) {
      return `<div class="ctrl ${o.color || ''}"><div class="ctrl-top"><label for="${id}">${label}</label><output id="${id}-out" for="${id}"></output></div><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">${o.scale ? `<div class="scale"><span>${o.scale[0]}</span><span>${o.scale[1]}</span></div>` : ''}</div>`;
    },
    result(label, id, o = {}) { return `<div class="result"${st(o.step)}><div class="r-label">${label}</div><div class="r-value" id="${id}">–</div>${o.text !== false ? `<div class="r-text" id="${id}-txt">${o.text || ''}</div>` : ''}</div>`; },
    hyp(html) { return `<div class="hyp"><b>Hypothèses.</b> ${html}</div>`; },
    chart(id, h, o = {}) { return `<div class="chart" id="${id}" style="height:${h}px;${o.w ? `width:${o.w}px;` : ''}"${st(o.step)} aria-label="${attr(o.label || '')}"></div>`; },
    timer(seconds) {
      return `<div class="timer" data-timer="${seconds}"><div class="timer-display"></div><div class="btn-row"><button class="btn primary" data-t="start">Démarrer</button><button class="btn" data-t="pause">Pause</button><button class="btn" data-t="reset">Remettre à zéro</button></div></div>`;
    },


    check(items, o = {}) { return `<ul class="check"${st(o.step)}>${items.map(i => `<li><span>${i}</span></li>`).join('')}</ul>`; },
    table(head, rows, o = {}) {
      return `<table class="t ${o.cls || ''}"${st(o.step)}><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr class="${r.cls || ''}">${(r.cells || r).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    },

    k(kind, html) { return `<span class="k-${kind}">${html}</span>`; },
    ext(label, title, html, after) { return { label, title, html, after }; }
  };
})();
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const PAL = { blue: '#001F5F', red: '#B45309', teal: '#2E7D5B', amber: '#B45309', violet: '#7B5AA6', slate: '#8A9BA8', grey: '#CFC7BA', ink: '#000000', nom: '#5F707D',
    olive: '#5C6B1A', prune: '#6B3FA0' };
  const col = c => PAL[c] || c || PAL.blue;
  function darken(c, f = 0.66) {
    c = col(c).replace('#', '');
    const n = parseInt(c.length === 3 ? c.split('').map(x => x + x).join('') : c, 16);
    const r = Math.round(((n >> 16) & 255) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
    return `rgb(${r},${g},${b})`;
  }
  const NB = ' ';
  function fmt(v, d = 0) {
    if (v == null || !isFinite(v)) return '–';
    const s = Math.abs(v).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/ |\s/g, NB);
    return (v < 0 && Math.abs(v) >= Math.pow(10, -d) / 2 ? '−' : '') + s;
  }
  const pct = (v, d = 1, sign = false) => (sign && v > 0 ? '+' : '') + fmt(v, d) + NB + '%';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const textW = (s, size = 19) => String(s).length * size * 0.56;

  function niceTicks(lo, hi, n = 5) {
    const span = hi - lo || Math.abs(hi) || 1;
    const raw = span / n, mag = Math.pow(10, Math.floor(Math.log10(raw))), base = raw / mag;
    const step = (base <= 1 ? 1 : base <= 2 ? 2 : base <= 2.5 ? 2.5 : base <= 5 ? 5 : 10) * mag;
    const a = Math.floor(lo / step + 1e-9) * step, b = Math.ceil(hi / step - 1e-9) * step;
    const t = []; for (let v = a; v <= b + step / 2; v += step) t.push(+v.toFixed(10));
    return t;
  }
  function logTicks(lo, hi) {
    const t = []; const a = Math.floor(Math.log10(lo)), b = Math.ceil(Math.log10(hi));
    for (let e = a; e <= b; e++) [1, 2, 5].forEach(m => { const v = m * Math.pow(10, e); if (v >= lo * 0.999 && v <= hi * 1.001) t.push(v); });
    return t;
  }
  function el(tag, attrs = {}, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function txt(parent, x, y, s, cls, attrs = {}) { const t = el('text', Object.assign({ x, y, class: cls }, attrs), parent); t.textContent = s; return t; }


  function frame(container, o) {
    container.classList.add('chart');
    container.innerHTML = '';
    const Wd = o.width || container.clientWidth || 900, Ht = o.height || container.clientHeight || 480;
    const svg = el('svg', { width: Wd, height: Ht, viewBox: `0 0 ${Wd} ${Ht}`, role: 'img', 'aria-label': o.aria || o.yTitle || 'Graphique' }, container);
    const defs = el('defs', {}, svg);
    const mk = el('marker', { id: 'arr' + (frame.n = (frame.n || 0) + 1), viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6.5, markerHeight: 6.5, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#111' }, mk);
    return { svg, Wd, Ht, arrow: `url(#arr${frame.n})` };
  }
  function scales(o, Wd, Ht, m) {
    const x = o.x || {}, y = o.y || {};
    const X = x.log ? v => m.l + (Math.log(v) - Math.log(x.min)) / (Math.log(x.max) - Math.log(x.min)) * (Wd - m.l - m.r)
      : v => m.l + (v - x.min) / (x.max - x.min) * (Wd - m.l - m.r);
    const Y = y.log ? v => Ht - m.b - (Math.log(v) - Math.log(y.min)) / (Math.log(y.max) - Math.log(y.min)) * (Ht - m.t - m.b)
      : v => Ht - m.b - (v - y.min) / (y.max - y.min) * (Ht - m.t - m.b);
    return { X, Y };
  }
  function axes(g, o, S, m, Wd, Ht, arrow, opts = {}) {
    const x = o.x, y = o.y;
    const y0 = !y.log && y.min < 0 && y.max > 0 ? S.Y(0) : S.Y(y.min);
    const xa = el('line', { x1: m.l, y1: y0, x2: Wd - m.r + 22, y2: y0, class: 'ch-axis', 'marker-end': arrow }, g);
    const ya = el('line', { x1: m.l, y1: Ht - m.b, x2: m.l, y2: m.t - 22, class: 'ch-axis', 'marker-end': arrow }, g);
    const yt = y.ticks || (y.log ? logTicks(y.min, y.max) : niceTicks(y.min, y.max));
    yt.forEach(v => { const yy = S.Y(v); if (yy < m.t - 2 || yy > Ht - m.b + 2) return; el('line', { x1: m.l - 7, x2: m.l, y1: yy, y2: yy, class: 'ch-tickmark' }, g); txt(g, m.l - 13, yy + 6.5, (y.format || (v => fmt(v, y.digits || 0)))(v), 'ch-tick ch-num', { 'text-anchor': 'end' }); });
    if (!opts.noXTicks) {
      const xt = x.ticks || (x.log ? logTicks(x.min, x.max) : niceTicks(x.min, x.max, x.n || 6));
      xt.forEach(v => { const xx = S.X(v); if (xx < m.l - 2 || xx > Wd - m.r + 2) return; el('line', { x1: xx, x2: xx, y1: y0, y2: y0 + 7, class: 'ch-tickmark' }, g); txt(g, xx, Math.max(y0, S.Y(y.min)) + 30, (x.format || (v => String(v)))(v), 'ch-tick', { 'text-anchor': 'middle' }); });
    }
    if (o.yTitle) txt(g, m.l - (opts.yTitleIndent || 10), m.t - 34, o.yTitle, 'ch-ytitle', { 'text-anchor': 'start' });
    if (o.xTitle) txt(g, Wd - m.r, Ht - 6, o.xTitle, 'ch-xtitle', { 'text-anchor': 'end' });
    return y0;
  }
  function legend(container, series) {
    if (series.length < 2) return;
    const d = document.createElement('div'); d.className = 'ch-legend';
    d.innerHTML = series.filter(s => s.name && s.legend !== false).map(s => `<span style="color:${col(s.color)}"><i class="${s.dash ? 'dash' : ''}" style="background:${col(s.color)}"></i><span style="color:#000000">${esc(s.name)}</span></span>`).join('');
    container.appendChild(d);
  }
  function animateLine(path, dur = 1.6, delay = 0) {
    try {
      const len = path.getTotalLength();
      path.style.setProperty('--len', len); path.style.setProperty('--dur', dur + 's'); path.style.animationDelay = delay + 's';
      path.classList.add('ch-anim');
    } catch (e) { }
  }


  function spread(items, gap, lo, hi) {
    items.sort((a, b) => a.y0 - b.y0);
    items.forEach(it => { it.y = Math.max(lo, Math.min(hi, it.y0)); });
    for (let iter = 0; iter < 80; iter++) {
      let moved = false;
      for (let i = 1; i < items.length; i++) {
        const d = items[i].y - items[i - 1].y;
        if (d < gap - 0.01) { const push = (gap - d) / 2; items[i - 1].y -= push; items[i].y += push; moved = true; }
      }
      items.forEach(it => { it.y = Math.max(lo, Math.min(hi, it.y)); });
      if (!moved) break;
    }
  }

  function leader(g, x1, y1, x2, y2, stop, color) {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    if (L < stop + 9) return;
    const ux = dx / L, uy = dy / L, tx = x2 - ux * stop, ty = y2 - uy * stop, bx = tx - ux * 7, by = ty - uy * 7;
    el('line', { x1, y1, x2: bx, y2: by, stroke: color, 'stroke-width': 1.6 }, g);
    el('path', { d: `M${tx.toFixed(1)},${ty.toFixed(1)}L${(bx - uy * 3.8).toFixed(1)},${(by + ux * 3.8).toFixed(1)}L${(bx + uy * 3.8).toFixed(1)},${(by - ux * 3.8).toFixed(1)}Z`, fill: color }, g);
  }

  const tbox = (x, y, w, anchor) => { const x0 = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x; return { x0, x1: x0 + w, y0: y - 15, y1: y + 5 }; };
  function placeCost(b, polys, boxes, lim) {
    let c = 0;
    if (b.x0 < lim.l + 3 || b.x1 > lim.W - 2 || b.y0 < lim.t - 34 || b.y1 > lim.b - 3) c += 1e5;
    boxes.forEach(q => { c += 4 * Math.max(0, Math.min(b.x1, q.x1) - Math.max(b.x0, q.x0)) * Math.max(0, Math.min(b.y1, q.y1) - Math.max(b.y0, q.y0)); });
    polys.forEach(pl => { for (let i = 1; i < pl.length; i++) {
      const [ax, ay] = pl[i - 1], [bx, by] = pl[i];
      if (Math.max(ax, bx) < b.x0 - 3 || Math.min(ax, bx) > b.x1 + 3 || Math.max(ay, by) < b.y0 - 3 || Math.min(ay, by) > b.y1 + 3) continue;
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 3));
      for (let j = 0; j <= n; j++) { const x = ax + (bx - ax) * j / n, y = ay + (by - ay) * j / n; if (x > b.x0 - 3 && x < b.x1 + 3 && y > b.y0 - 3 && y < b.y1 + 3) c += 40; }
    } });
    return c;
  }
  function placeLabel(px, py, w, cands, polys, boxes, lim) {
    let best = null;
    cands.forEach((cd, i) => { const b = tbox(px + cd[0], py + cd[1], w, cd[2]); const c = placeCost(b, polys, boxes, lim) + i * 0.5; if (!best || c < best.c) best = { c, cd, b }; });
    boxes.push(best.b);
    return { x: px + best.cd[0], y: py + best.cd[1], anchor: best.cd[2] };
  }


  function line(container, o) {
    if (o.legend !== false && o.series.length > 1 && !o.series.some(s => s.endLabel)) o = Object.assign({}, o, { height: (o.height || container.clientHeight) - 40 });
    const { svg, Wd, Ht, arrow } = frame(container, o);
    const all = o.series.flatMap(s => s.data.filter(d => d[1] != null));
    const x = o.x = Object.assign({}, o.x); const y = o.y = Object.assign({}, o.y);
    if (x.min == null) x.min = Math.min(...all.map(d => d[0])); if (x.max == null) x.max = Math.max(...all.map(d => d[0]));
    if (y.min == null || y.max == null) {
      const lo = Math.min(...all.map(d => d[1])), hi = Math.max(...all.map(d => d[1]));
      if (y.log) { y.min = y.min ?? lo * 0.9; y.max = y.max ?? hi * 1.1; }
      else { const t = niceTicks(Math.min(lo, y.zero === false ? lo : Math.min(0, lo)), hi); y.min = y.min ?? t[0]; y.max = y.max ?? t[t.length - 1]; y.ticks = y.ticks || t; }
    }
    const F = s => s.format || (v => fmt(v, s.digits || 0));
    const PTS = o.series.map(s => s.data.filter(d => d[1] != null && d[0] >= x.min && d[0] <= x.max));
    const anim = o.animate !== false, dur = o.duration || 1.6, stag = o.stagger || 0;
    const mb0 = o.xTitle ? 74 : 48;
    const mt = (o.margin && o.margin.t) ?? 62, mb = (o.margin && o.margin.b) ?? mb0;
    const Ypre = scales(o, Wd, Ht, { l: 0, r: 0, t: mt, b: mb }).Y;


    const lastX = Math.max(...PTS.filter(p => p.length).map(p => p[p.length - 1][0])), edge = (x.max - x.min) * 0.04, ends = [], inner = [];
    o.series.forEach((s, k) => {
      const pts = PTS[k]; if (!pts.length) return;
      const name = s.endLabel === true ? s.name : s.endLabel, hasName = name != null && String(name).trim() !== '';
      const val = o.ends && s.ends !== false ? F(s)(pts[pts.length - 1][1]) : null;
      if (!hasName && !val) return;
      const it = { k, s, last: pts[pts.length - 1], name: hasName ? String(name) : '', val, dot: !!val };
      it.w = (hasName ? textW(it.name) : 0) + (val ? textW(val) * 1.06 + (hasName ? 8 : 0) : 0);
      it.y0 = Ypre(it.last[1]) + (s.endDy || 0);
      (it.last[0] >= lastX - edge ? ends : inner).push(it);
    });
    spread(ends, o.labelGap || 25, mt - 26, Ht - mb + 6);


    const mL = 24 + Math.max(...(y.ticks || [y.min, y.max]).map(v => textW((y.format || (z => fmt(z, y.digits || 0)))(v))));
    const r0 = Math.max(0, ...ends.map(e => e.w + (e.dot ? 16 : 12) + 6)), plotW = Wd - ((o.margin && o.margin.l) ?? mL) - Math.max(34, r0);
    ends.forEach(e => { e.moved = Math.abs(e.y - e.y0) > 3.5 || (lastX - e.last[0]) / (x.max - x.min || 1) * plotW > 12; });
    const arrows = ends.some(e => e.moved) && ends.length > 0;
    const endW = ends.length ? r0 + (arrows ? 22 : 0) : 0;
    const m = Object.assign({ l: mL, r: Math.max(34, endW), t: 62, b: mb0 }, o.margin || {});
    const S = scales(o, Wd, Ht, m);
    const g = el('g', {}, svg);
    (o.bands || []).forEach(b => el('rect', { x: S.X(b.x0), y: m.t, width: S.X(b.x1) - S.X(b.x0), height: Ht - m.t - m.b, fill: b.color || '#EDEAE3' }, g));
    const y0 = axes(g, o, S, m, Wd, Ht, arrow);
    (o.refLines || []).forEach(r => {
      el('line', { x1: m.l, x2: Wd - m.r, y1: S.Y(r.y), y2: S.Y(r.y), stroke: col(r.color || 'red'), 'stroke-width': 2.4, 'stroke-dasharray': r.dash || '8 7' }, g);
      if (r.label) txt(g, Wd - m.r + 8, S.Y(r.y) + 6, r.label, 'ch-lab', { fill: darken(r.color || 'red') });
    });
    const polys = [];
    o.series.forEach((s, k) => {
      const pts = PTS[k];
      if (!pts.length) return;
      if (s.area) { const a = `M${S.X(pts[0][0])},${y0} ` + pts.map(d => `L${S.X(d[0]).toFixed(1)},${S.Y(d[1]).toFixed(1)}`).join(' ') + ` L${S.X(pts[pts.length - 1][0])},${y0} Z`; el('path', { d: a, fill: col(s.color), opacity: s.area }, g); }

      const segs = s.gaps ? pts.reduce((a, p, i) => { if (i && p[0] - pts[i - 1][0] > s.gaps) a.push([]); a[a.length - 1].push(p); return a; }, [[]]) : [pts];
      segs.forEach(sg => polys.push(sg.map(p => [S.X(p[0]), S.Y(p[1])])));
      const d = segs.map(sg => sg.map((p, i) => (i ? 'L' : 'M') + S.X(p[0]).toFixed(1) + ',' + S.Y(p[1]).toFixed(1)).join(' ')).join(' ');
      const p = el('path', { d, class: 'ch-line', stroke: col(s.color), 'stroke-width': s.width || 4, 'stroke-dasharray': s.dash || null }, g);
      if (anim && !s.dash) animateLine(p, dur, stag * k);
      if (s.points) pts.forEach(q => el('circle', { cx: S.X(q[0]), cy: S.Y(q[1]), r: 5.5, fill: col(s.color), class: anim ? 'ch-pop' : '' }, g));
    });

    const lay = (k, at) => { const gg = el('g', anim ? { class: 'ch-fade', style: `animation-delay:${(stag * k + at).toFixed(2)}s` } : {}, g); return gg; };
    const dot = (gg, px, py, c) => el('circle', { cx: px, cy: py, r: 6.5, fill: col(c), stroke: '#fff', 'stroke-width': 2 }, gg);
    const boxes = [], lim = { l: m.l, W: Wd, t: m.t, b: Ht - m.b };
    (o.markers || []).forEach(mk => { if (mk.label) boxes.push(tbox(S.X(mk.x) + (mk.dx || 0), S.Y(mk.y) + (mk.dy ?? -16), textW(mk.label), mk.anchor || 'middle')); });
    const label = (gg, xx, yy, it, anchor) => {
      const t = el('text', { x: xx, y: yy, class: 'ch-lab', fill: darken(it.s.color), 'text-anchor': anchor || 'start' }, gg);
      if (it.name) { const a = el('tspan', {}, t); a.textContent = it.name; }
      if (it.val) { const b = el('tspan', { 'font-weight': 700, dx: it.name ? 8 : null, class: 'ch-num' }, t); b.textContent = it.val; }
    };

    const maxPx = Math.max(0, ...ends.map(e => S.X(e.last[0])));
    ends.forEach(e => {
      const px = S.X(e.last[0]), py = S.Y(e.last[1]), gg = lay(e.k, dur * 0.92);
      if (e.dot) dot(gg, px, py, e.s.color);
      const lx = maxPx + (ends.some(q => q.dot) ? 14 : 12) + (arrows ? 22 : 0);
      if (arrows) leader(gg, lx - 5, e.y, px, py, e.dot ? 10 : 5, darken(e.s.color));
      label(gg, lx, e.y + 7, e);
      boxes.push(tbox(lx, e.y + 7, e.w, 'start'));
    });
    const around = [[0, -16, 'middle'], [12, -14, 'start'], [-12, -14, 'end'], [0, 31, 'middle'], [12, 30, 'start'], [-12, 30, 'end'], [14, 7, 'start'], [-14, 7, 'end']];
    inner.forEach(e => {
      const px = S.X(e.last[0]), py = S.Y(e.last[1]), gg = lay(e.k, dur * 0.92);
      if (e.dot) dot(gg, px, py, e.s.color);
      const p = placeLabel(px, py, e.w, around, polys, boxes, lim);
      label(gg, p.x, p.y, e, p.anchor);
    });

    const right = [[14, 7, 'start'], [12, 30, 'start'], [12, -14, 'start'], [16, 44, 'start'], [16, -28, 'start']];
    if (o.starts) o.series.forEach((s, k) => {
      const pts = PTS[k]; if (!pts.length || s.starts === false) return;
      const q = pts[0], px = S.X(q[0]), py = S.Y(q[1]), v = F(s)(q[1]), gg = lay(k, 0.15);
      dot(gg, px, py, s.color);
      const p = placeLabel(px, py, textW(v) * 1.06, right, polys, boxes, lim);
      label(gg, p.x, p.y, { s, name: '', val: v }, p.anchor);
    });

    o.series.forEach((s, k) => (s.valueLabels || []).forEach(vx => {
      const pts = PTS[k], q = vx === 'last' ? pts[pts.length - 1] : vx === 'first' ? pts[0] : pts.find(z => z[0] === vx); if (!q) return;
      const px = S.X(q[0]), py = S.Y(q[1]), v = F(s)(q[1]), gg = lay(k, dur * Math.max(0.1, (q[0] - x.min) / (x.max - x.min || 1)));
      dot(gg, px, py, s.color);
      const p = placeLabel(px, py, textW(v) * 1.06, around, polys, boxes, lim);
      label(gg, p.x, p.y, { s, name: '', val: v }, p.anchor);
    }));
    (o.markers || []).forEach(mk => {
      el('circle', { cx: S.X(mk.x), cy: S.Y(mk.y), r: mk.r || 7, fill: col(mk.color || 'red'), stroke: '#fff', 'stroke-width': 2.5 }, g);
      if (mk.label) txt(g, S.X(mk.x) + (mk.dx || 0), S.Y(mk.y) + (mk.dy ?? -16), mk.label, 'ch-val', { fill: darken(mk.color || 'red'), 'text-anchor': mk.anchor || 'middle' });
    });
    if (o.legend !== false && !o.series.some(s => s.endLabel)) legend(container, o.series);
    if (o.hover !== false) hoverLine(container, svg, o, S, m, Wd, Ht);
    return { svg, S, m };
  }
  function hoverLine(container, svg, o, S, m, Wd, Ht) {
    const xs = [...new Set(o.series.flatMap(s => s.data.map(d => d[0])))].filter(v => v >= o.x.min && v <= o.x.max).sort((a, b) => a - b);
    if (!xs.length) return;
    const guide = el('line', { y1: m.t - 10, y2: Ht - m.b, class: 'ch-guide', opacity: 0 }, svg);
    const dots = o.series.map(s => el('circle', { r: 6, fill: col(s.color), stroke: '#fff', 'stroke-width': 2, opacity: 0 }, svg));
    const hit = el('rect', { x: m.l, y: m.t - 10, width: Wd - m.l - m.r, height: Ht - m.t - m.b + 10, class: 'ch-hit' }, svg);
    const ro = document.createElement('div'); ro.className = 'ch-readout'; container.appendChild(ro);
    const fx = o.x.hoverFormat || o.x.format || (v => String(v));
    let cur = xs.length - 1;
    function show(i) {
      cur = Math.max(0, Math.min(xs.length - 1, i)); const xv = xs[cur];
      guide.setAttribute('x1', S.X(xv)); guide.setAttribute('x2', S.X(xv)); guide.setAttribute('opacity', 1);
      const rows = o.series.map((s, k) => { const d = s.data.find(z => z[0] === xv); if (!d || d[1] == null) { dots[k].setAttribute('opacity', 0); return ''; } dots[k].setAttribute('cx', S.X(xv)); dots[k].setAttribute('cy', S.Y(d[1])); dots[k].setAttribute('opacity', 1); return `<div><b style="color:${darken(s.color)}">${esc(s.name || '')}</b> ${(s.format || o.y.hoverFormat || (v => fmt(v, o.y.digits || 0)))(d[1])}</div>`; }).join('');
      ro.innerHTML = `<div style="font-weight:700;margin-bottom:2px">${fx(xv)}</div>${rows}`; ro.classList.add('on');
    }
    function hide() { guide.setAttribute('opacity', 0); dots.forEach(d => d.setAttribute('opacity', 0)); ro.classList.remove('on'); }
    const toX = e => { const r = svg.getBoundingClientRect(); return (e.clientX - r.left) / r.width * Wd; };
    hit.addEventListener('pointermove', e => { const px = toX(e); let best = 0; xs.forEach((v, i) => { if (Math.abs(S.X(v) - px) < Math.abs(S.X(xs[best]) - px)) best = i; }); show(best); });
    hit.addEventListener('pointerleave', hide);
    container.tabIndex = 0; container.setAttribute('data-keys', '');
    container.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); show(cur + (e.key === 'ArrowRight' ? 1 : -1)); } if (e.key === 'Escape') { hide(); container.blur(); } });
    container.addEventListener('blur', hide);
  }


  function bars(container, o) {
    const { svg, Wd, Ht, arrow } = frame(container, o);
    const data = o.data, vals = data.map(d => d.value).concat(o.y && o.y.extra || []);
    const y = o.y = Object.assign({}, o.y);
    if (y.min == null || y.max == null) { const t = niceTicks(Math.min(0, ...vals), Math.max(0, ...vals) * 1.12); y.min = y.min ?? t[0]; y.max = y.max ?? t[t.length - 1]; y.ticks = y.ticks || t; }
    o.x = { min: 0, max: data.length };
    const m = Object.assign({ l: 24 + Math.max(...(y.ticks || [y.min, y.max]).map(v => textW((y.format || (z => fmt(z, y.digits || 0)))(v)))), r: 30, t: 62, b: o.labelLines === 2 ? 70 : 46 }, o.margin || {});
    const S = scales(o, Wd, Ht, m);
    const g = el('g', {}, svg);
    const y0 = axes(g, o, S, m, Wd, Ht, arrow, { noXTicks: true });
    const bw = (Wd - m.l - m.r) / data.length;
    const gap = o.gap ?? 0.34;
    data.forEach((d, i) => {
      if (d.value == null) return;
      const x0 = m.l + bw * i + bw * gap / 2, w = bw * (1 - gap);
      const yy = S.Y(d.value), h = Math.abs(yy - y0);
      el('rect', { x: x0, y: Math.min(yy, y0), width: w, height: Math.max(1, h), fill: col(d.color || o.color), class: 'ch-bar ' + (o.animate !== false ? 'anim-y' + (d.value < 0 ? ' neg' : '') : ''), style: `animation-delay:${(o.stagger ?? 0.06) * i}s` }, g);
      if (o.valueLabels !== false) txt(g, x0 + w / 2, d.value >= 0 ? yy - 12 : yy + 28, d.valueLabel ?? (o.format || (v => fmt(v, o.digits || 0)))(d.value), 'ch-val', { fill: darken(d.color || o.color), 'text-anchor': 'middle', class: 'ch-val' + (o.animate !== false ? ' ch-fade' : ''), style: `animation-delay:${(o.stagger ?? 0.06) * i + 0.4}s` });
      const lines = String(d.label).split('|');
      const below = Math.max(y0, S.Y(y.min));
      lines.forEach((ln, j) => txt(g, x0 + w / 2, (d.value < 0 && !o.labelsBottom ? y0 - 12 - (lines.length - 1 - j) * 22 : below + 30 + j * 22), ln, 'ch-tick', { 'text-anchor': 'middle' }));
    });
    return { svg, S, m };
  }


  function grouped(container, o) {
    if (o.legend !== false && o.series.length > 1) o = Object.assign({}, o, { height: (o.height || container.clientHeight) - 40 });
    const { svg, Wd, Ht, arrow } = frame(container, o);
    const cats = o.categories, ser = o.series;
    const vals = ser.flatMap(s => s.values).filter(v => v != null);
    const y = o.y = Object.assign({}, o.y);
    if (y.min == null || y.max == null) { const t = niceTicks(Math.min(0, ...vals), Math.max(0, ...vals)); y.min = y.min ?? t[0]; y.max = y.max ?? t[t.length - 1]; y.ticks = y.ticks || t; }
    o.x = { min: 0, max: cats.length };
    const m = Object.assign({ l: 24 + Math.max(...(y.ticks || [y.min, y.max]).map(v => textW((y.format || (z => fmt(z, y.digits || 0)))(v)))), r: 30, t: 62, b: 46 }, o.margin || {});
    const S = scales(o, Wd, Ht, m);
    const g = el('g', {}, svg);
    const y0 = axes(g, o, S, m, Wd, Ht, arrow, { noXTicks: true });
    const bw = (Wd - m.l - m.r) / cats.length, inner = bw * 0.72, w = inner / ser.length;
    cats.forEach((c, i) => {
      ser.forEach((s, k) => {
        const v = s.values[i]; if (v == null) return;
        const x0 = m.l + bw * i + (bw - inner) / 2 + k * w, yy = S.Y(v);
        el('rect', { x: x0 + 2, y: Math.min(yy, y0), width: w - 4, height: Math.max(1, Math.abs(yy - y0)), fill: col(s.color), class: 'ch-bar ' + (o.animate !== false ? 'anim-y' + (v < 0 ? ' neg' : '') : ''), style: `animation-delay:${0.05 * i + 0.15 * k}s` }, g);
        if (o.valueLabels !== false) txt(g, x0 + w / 2, v >= 0 ? yy - 10 : yy + 26, (o.format || (z => fmt(z, o.digits || 1)))(v), 'ch-val', { fill: darken(s.color), 'text-anchor': 'middle', style: 'font-size:16px' });
      });
      txt(g, m.l + bw * i + bw / 2, Math.max(y0, S.Y(y.min)) + 30, c, 'ch-tick', { 'text-anchor': 'middle' });
    });
    if (o.legend !== false) legend(container, ser);
    return { svg, S, m };
  }


  function scatter(container, o) {
    const { svg, Wd, Ht, arrow } = frame(container, o);
    const x = o.x = Object.assign({}, o.x), y = o.y = Object.assign({}, o.y);
    const m = Object.assign({ l: 24 + Math.max(...(y.ticks || [y.min, y.max]).map(v => textW((y.format || (z => fmt(z, y.digits || 0)))(v)))), r: 40, t: 62, b: 74 }, o.margin || {});
    const S = scales(o, Wd, Ht, m);
    const g = el('g', {}, svg);
    axes(g, o, S, m, Wd, Ht, arrow);

    const bgT = o.bg != null ? txt(g, Wd - m.r - 6, Ht - m.b - 16, String(o.bg), 'ch-bg', { 'text-anchor': 'end' }) : null;
    const gp = el('g', {}, svg), gl = el('g', {}, svg);
    const tip = document.createElement('div'); tip.className = 'ch-tip'; container.appendChild(tip);
    const rr = o.radius || (p => 6);
    const items = new Map();
    function make(it, first, i) {
      const c = el('circle', { class: first && o.animate !== false ? 'ch-pop' : '', style: first && o.animate !== false ? `animation-delay:${Math.min(1.2, i * 0.006)}s` : null }, gp);
      c.addEventListener('pointerenter', () => { const p = it.p, r = svg.getBoundingClientRect(), k = r.width / Wd; tip.innerHTML = (o.tip || (q => esc(q.label)))(p); tip.style.left = (S.X(p.x) * k) + 'px'; tip.style.top = ((S.Y(p.y) - rr(p)) * k) + 'px'; tip.classList.add('on'); c.setAttribute('stroke', '#000000'); });
      c.addEventListener('pointerleave', () => { tip.classList.remove('on'); c.setAttribute('stroke', it.p.hl ? '#fff' : 'none'); });
      it.c = c;
    }
    function draw(pts, first) {
      const seen = new Set();
      pts.slice().sort((a, b) => rr(b) - rr(a)).forEach((p, i) => {
        const key = p.key ?? i; seen.add(key);
        let it = items.get(key);
        if (!it) { it = {}; items.set(key, it); make(it, first, i); it.c.dataset.k = key; }
        it.p = p;
        const vis = p.x != null && p.y != null && p.x >= x.min && p.x <= x.max && p.y >= y.min && p.y <= y.max;
        it.c.style.display = vis ? '' : 'none';
        if (vis) {
          it.c.setAttribute('cx', S.X(p.x)); it.c.setAttribute('cy', S.Y(p.y)); it.c.setAttribute('r', rr(p));
          it.c.setAttribute('fill', col(p.color || o.color || 'blue')); it.c.setAttribute('fill-opacity', p.hl ? 0.95 : (o.opacity ?? 0.55));
          it.c.setAttribute('stroke', p.hl ? '#fff' : 'none'); it.c.setAttribute('stroke-width', 1.5);
        }
        if (p.hl && p.label) {
          if (!it.lab) { it.lab = txt(gl, 0, 0, p.label, 'ch-lab', { fill: darken(p.color || o.color || 'blue'), style: 'font-size:17px;font-weight:700' }); it.lab.dataset.k = key; }
          it.lab.style.display = vis ? '' : 'none';
          if (vis) { it.lab.setAttribute('x', S.X(p.x) + (p.dx ?? 12)); it.lab.setAttribute('y', S.Y(p.y) + (p.dy ?? -12)); it.lab.setAttribute('text-anchor', p.anchor || 'start'); }
        } else if (it.lab) it.lab.style.display = 'none';
      });
      items.forEach((it, key) => { if (!seen.has(key)) { it.c.style.display = 'none'; if (it.lab) it.lab.style.display = 'none'; } });
    }
    draw(o.points, true);

    return { svg, S, m, update: pts => draw(pts, false), bg: t => { if (bgT) bgT.textContent = t; } };
  }


  function hbars(container, o) {
    const { svg, Wd, Ht, arrow } = frame(container, o);
    const data = o.data;
    const labW = Math.max(...data.map(d => textW(d.label, 19))) + 24;
    const valW = Math.max(...data.map(d => textW(d.valueLabel ?? (o.format || (v => fmt(v, o.digits || 0)))(d.value), 19))) + 18;
    const m = Object.assign({ l: labW, r: valW + 10, t: o.yTitle ? 44 : 8, b: 8 }, o.margin || {});
    const max = o.max ?? Math.max(...data.map(d => d.value));
    const X = v => m.l + v / max * (Wd - m.l - m.r);
    const rowH = (Ht - m.t - m.b) / data.length, h = rowH * (o.barRatio || 0.62);
    const g = el('g', {}, svg);
    if (o.yTitle) txt(g, m.l, 22, o.yTitle, 'ch-ytitle', { 'text-anchor': 'start' });
    el('line', { x1: m.l, x2: m.l, y1: m.t - 4, y2: Ht - m.b + 2, class: 'ch-axis' }, g);
    data.forEach((d, i) => {
      const y = m.t + rowH * i + (rowH - h) / 2;
      txt(g, m.l - 14, y + h / 2 + 7, d.label, 'ch-tick', { 'text-anchor': 'end', style: d.bold ? 'font-weight:700' : null });
      el('rect', { x: m.l + 1.2, y, width: Math.max(1, X(d.value) - m.l - 1.2), height: h, fill: col(d.color || o.color), class: o.animate !== false ? 'ch-bar anim-x' : '', style: `animation-delay:${0.08 * i}s` }, g);
      txt(g, X(d.value) + 10, y + h / 2 + 7, d.valueLabel ?? (o.format || (v => fmt(v, o.digits || 0)))(d.value), 'ch-val', { fill: darken(d.color || o.color), class: 'ch-val' + (o.animate !== false ? ' ch-fade' : ''), style: `animation-delay:${0.08 * i + 0.4}s` });
    });
    return { svg };
  }


  function stack(container, o) {
    const { svg, Wd, Ht } = frame(container, o);
    const m = Object.assign({ l: 210, r: 30, t: 20, b: 20 }, o.margin || {});
    const rowH = (Ht - m.t - m.b) / o.rows.length;
    const max = o.max, X = v => m.l + v / max * (Wd - m.l - m.r);
    o.rows.forEach((row, i) => {
      const g = el('g', { 'data-row': i }, svg);
      const y = m.t + rowH * i + rowH * 0.18, h = rowH * (o.barRatio || 0.42);
      txt(g, m.l - 18, y + h / 2 + 7, row.label, 'ch-lab', { 'text-anchor': 'end', fill: '#000000' });
      let acc = 0;
      row.parts.forEach((p, j) => {
        const x0 = X(acc), w = X(acc + Math.abs(p.value)) - x0;
        const r = el('rect', { x: x0, y: y + (p.neg ? h + 6 : 0), width: Math.max(0, w - 2), height: p.neg ? h * 0.45 : h, fill: col(p.color), class: o.animate !== false ? 'ch-bar anim-x' : '', style: `animation-delay:${0.12 * j}s` }, g);
        r.addEventListener('pointerenter', () => r.setAttribute('opacity', .8)); r.addEventListener('pointerleave', () => r.setAttribute('opacity', 1));
        const lab = p.short ?? p.label;
        if (w > textW(lab, 16) + 12) txt(g, x0 + 10, y + (p.neg ? h + 6 + h * 0.45 / 2 + 6 : h / 2 - 3), lab, 'ch-small', { fill: '#fff', style: 'font-size:16px;font-weight:600' });
        if (w > textW(fmt(p.value), 16) + 12 && !p.neg) txt(g, x0 + 10, y + h / 2 + 19, fmt(p.value), 'ch-small', { fill: '#fff', style: 'font-size:16px;opacity:.9' });
        if (p.neg) { acc -= 0; }
        acc += p.neg ? 0 : Math.abs(p.value);
        if (p.neg) { const xm = X(acc - Math.abs(p.value)); r.setAttribute('x', xm); }
      });
    });
    return { svg };
  }


  function tint(c, t) {
    c = col(c).replace('#', '');
    const n = parseInt(c, 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.round(v + (255 - v) * t);
    return `rgb(${f(r)},${f(g)},${f(b)})`;
  }
  window.Charts = { line, bars, hbars, grouped, scatter, stack, fmt, pct, darken, tint, col, PAL, niceTicks, logTicks, NB, el, txt, frame };
})();
(function () {
  'use strict';
  const W = 1600, H = 900;
  const MODE = window.DECK_MODE || 'enseignant';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const st = { slides: [], els: [], steps: [], idx: 0, step: 0, handlers: {}, entered: new Set(), reading: false, panelReturn: null, idle: null };
  const D = window.Deck = {
    on(id, h) { st.handlers[id] = Object.assign(st.handlers[id] || {}, h); },
    goTo, next, prev, openPanel, closePanel,
    get index() { return st.idx; }, get step() { return st.step; }, get mode() { return MODE; },
    slideEl(id) { return st.els[st.slides.findIndex(s => s.id === id)]; },

    extHandlers: {}
  };

  const ICON = {
    prev: '<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>',
    toc: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
    rep: '<svg viewBox="0 0 24 24"><path d="m12 3 9 9-9 9-9-9z"/></svg>',
    glo: '<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/></svg>',
    notes: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/></svg>',
    read: '<svg viewBox="0 0 24 24"><path d="M4 5h7v14H4zM13 5h7v14h-7z"/></svg>'
  };


  function slideHTML(s, i) {
    const ext = (s.extensions || []).map((e, j) => `<button class="ext-btn" data-ext="${i}:${j}">${esc(e.label)}</button>`).join('');
    const prov = s.prov ? `<span class="prov prov-${s.prov}">${{ obs: 'Données observées', fictif: 'Exemple fictif', sim: 'Simulation', scen: 'Scénario prospectif', illu: 'Illustration', mixte: 'Données et exemple' }[s.prov] || esc(s.prov)}</span>` : '';
    if (s.layout === 'cover' || s.layout === 'raw') return s.html;
    const head = s.layout === 'section' ? `<header class="slide-head" aria-hidden="true"><h1>${s.title}</h1></header>` :
      `<header class="slide-head"><div class="kicker">${s.part ? `<span>${esc(s.part)}</span>` : ''}${s.kicker ? `<span class="kicker-part">${esc(s.kicker)}</span>` : ''}</div><h1>${s.title}</h1></header>`;
    const foot = `<footer class="slide-foot"><div class="source">${s.source || ''}</div><div class="foot-right">${ext}${prov}</div></footer>`;
    return `${head}<div class="slide-body">${s.html || ''}</div>${foot}`;
  }

  function build() {
    let slides = (window.SLIDES || []).slice();

    ([]).forEach(x => {
      const k = slides.findIndex(s => s.id === x.insertAfter);
      slides.splice(k < 0 ? slides.length : k + 1, 0, Object.assign({ teacherOnly: true }, x));
    });

    const N = {};
    slides = slides.map(s => Object.assign({}, s, { notes: N[s.id] || s.notes || null }));
    if (MODE === 'etudiant') slides = slides.filter(s => !s.teacherOnly).map(s => Object.assign({}, s, { notes: null }));
    st.slides = slides;
    document.title = (window.COURSE && window.COURSE.title) || document.title;
    document.body.insertAdjacentHTML('beforeend',
      `<div id="viewport"><div id="stage" role="region" aria-roledescription="présentation"></div></div>
       <nav id="toolbar" aria-label="Navigation">
         <button class="nav-only" id="tb-prev" title="Précédent (←)" aria-label="Précédent">${ICON.prev}</button>
         <span class="counter nav-only" id="tb-count"></span>
         <button class="nav-only" id="tb-next" title="Suivant (→ ou Espace)" aria-label="Suivant">${ICON.next}</button>
         <span class="sep"></span>
         <button id="tb-toc" title="Sommaire (S)">${ICON.toc}<span>Sommaire</span></button>
         <button id="tb-rep" title="Carnet de repères (R)">${ICON.rep}<span>Repères</span><span class="badge" id="tb-rep-n"></span></button>
         <button id="tb-glo" title="Glossaire (G)">${ICON.glo}<span>Définitions</span></button>
         ${MODE === 'enseignant' ? `<button id="tb-notes" title="Notes enseignant (N)">${ICON.notes}<span>Notes</span></button>` : ''}
         <span class="sep"></span>
         <button id="tb-read" title="Mode lecture : toutes les diapositives à la suite (L)">${ICON.read}</button>
         <button id="tb-full" title="Plein écran (F)">${ICON.full}</button>
         <button id="tb-help" title="Aide (?)">${ICON.help}</button>
         ${MODE === 'enseignant' ? '<span class="sep"></span><span class="badge" style="background:var(--violet);color:#fff" title="Ce fichier contient les notes et les corrigés : ne pas le distribuer aux étudiants.">Enseignant</span>' : ''}
       </nav>
       <div id="progress"><span></span></div>
       <div id="panel" role="dialog" aria-modal="true" aria-labelledby="panel-title"><div class="box"><div class="box-head"><div><div class="kind" id="panel-kind"></div><h2 id="panel-title"></h2></div><button class="close" id="panel-close">Fermer · Échap</button></div><div class="box-body" id="panel-body"></div><div class="box-foot"><button class="back" id="panel-back">← Retour à la diapositive</button></div></div></div>
       <div id="blackout" title="Écran noir (B)"></div>
       `);
    const stage = $('#stage');
    stage.innerHTML = slides.map((s, i) => `<section class="slide ${s.layout === 'cover' ? 'cover' : ''} ${s.layout === 'section' ? 'section-open' : ''} ${s.cls || ''}" id="${esc(s.id)}" data-i="${i}" aria-label="${esc(plain(s.title || ''))}">${slideHTML(s, i)}</section>`).join('');
    st.els = $$('.slide', stage);
    if (MODE === 'etudiant') $$('.prof-only', stage).forEach(e => e.remove());
    frTypo(stage);
    st.steps = st.els.map(el => {
      const v = [...new Set($$('[data-step]', el).map(e => +e.dataset.step))].sort((a, b) => a - b);
      return v;
    });
    $('#tb-rep-n').textContent = collectReperes().length;
    bind();
    initWidgets(stage);
    fit();
    const [id, stp] = decodeURIComponent(location.hash.slice(1)).split('/');
    const start = Math.max(0, slides.findIndex(s => s.id === id));
    if (window.matchMedia('(max-width: 760px), (orientation: portrait) and (max-width: 1100px)').matches) setReading(true);
    goTo(start, stp ? +stp : 0, true);
  }
  const stripTags = s => String(s).replace(/<[^>]+>/g, '');

  const plain = s => { const d = document.createElement('div'); d.innerHTML = String(s); return d.textContent; };




  function frTypo(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest('script,style,code,kbd,pre') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const t = n.nodeValue.replace(/ ([;:?!»])/g, '\u202F$1').replace(/« /g, '«\u202F')
        .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202F')
        .replace(/(\d) (?=(%|€|k€|M€|Md€|Mt|Gt|°C|ans?\b|heures?\b|points?\b|h\b|t\b))/g, '$1\u00A0');
      if (t !== n.nodeValue) n.nodeValue = t;
    }
  }

  function fit() {
    if (st.reading) return fitReading();

    const vp = $('#viewport'), s = Math.min((vp.clientWidth || window.innerWidth) / W, (vp.clientHeight || window.innerHeight) / H);
    $('#stage').style.transform = `translate(${-W / 2 * s}px, ${-H / 2 * s}px) scale(${s})`;
    st.scale = s;
  }
  D.scale = () => st.scale || 1;


  function goTo(target, step = 0, instant) {
    let i = typeof target === 'string' ? st.slides.findIndex(s => s.id === target) : target;
    if (i < 0 || i >= st.slides.length) return;
    const prevI = st.idx;
    if (prevI !== i || instant) {
      const ph = st.handlers[st.slides[prevI].id];
      if (!instant && ph && ph.leave) try { ph.leave(st.els[prevI]); } catch (e) { console.error(e); }
      st.els.forEach((el, k) => el.classList.toggle('is-active', k === i));
    }
    st.idx = i;
    const steps = st.steps[i];
    st.step = step === 'end' ? steps.length : Math.max(0, Math.min(step, steps.length));
    applySteps(true);
    if (prevI !== i || instant || !st.entered.has(i)) enter(i);
    else {
      const h = st.handlers[st.slides[i].id];
      if (h && h.step) try { h.step(st.els[i], st.step, { jump: true }); } catch (e) { console.error(e); }
    }
    paint();
  }
  function enter(i) {
    const s = st.slides[i], el = st.els[i], h = st.handlers[s.id];
    const first = !st.entered.has(i);
    st.entered.add(i);
    if (h && h.enter) try { h.enter(el, { first, step: st.step }); } catch (e) { console.error(e); }
    if (h && h.step) try { h.step(el, st.step, { jump: true }); } catch (e) { console.error(e); }
    document.dispatchEvent(new CustomEvent('deck:enter', { detail: { id: s.id, el, index: i } }));
  }
  function applySteps(jump) {
    const el = st.els[st.idx], vals = st.steps[st.idx];
    const lim = st.step > 0 ? vals[st.step - 1] : -Infinity;
    $$('[data-step]', el).forEach(e => {
      const on = +e.dataset.step <= lim;
      const was = e.classList.contains('on');
      e.classList.toggle('on', on);
      e.classList.toggle('past', on && +e.dataset.step < lim);
      if (on && !was) e.dispatchEvent(new CustomEvent('reveal', { bubbles: false }));
      if (on && e.dataset.revealChoices) revealChoices(e.dataset.revealChoices);
    });

    $$('[data-until]', el).forEach(e => e.classList.toggle('gone', lim > +e.dataset.until));
    const h = st.handlers[st.slides[st.idx].id];
    if (!jump && h && h.step) try { h.step(el, st.step, { jump: false }); } catch (e) { console.error(e); }
  }
  function next() {
    if (st.step < st.steps[st.idx].length) { st.step++; applySteps(false); paint(); }
    else if (st.idx < st.slides.length - 1) goTo(st.idx + 1, 0);
  }
  function prev() {
    if (st.step > 0) { st.step--; applySteps(false); paint(); }
    else if (st.idx > 0) goTo(st.idx - 1, 'end');
  }
  function paint() {
    const n = st.slides.length;
    $('#tb-count').textContent = `${st.slides[st.idx].displayNumber ?? st.idx + 1} / ${st.slides[st.idx].annex ? 4 : window.CH05_MAIN_COUNT || st.slides.length}`;
    $('#tb-prev').disabled = st.idx === 0 && st.step === 0;
    $('#tb-next').disabled = st.idx === n - 1 && st.step === st.steps[st.idx].length;
    $('#progress span').style.width = ((st.idx + 1) / n * 100) + '%';
    const s = st.slides[st.idx];
    const hash = '#' + s.id + (st.step ? '/' + st.step : '');
    if (location.hash !== hash) history.replaceState(null, '', hash);
    const nb = $('#tb-notes'); if (nb) nb.disabled = !s.notes;
    document.dispatchEvent(new CustomEvent('deck:change', { detail: { index: st.idx, step: st.step, id: s.id, steps: st.steps[st.idx].length, count: n } }));
  }


  function openPanel(kind, title, html, opts = {}) {
    $('#panel-kind').textContent = kind || '';
    $('#panel-title').innerHTML = title || '';
    $('#panel-body').innerHTML = html || '';
    frTypo($('#panel-body'));
    $('#panel-body').scrollTop = 0;
    $('#panel').classList.add('on');
    st.panelReturn = document.activeElement;
    initWidgets($('#panel-body'));
    const after = typeof opts.after === 'string' ? D.extHandlers[opts.after] : opts.after;
    if (after) try { after($('#panel-body')); } catch (e) { console.error(e); }
    $('#panel-back').focus();
  }
  function closePanel() {
    if (!$('#panel').classList.contains('on')) return;
    $('#panel').classList.remove('on');
    if (st.panelReturn && st.panelReturn.focus) st.panelReturn.focus();
  }
  function toc() {
    let last = null, html = '';
    st.slides.forEach((s, i) => {
      const sec = s.part || 'Introduction';
      if (sec !== last) { html += `<div class="toc-sec">${esc(sec)}</div>`; last = sec; }
      html += `<button class="toc-item ${i === st.idx ? 'cur' : ''}" data-goto="${esc(s.id)}"><span class="n">${s.displayNumber ?? i + 1}</span><span>${stripTags(s.title || s.tocTitle || '')}</span></button>`;
    });
    openPanel('Sommaire', 'Parcourir le chapitre', html);
  }
  function collectReperes() {
    const out = [];
    st.els.forEach((el, i) => $$('[data-rep]', el).forEach(r => out.push({
      i, id: st.slides[i].id, part: st.slides[i].part || '', value: r.dataset.repValue || r.textContent.trim(),
      label: r.dataset.rep, sub: r.dataset.repSub || '', src: r.dataset.repSrc || ''
    })));
    const seen = new Set();
    return out.filter(r => { const k = r.value + '|' + r.label; if (seen.has(k)) return false; seen.add(k); return true; });
  }
  function reperes() {
    const list = collectReperes();
    let html = '<p class="xsmall">Les ordres de grandeur marqués ◆ dans le cours. Ils servent à repérer immédiatement un chiffre aberrant. Les valeurs sont arrondies ; la source exacte figure sur la diapositive.</p>';
    let last = null;
    list.forEach(r => {
      if (r.part !== last) { html += `${last !== null ? '</div>' : ''}<h3>${esc(r.part || 'Introduction')}</h3><div class="rep-list">`; last = r.part; }
      html += `<div class="rep-card sm"><div class="rep-tag">Repère</div><div class="rep-value">${esc(r.value)}</div><div class="rep-label">${esc(r.label)}</div>${r.sub ? `<div class="rep-sub">${esc(r.sub)}</div>` : ''}<button class="go" data-goto="${esc(r.id)}">Voir la diapositive ${r.i + 1} →</button></div>`;
    });
    if (last !== null) html += '</div>';
    openPanel('Carnet de repères', 'Les ordres de grandeur à connaître', html);
  }
  function glossary() {
    const defs = [];
    st.els.forEach((el, i) => $$('.def', el).forEach(d => {
      if (d.dataset.noglo !== undefined) return;
      defs.push({ i, id: st.slides[i].id, term: d.dataset.term || ($('.def-term', d) || {}).textContent || '', html: d.outerHTML });
    }));
    (window.GLOSSAIRE_EXTRA || []).forEach(g => defs.push({ i: -1, term: g.term, html: `<div class="def compact"><div class="def-term">${g.term}</div><p class="def-text">${g.text}</p></div>` }));
    const seen = new Set();
    const list = defs.filter(d => { const k = d.term.trim().toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })
      .sort((a, b) => a.term.localeCompare(b.term, 'fr', { sensitivity: 'base' }));
    const html = '<p class="xsmall">Toutes les définitions encadrées du chapitre, par ordre alphabétique.</p>' + list.map(d =>
      `${d.html.replace('class="def', 'class="def compact')}${d.i >= 0 ? `<p class="xsmall" style="margin:-4px 0 18px"><button class="reveal-btn" style="font-size:15px" data-goto="${esc(d.id)}">Voir la diapositive ${d.i + 1}</button></p>` : ''}`).join('');
    openPanel('Glossaire', 'Définitions du chapitre', html);
  }
  function notes() {}
  function help() {
    openPanel('Aide', 'Utiliser le cours', `<div class="grid2">
      <div><h3>Avancer</h3><p><kbd>→</kbd> <kbd>Espace</kbd> étape ou diapositive suivante<br><kbd>←</kbd> revenir<br><kbd>Début</kbd> <kbd>Fin</kbd> première et dernière diapositive</p>
      <h3>Projeter</h3><p><kbd>F</kbd> plein écran · <kbd>B</kbd> écran noir<br>La barre d'outils disparaît quand la souris ne bouge pas.</p></div>
      <div><h3>Retrouver</h3><p><kbd>S</kbd> sommaire · <kbd>R</kbd> carnet de repères · <kbd>G</kbd> définitions${MODE === 'enseignant' ? ' · <kbd>N</kbd> notes' : ''}<br><kbd>L</kbd> mode lecture (toutes les diapositives à la suite)<br><kbd>Échap</kbd> fermer un panneau</p>
      <h3>Lire les codes</h3><p><span class="rep" data-x>◆ Repère</span> ordre de grandeur à retenir ; encadré bleu : définition ; bouton violet : approfondissement facultatif ; étiquette en bas à droite : données observées, exemple fictif ou simulation.</p></div></div>
      <p class="xsmall mt-m">Les graphiques sont tracés à partir des données embarquées dans le fichier ; il fonctionne sans connexion. Survolez une courbe (ou utilisez les flèches après l'avoir sélectionnée) pour lire les valeurs.</p>`);
  }



  function advanceAfterChoice(g) {
    if (st.reading || g.dataset.advanced) return;
    const el = g.closest('.slide'), i = st.els.indexOf(el);
    if (i !== st.idx) return;
    const vals = st.steps[i];
    const lim = st.step > 0 ? vals[st.step - 1] : -Infinity;
    const rv = el.querySelector(`[data-reveal-choices="${g.id}"]`);
    let target;
    if (rv) target = vals.indexOf(+rv.dataset.step) + 1;
    else if (st.step < vals.length) target = st.step + 1;
    if (!target || target <= st.step) return;
    const own = g.closest('[data-step]');
    if (own && +own.dataset.step > lim) return;
    g.dataset.advanced = '1';
    setTimeout(() => { let guard = 20; while (st.idx === i && st.step < target && guard--) next(); }, 260);
  }


  function revealChoices(gid) {
    const g = document.getElementById(gid);
    if (!g || g.classList.contains('revealed')) return;
    g.classList.add('revealed'); document.querySelectorAll('[data-show-answer]').forEach(b => { if (b.dataset.showAnswer === gid) b.setAttribute('aria-expanded', 'true'); });
    const fb = document.getElementById(gid + '-fb');
    if (fb && fb.dataset.text) { fb.innerHTML = fb.dataset.text; frTypo(fb); }
  }
  D.revealChoices = revealChoices;
  function initWidgets(root) {
    $$('input[type=range]', root).forEach(r => {
      const upd = () => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
      r.addEventListener('input', upd); upd();
    });
    $$('[data-timer]', root).forEach(t => {
      if (t.dataset.ready) return; t.dataset.ready = 1;
      const total = +t.dataset.timer; let left = total, id = null;
      const disp = $('.timer-display', t);
      const show = () => { disp.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; t.classList.toggle('done', left === 0); };
      $('[data-t=start]', t).onclick = () => { if (id) return; id = setInterval(() => { left = Math.max(0, left - 1); show(); if (!left) { clearInterval(id); id = null; } }, 1000); };
      $('[data-t=pause]', t).onclick = () => { clearInterval(id); id = null; };
      $('[data-t=reset]', t).onclick = () => { clearInterval(id); id = null; left = total; show(); };
      show();
    });
  }


  function setReading(on) {
    st.reading = on;
    document.body.classList.toggle('reading', on); if (on) document.querySelectorAll('[data-student-quiz]').forEach(g => revealChoices(g.id));
    const stage = $('#stage');
    if (on) {
      st.els.forEach((el, i) => {
        if (!el.parentElement.classList.contains('slide-wrap')) { const w = document.createElement('div'); w.className = 'slide-wrap'; el.before(w); w.appendChild(el); }
        el.classList.add('show-all');
        if (!st.entered.has(i)) { st.entered.add(i); const h = st.handlers[st.slides[i].id]; if (h && h.enter) try { h.enter(el, { first: true, reading: true, step: 99 }); } catch (e) { console.error(e); } if (h && h.step) try { h.step(el, 99, { jump: true }); } catch (e) { } }
      });
      fitReading();
      st.els[st.idx].parentElement.scrollIntoView();
    } else {
      $$('.slide-wrap', stage).forEach(w => { w.before(w.firstElementChild); w.remove(); });
      st.els.forEach(el => { el.classList.remove('show-all'); el.style.transform = ''; });
      fit(); goTo(st.idx, st.step, true);
    }
  }
  function fitReading() {
    const avail = Math.min(window.innerWidth - 16, W);
    const s = avail / W;
    $$('.slide-wrap').forEach(w => { w.style.width = avail + 'px'; w.style.height = (H * s) + 'px'; });
    st.els.forEach(el => { el.style.transform = `scale(${s})`; });
  }


  function bind() {
    $('#tb-prev').onclick = prev; $('#tb-next').onclick = next;
    $('#tb-toc').onclick = toc; $('#tb-rep').onclick = reperes; $('#tb-glo').onclick = glossary; $('#tb-help').onclick = help;
    if ($('#tb-notes')) $('#tb-notes').onclick = notes;
    $('#tb-read').onclick = () => setReading(!st.reading);
    $('#tb-full').onclick = toggleFull;
    $('#panel-close').onclick = closePanel; $('#panel-back').onclick = closePanel;
    $('#panel').addEventListener('click', e => { if (e.target.id === 'panel') closePanel(); });
    $('#blackout').onclick = () => $('#blackout').classList.remove('on');
    window.addEventListener('resize', fit);
    window.addEventListener('hashchange', () => { const [id, s] = decodeURIComponent(location.hash.slice(1)).split('/'); const i = st.slides.findIndex(x => x.id === id); if (i >= 0 && (i !== st.idx || (+s || 0) !== st.step)) goTo(i, +s || 0); });
    window.addEventListener('beforeprint', () => st.els.forEach((el, i) => { el.classList.add('show-all'); if (!st.entered.has(i)) { st.entered.add(i); const h = st.handlers[st.slides[i].id]; if (h && h.enter) try { h.enter(el, { first: true, print: true, step: 99 }); if (h.step) h.step(el, 99, { jump: true }); } catch (e) { } } }));
    window.addEventListener('afterprint', () => { if (!st.reading) st.els.forEach(el => el.classList.remove('show-all')); });
    document.addEventListener('click', e => {
      const go = e.target.closest('[data-goto]');
      if (go) { e.preventDefault(); closePanel(); if (st.reading) setReading(false); goTo(go.dataset.goto, 0); return; }
      const ex = e.target.closest('[data-ext]');
      if (ex) { const [i, j] = ex.dataset.ext.split(':').map(Number); const x = st.slides[i].extensions[j]; openPanel('Aller plus loin', x.title || x.label, x.html, { after: x.after }); return; }
      const ch = e.target.closest('.choice');
      if (ch) {
        const g = ch.closest('.choices');
        if (!g.classList.contains('revealed')) { $$('.choice', g).forEach(c => c.classList.toggle('picked', c === ch)); }
        ch.blur();
        if (g.hasAttribute('data-student-quiz')) { revealChoices(g.id); advanceAfterChoice(g); }
        return;
      }
      const rc = e.target.closest('[data-show-answer]');
      if (rc) { revealChoices(rc.dataset.showAnswer); return; }
      const rb = e.target.closest('.reveal-btn[aria-expanded]');
      if (rb) { const body = document.getElementById(rb.getAttribute('aria-controls')); const open = rb.getAttribute('aria-expanded') !== 'true'; rb.setAttribute('aria-expanded', String(open)); if (body) body.hidden = !open; return; }
      const ph = e.target.closest('.photo');
      if (ph && !e.target.closest('a')) { ph.classList.toggle('cap-on'); ph.setAttribute('aria-expanded', ph.classList.contains('cap-on')); return; }
      const fl = e.target.closest('.flip');
      if (fl) { fl.classList.toggle('flipped'); fl.setAttribute('aria-pressed', fl.classList.contains('flipped')); }
    });
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if ($('#panel').classList.contains('on')) { if (k === 'Escape') { e.preventDefault(); closePanel(); } return; }
      if ($('#blackout').classList.contains('on')) { e.preventDefault(); $('#blackout').classList.remove('on'); return; }
      const t = e.target;
      if (t.matches && t.matches('input,textarea,select,[contenteditable],[data-keys]')) { if (k === 'Escape') t.blur(); return; }
      if ((k === ' ' || k === 'Enter') && t.closest && t.closest('button,a,.flip')) return;
      if (k === 'Enter' && t.closest && t.closest('.photo')) { const ph = t.closest('.photo'); ph.classList.toggle('cap-on'); ph.setAttribute('aria-expanded', ph.classList.contains('cap-on')); return; }
      if (st.reading && !['l', 'L', 'Escape'].includes(k)) { if (['s', 'S', 'r', 'R', 'g', 'G', '?'].includes(k)) { } else return; }
      switch (k) {
        case 'ArrowRight': case 'PageDown': case ' ': e.preventDefault(); next(); break;
        case 'ArrowLeft': case 'PageUp': e.preventDefault(); prev(); break;
        case 'Home': e.preventDefault(); goTo(0, 0); break;
        case 'End': e.preventDefault(); goTo(st.slides.length - 1, 0); break;
        case 's': case 'S': toc(); break;
        case 'r': case 'R': reperes(); break;
        case 'g': case 'G': glossary(); break;
        case 'n': case 'N': notes(); break;
        case 'f': case 'F': toggleFull(); break;
        case 'b': case 'B': case '.': $('#blackout').classList.add('on'); break;
        case 'l': case 'L': setReading(!st.reading); break;
        case '?': case 'h': case 'H': help(); break;
      }
    });
    let sx = null;
    $('#viewport').addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    $('#viewport').addEventListener('touchend', e => { if (sx == null || st.reading) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60 && !e.target.closest('input,.chart')) (dx < 0 ? next : prev)(); sx = null; });



    const wake = () => { $('#toolbar').classList.remove('hide'); clearTimeout(st.idle); st.idle = setTimeout(() => { if (!$('#toolbar').matches(':hover') && !$('#toolbar').contains(document.activeElement)) $('#toolbar').classList.add('hide'); }, 2400); };
    document.addEventListener('mousemove', wake); document.addEventListener('fullscreenchange', wake);
    $('#toolbar').addEventListener('focusin', wake);
    wake();
  }
  async function toggleFull() {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); } catch (e) { }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(build));
  else (document.fonts ? document.fonts.ready : Promise.resolve()).then(build);
})();
window.addEventListener("beforeprint",()=>document.querySelectorAll("[data-student-quiz]").forEach(g=>Deck.revealChoices(g.id)));
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));


  const PJ = window.PJ = {

    zoom(id, z = 1.25) {
      const box = typeof id === 'string' ? document.getElementById(id) : id;
      if (!box) return null;
      box.innerHTML = '';
      box.classList.add('p-zoom');
      const w = box.clientWidth || parseFloat(box.style.width) || 800, h = box.clientHeight || parseFloat(box.style.height) || 450;
      const inner = document.createElement('div');
      inner.className = 'p-zin';
      inner.style.width = (w / z) + 'px'; inner.style.height = (h / z) + 'px'; inner.style.transform = `scale(${z})`;
      box.appendChild(inner);
      return inner;
    },

    scenes(id, draw, last = 99) {
      let cur = null;
      Deck.on(id, {
        enter(el, ctx) { cur = ctx.reading || ctx.print ? last : Math.min(ctx.step || 0, last); draw(cur, !(ctx.reading || ctx.print)); },
        step(el, n, o) { n = Math.min(n, last); if (o.jump && n === cur) return; cur = n; draw(n, !o.jump); }
      });
    },

    atStep(id, n, box, draw) {
      Deck.on(id, {
        enter(el, ctx) { const b = document.getElementById(box); b.innerHTML = ''; if ((ctx.step || 0) >= n || ctx.reading || ctx.print) draw(!(ctx.reading || ctx.print)); },
        step(el, s, o) { const b = document.getElementById(box); if (s >= n && !b.firstChild) draw(!o.jump); if (s < n) b.innerHTML = ''; }
      });
    }
  };


  const SIGN = /([−+×÷≈=]) (?=[\d(−+])/g;

  function signs(root, full) {
    if (!root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest('script,style,code,kbd,pre') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      let t = n.nodeValue.replace(SIGN, '$1\u202F');
      if (full) t = t.replace(/ ([;:?!»])/g, '\u202F$1').replace(/« /g, '«\u202F').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202F')
        .replace(/(\d) (?=(%|€|ans?\b|heures?\b|points?\b|min\b|h\b))/g, '$1\u00A0');
      if (t !== n.nodeValue) n.nodeValue = t;
    }
  }
  PJ.signs = signs;
  if (document.body && document.body.classList.contains('proj')) {
    document.addEventListener('deck:enter', function first() { document.removeEventListener('deck:enter', first); signs($('#stage')); });
    document.addEventListener('deck:change', () => signs($('#stage .slide.is-active')));
  }

  })();
(function () {
  'use strict';
  const D = window.DATA, R = window.REPERES, CH = window.Charts, PJ = window.PJ;
  const A = D.articles;
  const { fmt } = CH;
  const NB = ' ';
  const CHO = '#7F2E27';
  const byId = id => document.getElementById(id);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const k = (kind, html) => `<span class="k-${kind}">${html}</span>`;
  const anim = ctx => !(ctx && (ctx.reading || ctx.print));

  function typo(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let nd = w.nextNode(); nd; nd = w.nextNode()) {
      const t = nd.nodeValue.replace(/ ([;:?!»])/g, ' $1').replace(/« /g, '« ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ')
        .replace(/(\d) (?=(%|€|ans?\b|heures?\b|points?\b|h\b))/g, '$1 ');
      if (t !== nd.nodeValue) nd.nodeValue = t;
    }
  }
  const put = (id, html) => { const e = typeof id === 'string' ? byId(id) : id; if (e) { e.innerHTML = html; typo(e); } };
  const sgnPct = (v, d = 0) => Math.abs(v) < 0.5 * Math.pow(10, -d) ? '0' + NB + '%' : (v > 0 ? '+' : '−') + NB + fmt(Math.abs(v), d) + NB + '%';
  const seg = (svg, x1, y1, x2, y2, attrs) => CH.el('line', Object.assign({ x1, y1, x2, y2 }, attrs), svg);
  const halo = (svg, sel = 'text') => svg.querySelectorAll(sel).forEach(t => { t.style.paintOrder = 'stroke'; t.style.stroke = '#FFFFFF'; t.style.strokeWidth = '5px'; t.style.strokeLinejoin = 'round'; });
  const trim = v => `T${Math.min(4, Math.floor((v - Math.floor(v)) * 4) + 1)} ${Math.floor(v)}`;

  const T = (svg, x, y, s, o = {}) => CH.txt(svg, x, y, s, o.cls || '', Object.assign({ 'text-anchor': o.anchor || 'start', fill: o.fill || '#000000',
    style: `font:${o.weight || 600} ${o.size || 24}px var(--sans);font-variant-numeric:tabular-nums lining-nums` }, o.attrs || {}));

  function legend(box, items, o = {}) {
    const d = document.createElement('div'); d.className = 'pj-chleg';
    if (o.gap != null) d.style.gap = `8px ${o.gap}px`;
    d.innerHTML = items.map(([name, color]) => `<span><i style="background:${color}"></i>${name}</span>`).join('');
    box.appendChild(d);
    return d;
  }

  function drawPath(path, dur = 1.2) {
    const L = path.getTotalLength();
    path.style.strokeDasharray = L; path.style.strokeDashoffset = L;
    path.getBoundingClientRect();
    path.style.transition = `stroke-dashoffset ${dur}s ease-out`;
    path.style.strokeDashoffset = 0;
  }

  function grid(box, cols, rows, shape, o = {}) {
    box.innerHTML = '';
    const W = box.clientWidth || parseFloat(box.style.width), H = box.clientHeight || parseFloat(box.style.height);
    const svg = CH.el('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': o.aria || '' }, box);
    const cw = W / cols, rh = H / rows;
    return Array.from({ length: cols * rows }, (_, i) => {
      const c = o.byColumn ? Math.floor(i / rows) : i % cols, r = o.byColumn ? i % rows : Math.floor(i / cols);
      const cx = c * cw + cw / 2, cy = r * rh + rh / 2;
      if (shape === 'circle') return CH.el('circle', { cx, cy, r: Math.min(cw, rh) * 0.38 }, svg);
      const sz = Math.min(cw, rh) - 6;
      return CH.el('rect', { x: cx - sz / 2, y: cy - sz / 2, width: sz, height: sz, rx: 3 }, svg);
    });
  }


  const EB = D.emploi_branches, EBY = EB.annees;
  Deck.on('couverture', {
    enter(el, ctx) {
      const box = PJ.zoom('pj-cover', 1.2);
      CH.line(box, { height: box.clientHeight, animate: anim(ctx), duration: 2.4, stagger: 0.3, ends: true, starts: true, hover: false,
        x: { min: 1949, max: 2025, ticks: [1949, 1970, 1990, 2010, 2025] },
        y: { min: 0, max: 35, ticks: [0, 10, 20, 30] },
        yTitle: 'Personnes en emploi, millions',
        series: [{ name: 'Emploi total', color: 'amber', data: EBY.map((y, i) => [y, EB.total[i]]), endLabel: 'emploi total', format: v => fmt(v, 1) },
                 { name: 'Agriculture', color: 'olive', data: EBY.map((y, i) => [y, EB.A5_AZ[i]]), endLabel: 'agriculture', format: v => fmt(v, 1), endDy: -18 }] });
    }
  });



  const DOT = { e: '#B45309', u: CHO, h: '#CFC7BA', i: '#CFC7BA', n: '#EDE9E0' };
  const nE = Math.round(R.taux_emploi), nU = Math.round(R.chomeurs_pop), nI = 100 - nE - nU, nH = Math.round(R.halo_pop);
  const kindOf = i => (i < nE ? 'e' : i < nE + nU ? 'u' : i < nE + nU + nH ? 'h' : 'i');
  function paintDot(ci, kind, o = {}) {
    ci.setAttribute('fill', o.neutral ? DOT.n : DOT[kind]);
    ci.setAttribute('stroke', o.neutral ? '#CFC7BA' : kind === 'h' ? CHO : 'none');
    ci.setAttribute('stroke-width', kind === 'h' && !o.neutral ? 3.5 : 1.5);
    ci.setAttribute('stroke-dasharray', kind === 'h' && !o.neutral ? '6 4' : '');
    ci.style.opacity = o.dim ? 0.3 : 1;
  }
  const legItem = (c, txt, ring) => `<span><i style="background:${c};${ring ? `box-shadow:inset 0 0 0 3px ${CHO}` : ''}"></i><span>${txt}</span></span>`;
  PJ.scenes('cent', st => {
    const dots = grid(byId('pj-dots'), 10, 10, 'circle', { aria: 'Cent personnes de 15 à 64 ans' });
    dots.forEach((ci, i) => paintDot(ci, kindOf(i), { neutral: st < 1 }));
    put('pj-dots-leg', st < 1 ? legItem(DOT.n, '100 personnes de 15 à 64 ans')
      : legItem(DOT.e, `<b>${nE}</b> en emploi`) + legItem(DOT.u, `<b>${nU}</b> au chômage`) + legItem(DOT.i, `<b>${nI}</b> inactifs, dont <b>${nH}</b> dans le halo (cerclés)`));
  }, 1);

  PJ.scenes('halo', st => {
    const dots = grid(byId('pj-dots2'), 10, 10, 'circle', { aria: 'Cent personnes de 15 à 64 ans : le halo du chômage' });
    dots.forEach((ci, i) => {
      let kind = kindOf(i);
      const moved = st >= 1 && i === nE + nU - 1;
      if (moved) kind = 'h';
      paintDot(ci, kind, { dim: kind === 'i' });
      if (moved) { ci.setAttribute('stroke-width', 5); ci.setAttribute('stroke-dasharray', ''); }
    });
  }, 2);



  const A5 = [['A5_AZ', 'Agriculture', '#5C6B1A', '#fff'], ['A5_BE', 'Industrie', '#4F5F6B', '#fff'], ['A5_FZ', 'Construction', '#8A9BA8', '#000000'],
              ['A5_GU', 'Services marchands', '#001F5F', '#fff'], ['A5_OQ', 'Services non marchands', '#2E7D5B', '#fff']];
  PJ.atStep('structure', 1, 'pj-st', animate => {
    const box = PJ.zoom('pj-st', 1.2), PB = D.parts_branches, years = Object.keys(PB);
    const fr = CH.frame(box, { height: box.clientHeight - 48 }), svg = fr.svg, Wd = fr.Wd, Ht = fr.Ht;
    const m = { l: 74, r: 104, t: 50, b: 6 }, rowH = (Ht - m.t - m.b) / years.length, h = rowH * 0.6;
    const X = v => m.l + v / 100 * (Wd - m.l - m.r);
    CH.txt(svg, m.l, 22, 'Part de chaque secteur dans l\'emploi, %', 'ch-ytitle', { 'text-anchor': 'start' });
    CH.txt(svg, Wd - 4, 22, 'Emploi total', 'ch-ytitle', { 'text-anchor': 'end' });
    years.forEach((yr, i) => {
      const y = m.t + rowH * i + (rowH - h) / 2;
      CH.txt(svg, m.l - 14, y + h / 2 + 7, yr, 'ch-lab', { 'text-anchor': 'end', fill: '#000000' });
      let acc = 0;
      A5.forEach(([key, , color, ink], j) => {
        const v = PB[yr][key], x0 = X(acc), w = X(acc + v) - x0;
        CH.el('rect', { x: x0, y, width: Math.max(0, w - 2), height: h, fill: color, class: animate ? 'ch-bar anim-x' : '', style: `animation-delay:${0.15 * i + 0.08 * j}s` }, svg);
        const lab = fmt(v, 0) + NB + '%';
        if (w > lab.length * 19 * 0.56 + 10) CH.txt(svg, x0 + w / 2 - 1, y + h / 2 + 7, lab, 'ch-val' + (animate ? ' ch-fade' : ''), { 'text-anchor': 'middle', fill: ink, style: `animation-delay:${(0.15 * i + 0.08 * j + 0.5).toFixed(2)}s` });
        acc += v;
      });
      const tot = EB.total[EBY.indexOf(+yr)];
      CH.txt(svg, Wd - 4, y + h / 2 + 7, fmt(tot, 1) + NB + 'M', 'ch-val', { 'text-anchor': 'end', fill: CH.darken('amber') });
    });
    const lg = legend(box, A5.map(a => [a[1], a[2]]), { gap: 14 });
    lg.style.fontSize = '19px';
  });


  const PD = [
    { e: 0, lab: 'La demande ne réagit pas au prix (le coton vers 1995)' },
    { e: 0.5, lab: 'La demande réagit un peu' },
    { e: 1, lab: 'La quantité double quand le prix est divisé par deux' },
    { e: 2.1, lab: 'La demande réagit beaucoup (le coton vers 1810)' }
  ];
  const Lpd = e => 100 * Math.pow(2, e - 1);
  function pdChart(st, animate) {
    const box = PJ.zoom('pj-pd-chart', 1.2);
    const fr = CH.frame(box, { height: box.clientHeight }), svg = fr.svg, Wd = fr.Wd, Ht = fr.Ht;
    const m = { l: 62, r: 34, t: 58, b: 76 }, xmax = 2.5, ymax = 300;
    const X = v => m.l + v / xmax * (Wd - m.l - m.r), Y = v => Ht - m.b - v / ymax * (Ht - m.t - m.b);
    seg(svg, m.l, Ht - m.b, m.l, m.t - 22, { class: 'ch-axis', 'marker-end': fr.arrow });
    seg(svg, m.l, Y(0), Wd - m.r + 18, Y(0), { class: 'ch-axis', 'marker-end': fr.arrow });
    [0, 100, 200, 300].forEach(v => { seg(svg, m.l - 7, Y(v), m.l, Y(v), { class: 'ch-tickmark' }); CH.txt(svg, m.l - 12, Y(v) + 6.5, fmt(v, 0), 'ch-tick ch-num', { 'text-anchor': 'end' }); });
    [0, 0.5, 1, 1.5, 2, 2.5].forEach(v => { seg(svg, X(v), Y(0), X(v), Y(0) + 7, { class: 'ch-tickmark' }); CH.txt(svg, X(v), Y(0) + 28, fmt(v, 1), 'ch-tick ch-num', { 'text-anchor': 'middle' }); });
    CH.txt(svg, m.l - 10, m.t - 34, 'Emploi du secteur (avant = 100)', 'ch-ytitle', { 'text-anchor': 'start' });
    CH.txt(svg, Wd - m.r, Ht - 8, 'Élasticité-prix de la demande ε', 'ch-xtitle', { 'text-anchor': 'end' });
    seg(svg, m.l, Y(100), Wd - m.r, Y(100), { stroke: '#8A9BA8', 'stroke-width': 2, 'stroke-dasharray': '6 6' });
    if (st >= 4) {
      const d = Array.from({ length: 101 }, (_, i) => { const e = i * xmax / 100; return `${i ? 'L' : 'M'}${X(e).toFixed(1)},${Y(Lpd(e)).toFixed(1)}`; }).join('');
      const path = CH.el('path', { d, fill: 'none', stroke: '#B45309', 'stroke-width': 4 }, svg);
      if (animate) drawPath(path, 1.4);
    }
    PD.forEach((p, i) => {
      if (i > Math.min(st, 3)) return;
      const cur = i === st, x = X(p.e), y = Y(Lpd(p.e));
      CH.el('circle', { cx: x, cy: y, r: cur ? 11 : 8, fill: cur ? '#B45309' : '#F0C98A', stroke: cur ? CH.darken('amber') : 'none', 'stroke-width': 3, class: cur && animate ? 'ch-pop' : '' }, svg);
      CH.txt(svg, x + 12, y + 30, fmt(Lpd(p.e), 0), 'ch-val', { 'text-anchor': 'start', fill: CH.darken('amber') });
    });
    halo(svg, 'text.ch-val');
  }
  function pdCard(st) {
    const card = byId('pj-pd-card');
    if (st >= 4) {
      put(card, `<div class="p-col" style="gap:26px"><div><span class="p-scen">La règle</span></div>
        <p class="p-stmt">ε < 1 : l'emploi du secteur ${k('pop', 'baisse')}.<br>ε > 1 : il ${k('pop', 'augmente')}.</p>
        <p class="p-sub">Quand ε > 1, la baisse du prix attire tant d'acheteurs que la production augmente plus vite que la productivité : c'est l'effet de taille du marché.</p></div>`);
      return;
    }
    const p = PD[st], q = Math.pow(2, p.e), l = q / 2;
    put(card, `<div class="p-col" style="gap:22px">
      <div><span class="p-scen"><span class="n">Scénario ${st + 1} sur 4</span>ε = ${fmt(p.e, p.e % 1 ? 1 : 0)}</span></div>
      <p class="p-sub">${p.lab}</p>
      <div class="pj-calc">
        <div><span class="l">Prix</span><span class="v">${k('prix', '÷' + NB + '2')}</span></div>
        <div><span class="l">Quantité demandée, × 2<sup>ε</sup></span><span class="v">${k('vol', '×' + NB + fmt(q, 2))}</span></div>
        <div><span class="l">Emploi = quantité ÷ productivité</span><span class="v">${k('pop', '×' + NB + fmt(l, 2))}</span></div>
      </div>
      <div class="p-num md">${k('pop', sgnPct(100 * (l - 1), 0))}</div></div>`);
  }
  PJ.scenes('prix-scen', (st, animate) => { pdChart(st, animate); pdCard(st); }, 4);


  const OA_ROWS = [['croissance avec l\'IA', 'Pourraient croître avec l\'IA', '#2E7D5B'], ['risque d\'automatisation plus élevé', 'Risque d’automatisation plus élevé', '#9B1C31'],
                   ['réorganisation', 'Réorganisation, pression sur l’emploi', '#8A9BA8'], ['changement moins immédiat', 'Changement moins immédiat', '#CFC7BA']];
  PJ.atStep('openai-q', 1, 'pj-oa-chart', animate => {
    const O = A.openai2026_emplois, box = PJ.zoom('pj-oa-chart', 1.25);
    CH.hbars(box, { height: box.clientHeight, animate, max: 50, yTitle: 'Part des emplois américains, %', format: v => fmt(v, 0) + NB + '%',
      data: OA_ROWS.map(([key, lab, color], i) => ({ label: lab, value: O[key], color, bold: i === 0 })) });
  });



  PJ.atStep('salaire-bls', 1, 'pj-sa-chart', animate => {
    const L = D.labsh_bls, last = L[L.length - 1][0], box = PJ.zoom('pj-sa-chart', 1.2);
    const res = CH.line(box, { height: box.clientHeight, animate, duration: 2.2, ends: true, starts: true, hover: false,
      x: { min: 1947, max: last + 0.4, ticks: [1947, 1960, 1980, 2000, 2026], hoverFormat: trim },
      y: { min: 50, max: 70, ticks: [50, 55, 60, 65, 70] }, yTitle: 'Part du travail dans la production, %',
      refLines: [{ y: R.labsh_bls_moy_1947_1999, color: 'slate', dash: '6 6' }],
      series: [{ name: 'États-Unis', color: 'teal', data: L, format: v => fmt(v, 1) + NB + '%' }] });
    if (res && res.S) {
      const xr = res.S.X(last), yl = res.S.Y(R.labsh_bls_moy_1947_1999);
      CH.txt(res.svg, xr, yl - 32, `${fmt(R.labsh_bls_moy_1947_1999, 1)}${NB}% en moyenne`, 'ch-lab', { 'text-anchor': 'end', fill: '#5F707D' });
      CH.txt(res.svg, xr, yl - 10, 'de 1947 à 1999', 'ch-lab', { 'text-anchor': 'end', fill: '#5F707D' });
      halo(res.svg, 'text.ch-lab');
    }
  });


  const TKT = 0.55, TKE = 0.5, TKD = Math.pow(TKT, 1 - TKE);
  const TK_FX = [
    { label: 'Heures|gagnées', value: -100 * (1 - TKT), color: '#5C6B1A' },
    { label: 'Demande|accrue', value: 100 * (TKD - TKT), color: '#001F5F' },
    { label: 'Tâches|nouvelles', value: 10, color: '#2E7D5B' }
  ];
  function bridge(st, animate) {
    const box = PJ.zoom('pj-tk-chart', 1.2);
    const fr = CH.frame(box, { height: box.clientHeight }), svg = fr.svg, Wd = fr.Wd, Ht = fr.Ht;
    const m = { l: 62, r: 20, t: 56, b: 62 }, max = 120;
    const Y = v => m.t + (max - v) / max * (Ht - m.t - m.b);
    seg(svg, m.l, Ht - m.b, m.l, m.t - 22, { class: 'ch-axis', 'marker-end': fr.arrow });
    seg(svg, m.l, Y(0), Wd - m.r + 18, Y(0), { class: 'ch-axis', 'marker-end': fr.arrow });
    [0, 20, 40, 60, 80, 100, 120].forEach(v => { seg(svg, m.l - 7, Y(v), m.l, Y(v), { class: 'ch-tickmark' }); CH.txt(svg, m.l - 12, Y(v) + 6.5, fmt(v, 0), 'ch-tick ch-num', { 'text-anchor': 'end' }); });
    CH.txt(svg, m.l - 10, m.t - 34, 'Emploi de comptables (avant = 100)', 'ch-ytitle', { 'text-anchor': 'start' });
    const steps = [{ label: 'Avant', value: 100, total: true, color: '#B45309' }].concat(TK_FX.slice(0, st));
    let level = 100;
    TK_FX.slice(0, st).forEach(f => { level += f.value; });
    if (st >= 1) steps.push({ label: 'Après', value: level, total: true, color: '#B45309', after: true });
    const slots = 5, bw = (Wd - m.l - m.r) / slots, w = Math.min(104, bw * 0.58);
    let lv = 0;
    steps.forEach((s, i) => {
      const slot = s.after ? slots - 1 : i, x0 = m.l + bw * slot + (bw - w) / 2;
      const from = s.total ? 0 : lv, to = s.total ? s.value : lv + s.value;
      const ya = Y(Math.max(from, to)), yb = Y(Math.min(from, to));
      const isNew = animate && (i === st || s.after);
      CH.el('rect', { x: x0, y: ya, width: w, height: Math.max(2, yb - ya), fill: s.color, class: isNew ? 'ch-bar anim-y' + (to < from ? ' neg' : '') : '' }, svg);
      const lab = s.total ? fmt(s.value, 0) : (s.value > 0 ? '+' : '−') + NB + fmt(Math.abs(s.value), 0);
      CH.txt(svg, x0 + w / 2, to < from ? yb + 27 : ya - 11, lab, 'ch-val' + (isNew ? ' ch-fade' : ''), { 'text-anchor': 'middle', fill: CH.darken(s.color), style: isNew ? 'animation-delay:.35s' : '' });
      if (!s.after && i < steps.length - 1) {
        const nxt = steps[i + 1], nslot = nxt.after ? slots - 1 : i + 1;
        seg(svg, x0 + w, Y(to), m.l + bw * nslot + (bw - w) / 2, Y(to), { stroke: '#8A9BA8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' });
      }
      s.label.split('|').forEach((ln, j) => CH.txt(svg, x0 + w / 2, Ht - m.b + 26 + j * 21, ln, 'ch-tick', { 'text-anchor': 'middle' }));
      if (!s.total) lv = to; else lv = s.value;
    });
    halo(svg, 'text.ch-val');
  }
  PJ.scenes('taches-pont', bridge, 3);



  const PTF = '#6B3FA0', PTL = '#001F5F';
  const AC = key => A['acemoglu2024_' + key]['Acemoglu (2024)'];
  const DB_ROWS = [
    { who: 'Acemoglu (2024)', what: 'PGF, méthode des tâches', lo: AC('ptf_difficiles') / 10, hi: AC('ptf') / 10, pt: AC('ptf') / 10, color: PTF, lab: fmt(AC('ptf') / 10, 2) },
    { who: 'McKinsey (2023)', what: 'productivité du travail', lo: A.mckinsey2023_productivite.bas, hi: A.mckinsey2023_productivite.haut, color: PTL, lab: `${fmt(A.mckinsey2023_productivite.bas, 1)} à ${fmt(A.mckinsey2023_productivite.haut, 1)}` },
    { who: 'Aghion et Bunel (2024)', what: 'PGF, méthode des tâches', lo: A.aghionbunel2024_fourchette.bas, hi: A.aghionbunel2024_fourchette.haut, pt: A.aghionbunel2024_ptf['Aghion et Bunel (2024)'], color: PTF, lab: fmt(A.aghionbunel2024_ptf['Aghion et Bunel (2024)'], 2) },
    { who: 'Aghion et Bunel (2024)', what: 'analogie historique', lo: A.aghionbunel2024_analogie.bas, hi: A.aghionbunel2024_analogie.haut, color: PTL, lab: `${fmt(A.aghionbunel2024_analogie.bas, 1)} à ${fmt(A.aghionbunel2024_analogie.haut, 1)}` },
    { who: 'Goldman Sachs (2023)', what: 'adoption généralisée', pt: A.goldman2023_productivite['Goldman Sachs (2023)'], color: PTL, lab: fmt(A.goldman2023_productivite['Goldman Sachs (2023)'], 1) },
    { who: 'Informatique et internet', what: 'observé, États-Unis, 1995-2005', pt: R.us_prod_1995_2005 - R.us_prod_1973_1995, color: '#8A9BA8', ref: true, lab: '+' + NB + fmt(R.us_prod_1995_2005 - R.us_prod_1973_1995, 1) }
  ];
  PJ.atStep('debat', 1, 'pj-db-chart', animate => {
    const box = PJ.zoom('pj-db-chart', 1.15);
    const fr = CH.frame(box, { height: box.clientHeight - 44 }), svg = fr.svg, Wd = fr.Wd, Ht = fr.Ht;
    const m = { l: 262, r: 24, t: 50, b: 50 }, xmax = 1.8;
    const X = v => m.l + v / xmax * (Wd - m.l - m.r), rowH = (Ht - m.t - m.b) / DB_ROWS.length;
    CH.txt(svg, 4, 22, 'Gain de croissance annuelle de la productivité, en points', 'ch-ytitle', { 'text-anchor': 'start' });
    seg(svg, m.l, Ht - m.b, Wd - m.r + 14, Ht - m.b, { class: 'ch-axis', 'marker-end': fr.arrow });
    [0, 0.5, 1, 1.5].forEach(v => { seg(svg, X(v), Ht - m.b, X(v), Ht - m.b + 7, { class: 'ch-tickmark' }); CH.txt(svg, X(v), Ht - m.b + 29, fmt(v, 1), 'ch-tick ch-num', { 'text-anchor': 'middle' }); });
    const yRule = m.t + rowH * (DB_ROWS.length - 1) + 4;
    seg(svg, 4, yRule, Wd - m.r, yRule, { stroke: '#D9D2C5', 'stroke-width': 1 });
    DB_ROWS.forEach((r, i) => {
      const yc = m.t + rowH * i + rowH / 2 + 6, d = `animation-delay:${0.2 * i}s`;
      CH.txt(svg, m.l - 18, yc - 4, r.who, 'ch-lab', { 'text-anchor': 'end', fill: '#000000', style: 'font-weight:650' });
      CH.txt(svg, m.l - 18, yc + 19, r.what, 'ch-lab', { 'text-anchor': 'end', fill: '#3E4954', style: 'font-weight:500' });
      if (r.lo != null) CH.el('line', { x1: X(r.lo), x2: X(r.hi), y1: yc, y2: yc, stroke: r.color, 'stroke-width': 14, 'stroke-linecap': 'round', opacity: r.pt != null ? 0.35 : 1, class: animate ? 'ch-fade' : '', style: d }, svg);
      if (r.pt != null) CH.el('circle', { cx: X(r.pt), cy: yc, r: 10, fill: r.ref ? '#fff' : r.color, stroke: r.color, 'stroke-width': r.ref ? 3 : 0, class: animate ? 'ch-pop' : '', style: d }, svg);
      CH.txt(svg, X(Math.max(r.hi ?? 0, r.pt ?? 0)) + 16, yc + 7, r.lab, 'ch-val' + (animate ? ' ch-fade' : ''), { 'text-anchor': 'start', fill: CH.darken(r.color), style: d });
    });
    halo(svg, 'text');
    const lg = legend(box, [['Productivité globale des facteurs', PTF], ['Productivité du travail', PTL], ['Repère observé', '#8A9BA8']], { gap: 18 });
    lg.style.fontSize = '19.5px';
  });


  const MA0 = 60;
  function strip(box, a, nn) {
    box.innerHTML = '';
    const W = box.clientWidth || 1440, H = box.clientHeight || 170;
    const svg = CH.el('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Les tâches de l\'économie : machines et humains' }, box);
    const x0 = 4, x1 = W - 4, y = 46, h = 54, X = p => x0 + p / 100 * (x1 - x0);
    const parts = [[100 - MA0 - nn, '#5C6B1A', '#fff', 'machines'], [a, '#8D9A52', '#fff', 'IA'], [MA0 - a, '#2E7D5B', '#fff', 'humains'], [nn, '#9CC7BA', '#000000', 'nouvelles']];
    let acc = 0;
    parts.forEach(([w, fill, ink, lab]) => {
      if (w <= 0) return;
      CH.el('rect', { x: X(acc), y, width: Math.max(0, X(acc + w) - X(acc) - 3), height: h, fill, rx: 4 }, svg);
      const t = `${lab} ${fmt(w, 0)}${NB}%`, t2 = `${fmt(w, 0)}${NB}%`, room = X(acc + w) - X(acc);
      const tt = room > t.length * 24 * 0.56 + 14 ? t : room > t2.length * 24 * 0.56 + 14 ? t2 : '';
      if (tt) T(svg, (X(acc) + X(acc + w)) / 2, y + h / 2 + 8, tt, { anchor: 'middle', fill: ink });
      acc += w;
    });
    const mach = 100 - MA0 - nn + a, hum = MA0 - a + nn;
    const brace = (p0, p1, txt, color, above) => {
      const ya = above ? y - 8 : y + h + 8, yb = above ? ya - 9 : ya + 9;
      CH.el('path', { d: `M${X(p0) + 2},${ya} L${X(p0) + 2},${yb} L${X(p1) - 2},${yb} L${X(p1) - 2},${ya}`, fill: 'none', stroke: color, 'stroke-width': 2.5 }, svg);
      T(svg, (X(p0) + X(p1)) / 2, above ? yb - 9 : yb + 27, txt, { anchor: 'middle', fill: color, size: 24 });
    };
    brace(0, mach, `faites par des machines : ${fmt(mach, 0)}${NB}%`, '#4A5615', true);
    brace(mach, 100, `faites par des humains (part du travail) : ${fmt(hum, 0)}${NB}%`, '#245A43', false);
  }
  Deck.on('modele', { enter() { strip(byId('pj-ma0'), 0, 0); } });


  const MA_SC = [
    { name: 'IA « so-so »', desc: '10 % des tâches, 5 % d\'économie de coût', a: 10, c: 5, n: 0 },
    { name: 'IA efficace', desc: '10 % des tâches, 50 % d\'économie de coût', a: 10, c: 50, n: 0 },
    { name: 'IA et tâches nouvelles', desc: '10 % des tâches, 30 % d\'économie, 10 % de tâches nouvelles', a: 10, c: 30, n: 10 }
  ];
  const scenarios = MA_SC.map(sc => {
    const sL = MA0 - sc.a + sc.n, dy = sc.a * sc.c / 100, dw = (sL / MA0) * (1 + dy / 100) * 100 - 100;
    return {sc, sL, dy, dw};
  });
  window.CH05_SCENARIOS = scenarios.map(({sc, sL, dy, dw}) => [sc.name, sc.desc, sL + ' %', sgnPct(dy, 1), sgnPct(dw, 1)]);
  PJ.scenes('modele-scen', st => {
    const {sc, sL, dy, dw} = scenarios[Math.min(st, 2)];
    put('pj-ma-head', `<div style="display:flex;align-items:baseline;gap:20px;flex-wrap:wrap"><span class="p-scen"><span class="n">Scénario ${Math.min(st, 2) + 1} sur 3</span>${sc.name}</span><span class="p-txt">${sc.desc}</span></div>`);
    strip(byId('pj-ma'), sc.a, sc.n);
    put('pj-ma-res', `<div class="p-kpi"><div class="t">Part du travail</div><div class="v">${k('rev', fmt(sL, 0) + NB + '%')}</div><div class="s">60 − ${fmt(sc.a, 0)} + ${fmt(sc.n, 0)}</div></div>
      <div class="p-kpi"><div class="t">Production</div><div class="v">${k('vol', sgnPct(dy, 1))}</div><div class="s">${fmt(sc.a, 0)} % × ${fmt(sc.c, 0)} %</div></div>
      <div class="p-kpi"><div class="t">Revenu du travail</div><div class="v">${k('res', sgnPct(dw, 1))}</div><div class="s">${fmt(sL / 100, 2)} × ${fmt(1 + dy / 100, 3)} / 0,60</div></div>`);
  }, 3);


  const OL = '#5C6B1A', OL_W = '#C9CFA4', CELL = '#EDE9E0';
  const sq = c => `<i style="background:${c}"></i>`;
  Deck.on('hulten-q', {
    enter() {
      const cells = grid(byId('pj-gm-grid'), 20, 10, 'rect', { byColumn: true, aria: 'Deux cents tâches de l\'économie' });
      cells.forEach((q, i) => q.setAttribute('fill', i < 10 ? OL : CELL));
      put('pj-gm-leg', `<span>${sq(OL)}tâches touchées : 5 %</span><span>une case : 0,5 % des tâches</span>`);
    }
  });

  PJ.scenes('hulten-acemoglu', st => {
    const cells = grid(byId('pj-ac-grid'), 20, 10, 'rect', { byColumn: true, aria: 'Deux cents tâches de l\'économie' });
    const nEx = Math.round(AC('exposition') * 200), nT = Math.round(AC('exposition') * AC('adoption') * 200);
    cells.forEach((q, i) => q.setAttribute('fill', st >= 1 && i < nT ? OL : i < nEx ? OL_W : CELL));
    put('pj-ac-leg', `<span>${sq(OL_W)}exposées : 20 %</span>${st >= 1 ? `<span>${sq(OL)}rentables : 4,6 %</span>` : ''}<span>une case : 0,5 %</span>`);
  }, 4);


  const AR_K = [['productivite', 'Productivité', 'blue'], ['deplacement', 'Déplacement', 'olive'], ['reintegration', 'Réintégration', 'teal'], ['masse_salariale', 'Masse salariale par habitant', 'amber']];
  const arFmt = v => (v > 0 ? '+' : '') + fmt(v, Math.abs(v) >= 1 && Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? 1 : 2);
  function arPanel(id, per, animate) {
    const box = PJ.zoom(id, 1.15);
    CH.bars(box, { height: box.clientHeight, animate, y: { min: -1, max: 3, ticks: [-1, 0, 1, 2, 3] }, yTitle: per + ', % par an', format: arFmt,
      gap: 0.24, margin: { b: 16 }, data: AR_K.map(([key, , color]) => ({ label: '', value: A['ar2019_' + key][per], color })) });
  }
  PJ.scenes('ar2019', (st, animate) => {
    const l = byId('pj-ar-l'), r = byId('pj-ar-r'), leg = byId('pj-ar-leg');
    if (!l.firstChild) arPanel('pj-ar-l', '1947-1987', animate);
    if (st >= 1 && !r.firstChild) arPanel('pj-ar-r', '1987-2017', animate);
    if (st < 1) r.innerHTML = '';
    if (!leg.firstChild) legend(leg, AR_K.map(([, name, c]) => [name, CH.PAL[c]]), { gap: 22 });
  }, 3);
  Deck.on('ar2019', { leave() { byId('pj-ar-l').innerHTML = ''; byId('pj-ar-r').innerHTML = ''; } });



  Deck.on('exercice', {
    step(el, n) {
      if (n >= 1 && !window.PJ_SANS_MINUTEUR && !document.body.classList.contains('reading')) { const b = el.querySelector('[data-t=start]'); if (b) b.click(); }
    }
  });


  Deck.on('lectures', {
    enter() {
      const bc = byId('btn-credits'), bd = byId('btn-donnees');
      if (bc) bc.onclick = () => Deck.openPanel('Crédits', 'Images d\'illustration', '<p class="xsmall">Ces images illustrent le propos ; elles ne constituent pas des données.</p>' + Object.entries(window.CREDITS || {}).map(([key, c]) => `<p><b>${c.caption_fr || c.title}</b><br>${c.credit_fr || ''} · <a href="${c.source_page}" target="_blank" rel="noopener">source</a>, <a href="${c.license_url}" target="_blank" rel="noopener">${c.license}</a>${c.modifications ? '. ' + c.modifications : ''}</p>`).join(''));
      if (bd) bd.onclick = () => Deck.openPanel('Sources', 'Données du chapitre et millésimes', window.SOURCES_HTML || '');
    }
  });
})();
Deck.on('couverture',{enter(){},step(){},leave(){}});
Deck.on('ia-assistance',{enter(el,ctx){const box=document.getElementById('ia-assistance-chart'); Charts.bars(box,{height:470,animate:!(ctx&&(ctx.reading||ctx.print)),
    y:{min:0,max:130,ticks:[0,50,100]},yTitle:'Productivité, référence sans assistance = 100',format:v=>Charts.fmt(v,0),
    data:[{label:'Sans assistance',value:100,color:'#8A9BA8'},{label:'Avec assistance',value:115,color:'#001F5F'}]});
    const tip=document.createElement('div');tip.className='ch-tip';box.appendChild(tip);box.style.position='relative';
    const labels=['Référence normalisée sans assistance : 100','Effet moyen estimé de l’assistance : +15 %'];
    box.querySelectorAll('.ch-bar').forEach((bar,i)=>{
      bar.setAttribute('tabindex','0');bar.setAttribute('role','button');bar.setAttribute('aria-label',labels[i]);
      const show=()=>{const r=bar.getBBox();tip.textContent=labels[i];tip.style.left=(r.x+r.width/2)+'px';tip.style.top=Math.max(80,r.y)+'px';tip.classList.add('on');};
      bar.addEventListener('mouseenter',show);bar.addEventListener('focus',show);bar.addEventListener('click',show);
      bar.addEventListener('mouseleave',()=>tip.classList.remove('on'));bar.addEventListener('blur',()=>tip.classList.remove('on'));
    });
  }});