import React, { useEffect, useMemo, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

function StatCard({ title, value }) {
  return (
    <div className="card p-6">
      <h3 className="font-semibold text-black">{title}</h3>
      <p className="text-3xl font-bold mt-2 text-black">{value}</p>
    </div>
  );
}

function timeAgoSafe(dateLike) {
  try {
    const d = new Date(dateLike);
    const s = Math.floor((Date.now() - d.getTime()) / 1000);
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    const dd = Math.floor(h / 24);
    if (dd < 7) return `${dd}d ago`;
    return d.toLocaleDateString();
  } catch {
    return "";
  }
}

export default function Overview({ navigate }) {
  const token = useMemo(() => localStorage.getItem("auth_token"), []);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [data, setData] = useState({
    totalPolls: 0,
    livePolls: 0,
    closedPolls: 0,
    totalResponses: 0,
    recentPolls: [],
  });

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setErr("");
        const res = await fetch(`${API_BASE}/polls/creator/overview`, {
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          credentials: "include",
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json?.message || "Failed to load overview");
        setData(json);
      } catch (e) {
        setErr(e.message || "Failed to load overview");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  if (loading) {
    return (
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="card p-6 text-slate-500">Loading…</div>
      </section>
    );
  }

  if (err) {
    return (
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="card p-6">
          <div className="text-red-600 text-sm">{err}</div>
          <button
            className="btn-primary mt-3"
            onClick={() => location.reload()}
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  const { totalPolls, livePolls, closedPolls, totalResponses, recentPolls } = data;

  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Total Polls" value={totalPolls} />
      <StatCard title="Live Polls" value={livePolls} />
      <StatCard title="Closed Polls" value={closedPolls} />
      <StatCard title="Total Responses" value={totalResponses} />

      <div className="card p-6 xl:col-span-2">
        <h3 className="font-semibold text-black mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button className="btn-primary cursor-pointer" onClick={() => navigate("create")}>
            Create Poll
          </button>
          {/* <button className="btn-primary cursor-pointer" onClick={() => navigate("analytics")}>
            View Analytics
          </button> */}
        </div>
      </div>

      <div className="card p-6 xl:col-span-2">
        <h3 className="font-semibold text-black mb-3">Recent Polls</h3>
        {recentPolls.length === 0 ? (
          <p className="text-black">No polls yet.</p>
        ) : (
          <ul className="space-y-2 text-slate-800">
            {recentPolls.map((p) => (
              <li key={p.id} className="flex items-center justify-between">
                <span className="truncate">{p.title}</span>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2 py-0.5 rounded text-xs ${
                      p.isLive ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {p.isLive ? "Live" : "Closed"}
                  </span>
                  <span className="text-xs text-slate-500">{timeAgoSafe(p.createdAt)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
