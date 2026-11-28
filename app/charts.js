// Hand-drawn SVG charts. Every chart takes data from data.js and returns an
// SVG string; no library, no network. Colours follow the site's indigo +
// vermilion identity.

const INDIGO = '#1b2a5e';
const VERMILION = '#d9382b';
const SLATE = '#5a6478';
const GRID = '#e3e6ee';
const LIGHT_INDIGO = '#7a86b8';
const TEAL = '#2a7f6f';
const GOLD = '#c98a1b';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const stepRaw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(stepRaw)));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const start = Math.ceil(min / step) * step;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += step) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// A line chart for [year, value] pairs. opts: {width, height, colour,
// area (fill under the line), yLabel, dotLast}.
export function lineChart(series, opts = {}) {
  const W = opts.width || 720;
  const H = opts.height || 280;
  const padL = 56; const padR = 16; const padT = 18; const padB = 34;
  const xs = series.map((p) => p[0]);
  const ys = series.map((p) => p[1]);
  let minY = Math.min(...ys);
  let maxY = Math.max(...ys);
  const pad = (maxY - minY) * 0.15 || 1;
  minY -= pad; maxY += pad;
  const x0 = Math.min(...xs); const x1 = Math.max(...xs);
  const X = (x) => padL + ((x - x0) / (x1 - x0 || 1)) * (W - padL - padR);
  const Y = (y) => padT + (1 - (y - minY) / (maxY - minY)) * (H - padT - padB);
  const ticks = niceTicks(minY, maxY, 4);
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="line chart">`;
  for (const t of ticks) {
    out += `<line x1="${padL}" y1="${Y(t)}" x2="${W - padR}" y2="${Y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${fmtTick(t)}</text>`;
  }
  // X labels: first, last, and a few in between.
  const labelIdx = new Set([0, series.length - 1]);
  const step = Math.max(1, Math.floor(series.length / 5));
  for (let i = 0; i < series.length; i += step) labelIdx.add(i);
  for (const i of labelIdx) {
    out += `<text x="${X(series[i][0])}" y="${H - 10}" text-anchor="middle" font-size="11" fill="${SLATE}">${series[i][0]}</text>`;
  }
  const colour = opts.colour || INDIGO;
  // Optional vertical markers: [{x: year, label}] — dashed line + label.
  if (opts.markers) {
    // Stagger label rows so markers only a few years apart never overlap.
    let row = 0;
    for (const m of opts.markers) {
      if (m.x < x0 || m.x > x1) continue;
      out += `<line x1="${X(m.x)}" y1="${padT}" x2="${X(m.x)}" y2="${H - padB}" stroke="${VERMILION}" stroke-width="1" stroke-dasharray="4 3" stroke-opacity="0.7"/>`;
      out += `<text x="${X(m.x)}" y="${padT + 10 + row * 14}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${VERMILION}">${esc(m.label)}</text>`;
      row = 1 - row;
    }
  }
  if (opts.area) {
    const areaPath = series.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')
      + ` L${X(series[series.length - 1][0]).toFixed(1)},${H - padB} L${X(series[0][0]).toFixed(1)},${H - padB} Z`;
    out += `<path d="${areaPath}" fill="${colour}" fill-opacity="0.08"/>`;
  }
  const path = series.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
  out += `<path d="${path}" fill="none" stroke="${colour}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const p of series) {
    out += `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3" fill="#fff" stroke="${colour}" stroke-width="2"/>`;
  }
  const last = series[series.length - 1];
  out += `<text x="${X(last[0]) - 4}" y="${Y(last[1]) - 10}" text-anchor="end" font-size="13" font-weight="700" fill="${colour}">${fmtTick(last[1])}</text>`;
  if (opts.yLabel) {
    out += `<text x="${padL}" y="12" font-size="11" fill="${SLATE}">${esc(opts.yLabel)}</text>`;
  }
  out += '</svg>';
  return out;
}

// Grouped bars for two series sharing the same years (e.g. births vs deaths).
export function groupedBars(a, b, opts = {}) {
  const W = opts.width || 720;
  const H = opts.height || 280;
  const padL = 56; const padR = 16; const padT = 18; const padB = 34;
  const years = a.map((p) => p[0]);
  const maxV = Math.max(...a.map((p) => p[1]), ...b.map((p) => p[1]));
  const top = maxV * 1.12;
  const slot = (W - padL - padR) / years.length;
  const barW = Math.min(22, slot * 0.32);
  const Y = (v) => padT + (1 - v / top) * (H - padT - padB);
  const ticks = niceTicks(0, top, 4);
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="grouped bar chart">`;
  for (const t of ticks) {
    out += `<line x1="${padL}" y1="${Y(t)}" x2="${W - padR}" y2="${Y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${fmtTick(t)}</text>`;
  }
  years.forEach((year, i) => {
    const cx = padL + slot * (i + 0.5);
    out += `<rect x="${(cx - barW - 2).toFixed(1)}" y="${Y(a[i][1]).toFixed(1)}" width="${barW}" height="${(H - padB - Y(a[i][1])).toFixed(1)}" rx="2" fill="${opts.colourA || INDIGO}"/>`;
    out += `<rect x="${(cx + 2).toFixed(1)}" y="${Y(b[i][1]).toFixed(1)}" width="${barW}" height="${(H - padB - Y(b[i][1])).toFixed(1)}" rx="2" fill="${opts.colourB || VERMILION}"/>`;
    out += `<text x="${cx.toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="${SLATE}">${year}</text>`;
  });
  out += '</svg>';
  return out;
}

// A donut chart for [{label, value}]; the centre shows the total label.
export function donut(parts, opts = {}) {
  const size = opts.size || 240;
  const cx = size / 2; const cy = size / 2;
  const r = size / 2 - 14; const inner = r * 0.62;
  const total = parts.reduce((s, p) => s + p.value, 0);
  const colours = opts.colours || [INDIGO, VERMILION, TEAL, GOLD, LIGHT_INDIGO, '#8a6d3b'];
  let out = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="donut chart">`;
  let angle = -Math.PI / 2;
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const a0 = angle; const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0); const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1); const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1); const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0); const yi0 = cy + inner * Math.sin(a0);
    out += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${colours[i % colours.length]}"/>`;
  });
  if (opts.centre) {
    out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="${INDIGO}">${esc(opts.centre)}</text>`;
    if (opts.centreSub) {
      out += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${SLATE}">${esc(opts.centreSub)}</text>`;
    }
  }
  out += '</svg>';
  return out;
}

// Population pyramid: mirrored horizontal bars per age group, male left
// (indigo), female right (vermilion). Groups are rows; youngest at the bottom.
export function pyramid(groups, opts = {}) {
  const W = opts.width || 720;
  const rowH = opts.rowHeight || 24;
  const padT = 8; const padB = 26;
  const H = padT + padB + groups.length * rowH;
  const mid = W / 2;
  const maxV = Math.max(...groups.map((g) => Math.max(g.male, g.female)));
  const scale = (mid - 70) / (maxV * 1.05);
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="population pyramid">`;
  // Centre line.
  out += `<line x1="${mid}" y1="${padT}" x2="${mid}" y2="${H - padB}" stroke="${GRID}" stroke-width="1"/>`;
  out += `<text x="${mid - 70}" y="${padT + 4}" font-size="11" font-weight="700" fill="${INDIGO}">Male</text>`;
  out += `<text x="${mid + 70}" y="${padT + 4}" font-size="11" font-weight="700" fill="${VERMILION}">Female</text>`;
  const rows = [...groups].reverse();
  rows.forEach((g, i) => {
    const y = padT + 14 + i * rowH;
    const mw = g.male * scale;
    const fw = g.female * scale;
    out += `<rect x="${(mid - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="${rowH - 5}" rx="2" fill="${INDIGO}"/>`;
    out += `<rect x="${mid}" y="${y}" width="${fw.toFixed(1)}" height="${rowH - 5}" rx="2" fill="${VERMILION}"/>`;
    out += `<text x="${mid}" y="${y + rowH / 2 - 1}" text-anchor="middle" font-size="10.5" fill="#fff" font-weight="600">${esc(g.group)}</text>`;
    if (i % 4 === 3 || i === rows.length - 1) {
      out += `<text x="${mid - mw - 5}" y="${y + rowH / 2 - 1}" text-anchor="end" font-size="10" fill="${SLATE}">${g.male.toFixed(2)}</text>`;
      out += `<text x="${mid + fw + 5}" y="${y + rowH / 2 - 1}" font-size="10" fill="${SLATE}">${g.female.toFixed(2)}</text>`;
    }
  });
  out += `<text x="${mid}" y="${H - 6}" text-anchor="middle" font-size="11" fill="${SLATE}">millions of people, 2024 · oldest at top</text>`;
  out += '</svg>';
  return out;
}

// Small horizontal bar list for comparisons: [{label, value, max}].
export function hbars(rows, opts = {}) {
  const W = opts.width || 560;
  const rowH = 34;
  const H = rows.length * rowH + 8;
  const maxV = Math.max(...rows.map((r) => r.value));
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="bar comparison">`;
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    const w = Math.max(2, ((r.value / maxV) * (W - 190)).toFixed(1));
    out += `<text x="0" y="${y + 15}" font-size="12" fill="${INDIGO}">${esc(r.label)}</text>`;
    out += `<rect x="150" y="${y}" width="${w}" height="20" rx="3" fill="${r.colour || INDIGO}"/>`;
    out += `<text x="${158 + Number(w)}" y="${y + 15}" font-size="12" font-weight="700" fill="${INDIGO}">${esc(r.display)}</text>`;
  });
  out += '</svg>';
  return out;
}

export { INDIGO, VERMILION, SLATE, TEAL, GOLD };
