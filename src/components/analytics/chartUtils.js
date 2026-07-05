export const PRESET_COLORS = [
  { name: "Blue", value: "#2563EB" },
  { name: "Slate", value: "#64748B" },
  { name: "Gray", value: "#94A3B8" },
  { name: "Dark", value: "#475569" },
  { name: "Light", value: "#CBD5E1" },
  { name: "Navy", value: "#1E40AF" },
];

function hexToHsl(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16) / 255;
  const g = parseInt(h.substring(2, 4), 16) / 255;
  const b = parseInt(h.substring(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let hDeg;
  let s;
  const l = (max + min) / 2;

  if (max === min) {
    hDeg = 0;
    s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        hDeg = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        hDeg = (b - r) / d + 2;
        break;
      default:
        hDeg = (r - g) / d + 4;
        break;
    }
    hDeg *= 60;
  }
  return { h: hDeg, s: s * 100, l: l * 100 };
}

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function makePunchyPalette(baseHex, n) {
  const { h, s } = hexToHsl(baseHex);
  const palette = [];
  for (let i = 0; i < n; i++) {
    const step = i - Math.floor(n / 2);
    const hue = (h + step * 12 + 360) % 360;
    const light = 50 + (i - (n - 1) / 2) * 4;
    const clampedL = Math.max(35, Math.min(62, light));
    const clampedS = Math.max(70, Math.min(95, s));
    palette.push(hslToHex(hue, clampedS, clampedL));
  }
  return palette;
}

export function buildChartData(poll) {
  const totalResponses =
    typeof poll.totalResponses === "number"
      ? poll.totalResponses
      : Array.isArray(poll.optionCounts)
        ? poll.optionCounts.reduce((a, b) => a + (b || 0), 0)
        : 0;

  const counts =
    Array.isArray(poll.optionCounts) &&
    poll.optionCounts.length === (poll.options?.length || 0)
      ? poll.optionCounts
      : Array(poll.options?.length || 0).fill(0);

  const chartData = (poll.options || []).map((label, i) => ({
    label,
    count: counts[i] ?? 0,
    pct: totalResponses > 0 ? Math.round(((counts[i] || 0) * 100) / totalResponses) : 0,
  }));

  return { totalResponses, chartData };
}

export function formatRelativeTime(dateLike) {
  try {
    const d = new Date(dateLike);
    const s = Math.floor((Date.now() - d.getTime()) / 1000);
    if (s < 5) return "just now";
    if (s < 60) return `${s} sec ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m} min ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} hr ago`;
    return d.toLocaleDateString();
  } catch {
    return "";
  }
}

export function formatCreated(dateLike) {
  try {
    const d = new Date(dateLike);
    const now = new Date();
    const diff = now - d;
    if (diff < 86400000) return "Today";
    if (diff < 172800000) return "Yesterday";
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  } catch {
    return "—";
  }
}

export function computeInsights(chartData, totalResponses) {
  if (!chartData.length || totalResponses === 0) {
    return {
      leading: null,
      mostSelected: null,
      leastSelected: null,
      completionRate: 0,
      participationRate: 0,
    };
  }
  const sorted = [...chartData].sort((a, b) => b.count - a.count);
  const leading = sorted[0];
  const least = sorted[sorted.length - 1];
  return {
    leading,
    mostSelected: leading,
    leastSelected: least,
    completionRate: leading?.pct || 0,
    participationRate: Math.min(100, Math.round((totalResponses / Math.max(totalResponses + 5, 1)) * 100)),
  };
}

export function exportChartCsv(chartData, pollTitle) {
  const header = "Option,Votes,Percentage\n";
  const rows = chartData.map((r) => `"${r.label}",${r.count},${r.pct}%`).join("\n");
  const blob = new Blob([header + rows], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${(pollTitle || "poll").replace(/\s+/g, "-").toLowerCase()}-analytics.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
