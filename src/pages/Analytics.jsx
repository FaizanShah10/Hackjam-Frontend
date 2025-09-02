import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { FaArrowLeftLong } from "react-icons/fa6";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

// ⚡ Bold saturated “game” palette (all readable with white text)
const PRESET_COLORS = [
  { name: "Neon Blue",  value: "#2563EB" }, // vivid blue
  { name: "Toxic Green", value: "#10B981" }, // emerald
  { name: "Arc Magenta", value: "#DB2777" }, // hot pink
  { name: "Electric Purple", value: "#7C3AED" }, // purple
  { name: "Cyber Cyan", value: "#06B6D4" }, // cyan
  { name: "Hyper Orange", value: "#F97316" }, // bright orange
];

// Generate 100%-opacity, high-saturation neighbors of a base color.
// Slight hue rotation + minor lightness steps (keeps things punchy).
function hexToHsl(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16) / 255;
  const g = parseInt(h.substring(2, 4), 16) / 255;
  const b = parseInt(h.substring(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let hDeg, s, l = (max + min) / 2;

  if (max === min) { hDeg = 0; s = 0; }
  else {
    const d = max - min;
    s = l > .5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: hDeg = (g - b) / d + (g < b ? 6 : 0); break;
      case g: hDeg = (b - r) / d + 2; break;
      case b: hDeg = (r - g) / d + 4; break;
    }
    hDeg *= 60;
  }
  return { h: hDeg, s: s * 100, l: l * 100 };
}
function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const c = (1 - Math.abs(2*l - 1)) * s;
  const x = c * (1 - Math.abs((h/60) % 2 - 1));
  const m = l - c/2;
  let [r,g,b] = [0,0,0];
  if (0 <= h && h < 60) [r,g,b] = [c,x,0];
  else if (60 <= h && h < 120) [r,g,b] = [x,c,0];
  else if (120 <= h && h < 180) [r,g,b] = [0,c,x];
  else if (180 <= h && h < 240) [r,g,b] = [0,x,c];
  else if (240 <= h && h < 300) [r,g,b] = [x,0,c];
  else [r,g,b] = [c,0,x];
  const toHex = v => Math.round((v + m) * 255).toString(16).padStart(2,"0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// 6 bold slices around the base hue (stays saturated, 100% opaque)
function makePunchyPalette(baseHex, n) {
  const { h, s } = hexToHsl(baseHex);
  const palette = [];
  for (let i = 0; i < n; i++) {
    const step = (i - Math.floor(n/2));
    const hue = (h + step * 12 + 360) % 360; // small hue offsets
    const light = 50 + (i - (n-1)/2) * 4;    // slight lightness spread
    const clampedL = Math.max(35, Math.min(62, light));
    const clampedS = Math.max(70, Math.min(95, s)); // keep it vivid
    palette.push(hslToHex(hue, clampedS, clampedL));
  }
  return palette;
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl bg-white/70 border border-slate-200 p-4 text-center shadow-sm">
      <div className="text-xs font-medium tracking-wide text-slate-600">{label}</div>
      <div className="text-2xl font-bold mt-1 text-slate-900">{value}</div>
    </div>
  );
}

export default function Analytics() {
  const { id } = useParams();
  const token = useMemo(() => localStorage.getItem("auth_token"), []);
  const [poll, setPoll] = useState(null);
  const [textResponses, setTextResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const navigate = useNavigate()

  // Controls
  const [chartType, setChartType] = useState("bar"); // 'bar' | 'pie'
  const [chartColor, setChartColor] = useState(PRESET_COLORS[0].value); // default preset
  const [showPercents, setShowPercents] = useState(true);

  const headers = useMemo(
    () => ({
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    }),
    [token]
  );

  const loadPoll = async () => {
    const pRes = await fetch(`${API_BASE}/polls/${id}`, { headers, credentials: "include" });
    const pData = await pRes.json();
    if (!pRes.ok) throw new Error(pData?.message || "Failed to load poll");
    setPoll(pData.poll);

    if (pData.poll?.type === "text") {
      try {
        const rRes = await fetch(`${API_BASE}/polls/${id}/responses?limit=50&page=1`, {
          headers,
          credentials: "include",
        });
        const rData = await rRes.json();
        if (rRes.ok) setTextResponses(rData.items || []);
      } catch {}
    } else {
      setTextResponses([]);
    }
  };

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        setErr("");
        await loadPoll();
      } catch (e) {
        setErr(e.message || "Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Live refresh every 3s
  useEffect(() => {
    if (!id) return;
    const t = setInterval(() => { loadPoll().catch(() => {}); }, 3000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, headers]);

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 space-y-4">
        <h2 className="text-xl font-semibold">Analytics</h2>
        <div className="rounded-xl bg-white p-6 text-slate-500 border">Loading…</div>
      </section>
    );
  }

  if (err || !poll) {
    return (
      <section className="max-w-7xl mx-auto px-4 space-y-4">
        <h2 className="text-xl font-semibold">Analytics</h2>
        <div className="rounded-xl bg-white p-6 text-red-600 border">{err || "Poll not found"}</div>
      </section>
    );
  }

  const created = new Date(poll.createdAt).toLocaleString();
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

  const palette = makePunchyPalette(chartColor, chartData.length);

  return (
    <section className="max-w-7xl mx-auto px-4 space-y-6">
      
      {/* Header */}
      <div
        className="rounded-2xl overflow-hidden border-[1px] border-zinc-400 shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${chartColor} 0%, rgba(255,255,255,0) 65%)`,
          backgroundColor: chartColor,
        }}
      >
        <button onClick={() => navigate("/creator-dashboard")} className="px-6 py-3 rounded-lg text-white flex items-center gap-3 cursor-pointer"
        style={{
          background: `linear-gradient(135deg, ${chartColor} 0%, rgba(255,255,255,0) 65%)`,
          backgroundColor: chartColor,
        }}
        >
          <FaArrowLeftLong />
          Back to Dashboard
        </button>
        <div className="p-6 sm:p-8 bg-white/60 backdrop-blur">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>

            {/* Controls */}
            {poll.type === "mcq" && (
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                  <button
                    className={`px-3 py-1.5 text-sm font-medium ${
                      chartType === "bar" ? "bg-slate-900 text-white" : "bg-white text-slate-700"
                    }`}
                    onClick={() => setChartType("bar")}
                    type="button"
                  >
                    Bar
                  </button>
                  <button
                    className={`px-3 py-1.5 text-sm font-medium ${
                      chartType === "pie" ? "bg-slate-900 text-white" : "bg-white text-slate-700"
                    }`}
                    onClick={() => setChartType("pie")}
                    type="button"
                  >
                    Pie
                  </button>
                </div>

                <label className="text-sm text-slate-700">Color</label>
                {/* Swatches (100% opacity) */}
                <div className="flex items-center gap-2">
                  {PRESET_COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setChartColor(c.value)}
                      title={c.name}
                      className={`h-8 w-8 rounded-lg border-1 border-zinc-400 transition-transform active:scale-95 ${
                        chartColor === c.value ? "border-slate-900" : "border-white/60 shadow"
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                  {/* Still keep a native picker for custom choices */}
                  <input
                    type="color"
                    value={chartColor}
                    onChange={(e) => setChartColor(e.target.value)}
                    className="h-8 w-10 p-0 border rounded cursor-pointer"
                    title="Pick custom color"
                  />
                </div>

                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={showPercents}
                    onChange={(e) => setShowPercents(e.target.checked)}
                  />
                  Show %
                </label>
              </div>
            )}
          </div>

          <div className="grid gap-4 grid-cols-2 md:grid-cols-4 mt-6">
            <Stat label="Responses" value={totalResponses} />
            <Stat label="Type" value={poll.type.toUpperCase()} />
            <Stat label="Status" value={poll.isLive ? "Live" : "Closed"} />
            <Stat label="Created" value={created} />
          </div>
        </div>
      </div>

      {/* Poll title card */}
      <div className="rounded-2xl bg-white border-[1px] border-zinc-400 shadow-lg p-6">
        <h3 className="font-semibold text-slate-900">{poll.pollTitle}</h3>
        {poll.description ? (
          <p className="text-slate-600 text-sm mt-1">{poll.description}</p>
        ) : null}
      </div>

      {/* Results */}
      {poll.type === "mcq" ? (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Compact Chart Card */}
          <div className="rounded-2xl bg-white border-[1px] border-zinc-400 shadow-xl p-5">
            <h4 className="font-semibold mb-3 text-slate-900">{poll.questionTitle}</h4>

            {totalResponses === 0 ? (
              <div className="text-sm text-slate-700">No responses yet.</div>
            ) : chartType === "bar" ? (
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip
                      formatter={(val, key) => [
                        `${val}${key === "count" && showPercents ? "" : ""}`,
                        key === "count" ? "Votes" : key,
                      ]}
                    />
                    <Bar
                      dataKey="count"
                      radius={[6, 6, 0, 0]}
                      animationDuration={500}
                    >
                      {chartData.map((_, i) => (
                        <Cell key={i} fill={palette[i]} /> // 100% opacity HEX
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="count"
                      nameKey="label"
                      cx="50%"
                      cy="50%"
                      outerRadius="80%"
                      label={({ name, value, percent }) =>
                        `${name || ""}: ${value}${
                          showPercents ? ` (${Math.round((percent || 0) * 100)}%)` : ""
                        }`
                      }
                      animationDuration={500}
                    >
                      {chartData.map((_, i) => (
                        <Cell key={i} fill={palette[i]} /> // 100% opacity HEX
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => [`${val}`, "Votes"]} />
                    <Legend verticalAlign="bottom" height={24} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* “WhatsApp-like” Breakdown */}
          <div className="rounded-2xl bg-white border-[1px] border-zinc-400 shadow-xl p-5">
            <h4 className="font-semibold mb-3 text-slate-900">Breakdown</h4>
            {totalResponses === 0 ? (
              <div className="text-sm text-slate-700">No responses yet.</div>
            ) : (
              <div className="space-y-3">
                {chartData.map((row, idx) => (
                  <div key={idx} className="w-full">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <div className="truncate text-slate-900">{row.label}</div>
                      <div className="text-slate-500">
                        {row.count}
                        {showPercents ? <> · {row.pct}%</> : null}
                      </div>
                    </div>
                    <div className="w-full bg-slate-200/70 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-3 rounded-full transition-all"
                        style={{ width: `${row.pct}%`, backgroundColor: palette[idx] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-white border-[1px] border-zinc-400 shadow-lg p-6">
          <h4 className="font-semibold mb-3 text-slate-900">{poll.questionTitle}</h4>
          {totalResponses === 0 ? (
            <div className="text-sm text-slate-600">No responses yet.</div>
          ) : textResponses.length ? (
            <ul className="space-y-2 max-h-96 overflow-auto pr-2">
              {textResponses.map((r) => (
                <li key={r.id} className="p-3 rounded bg-slate-100 text-sm">
                  {r.text}
                  <span className="block text-[11px] text-slate-500 mt-1">
                    {new Date(r.createdAt).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-sm text-slate-600">
              Responses recorded, but couldn’t fetch text items.
            </div>
          )}
        </div>
      )}
    </section>
  );
}
