// Charts for Hearth Ledger: hand-drawn SVG, no library, no network.
// One job: turn numbers into a donut (spending by category) and bars
// (monthly income vs spending), as inline SVG strings.

export function donut(segments, size = 190, centerTop = '', centerBottom = '') {
  // segments: [{ label, value, color }] — values must sum to the total.
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const r = 62;
  const c = 2 * Math.PI * r;
  const cx = size / 2;
  const cy = size / 2;
  let offset = 0.25; // start at the top
  const arcs = segments.map((seg) => {
    const frac = seg.value / total;
    const dash = Math.max(frac * c - 2.5, 0.5);
    const gap = c - dash;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="26" stroke-dasharray="${dash.toFixed(1)} ${gap.toFixed(1)}" stroke-dashoffset="${(-offset * c).toFixed(1)}"/>`;
    offset += frac;
    return el;
  }).join('');
  return `<svg class="donut" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category donut chart">${arcs}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="#22302a">${centerTop}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5a6b62">${centerBottom}</text></svg>`;
}

export function monthBars(months, height = 190) {
  // months: [{ month, income, spent }] — grouped vertical bars.
  const w = 560;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent))) * 1.08;
  const plotH = height - 34;
  const groupW = w / months.length;
  const barW = Math.min(30, groupW / 3.4);
  const bars = months.map((m, i) => {
    const x = i * groupW + groupW / 2;
    const inH = (m.income / max) * plotH;
    const spH = (m.spent / max) * plotH;
    return `<g>
      <rect x="${(x - barW - 3).toFixed(1)}" y="${(plotH - inH).toFixed(1)}" width="${barW}" height="${inH.toFixed(1)}" rx="3" fill="#1f4d3a"><title>${m.month} income</title></rect>
      <rect x="${(x + 3).toFixed(1)}" y="${(plotH - spH).toFixed(1)}" width="${barW}" height="${spH.toFixed(1)}" rx="3" fill="#d98e32"><title>${m.month} spending</title></rect>
      <text x="${x.toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="12" fill="#5a6b62">${m.month.replace(' 2026', '')}</text>
    </g>`;
  }).join('');
  return `<svg width="100%" viewBox="0 0 ${w} ${height}" role="img" aria-label="Monthly income and spending bar chart">${bars}<line x1="0" y1="${plotH}" x2="${w}" y2="${plotH}" stroke="#e3dccb" stroke-width="1"/></svg>`;
}

export function hbar(value, max, color) {
  const w = Math.max(0, Math.min(100, (value / max) * 100));
  return `<div class="bar" role="img" aria-label="${Math.round(w)} percent"><i style="width:${w.toFixed(1)}%;background:${color}"></i></div>`;
}
