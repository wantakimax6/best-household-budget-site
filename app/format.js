// Money and date formatting for Hearth Ledger. One job: turn numbers and
// ISO dates into the exact strings the pages show, everywhere the same way.
export function fmtMoney(n) {
  const v = Number(n) || 0;
  const abs = Math.abs(v);
  const body = abs % 1 === 0
    ? abs.toLocaleString('en-US')
    : abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (v < 0 ? '-$' : '$') + body;
}

export function fmtSigned(n) {
  const v = Number(n) || 0;
  return (v < 0 ? '-' : '+') + fmtMoney(Math.abs(v));
}

export function fmtDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function fmtDateLong(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

export function monthName(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function todayIso() {
  return '2026-11-28';
}

export function pct(numerator, denominator) {
  if (!denominator) return 0;
  return Math.round((numerator / denominator) * 100);
}
