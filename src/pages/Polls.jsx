import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PollCard from "../components/PollCard.jsx";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function Polls({navigate}) {
  const nav = useNavigate();
  const token = useMemo(() => localStorage.getItem("auth_token"), []);
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const headers = useMemo(
    () => ({
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    }),
    [token]
  );

  const fetchPolls = useCallback(async () => {
    try {
      setLoading(true);
      setErr("");
      const res = await fetch(`${API_BASE}/polls`, {
        headers,
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to load polls");
      setPolls(
        (data.polls || []).map((p) => ({
          id: String(p._id),
          title: p.pollTitle,
          question: p.questionTitle,
          description: p.description,
          type: p.type,
          options: p.options || [],
          isLive: !!p.isLive,
          code: p.code,
          createdAt: p.createdAt,
          _raw: p,
        }))
      );
    } catch (e) {
      setErr(e.message || "Failed to load polls");
    } finally {
      setLoading(false);
    }
  }, [headers]);

  useEffect(() => {
    fetchPolls();
  }, [fetchPolls]);

  const open = (poll) => nav(`analytics/${poll.id}`);

  const start = async (poll) => {
    // local optimistic update
    setPolls((prev) => prev.map((p) => (p.id === poll.id ? { ...p, isLive: true } : p)));
    try {
      const res = await fetch(`${API_BASE}/polls/${poll.id}/live`, {
        method: "PATCH",
        headers,
        credentials: "include",
        body: JSON.stringify({ isLive: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to start poll");
    } catch (e) {
      // rollback
      setPolls((prev) => prev.map((p) => (p.id === poll.id ? { ...p, isLive: false } : p)));
      alert(e.message || "Failed to start poll");
    }
  };

  const close = async (poll) => {
    setPolls((prev) => prev.map((p) => (p.id === poll.id ? { ...p, isLive: false } : p)));
    try {
      const res = await fetch(`${API_BASE}/polls/${poll.id}/live`, {
        method: "PATCH",
        headers,
        credentials: "include",
        body: JSON.stringify({ isLive: false }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to close poll");
    } catch (e) {
      setPolls((prev) => prev.map((p) => (p.id === poll.id ? { ...p, isLive: true } : p)));
      alert(e.message || "Failed to close poll");
    }
  };

  // Optimistic delete handlers
  const handleDeleted = (id) => {
    setPolls((prev) => prev.filter((p) => p.id !== id));
  };
  const handleDeleteFailed = (pollObj) => {
    setPolls((prev) => [pollObj, ...prev]);
  };

  if (loading) {
    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-black">My Polls</h2>
          <button className="btn-primary cursor-pointer" disabled>
            New Poll
          </button>
        </div>
        <div className="card p-4 text-black">Loading…</div>
      </section>
    );
  }

  if (err) {
    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-black">My Polls</h2>
          <button className="btn-primary cursor-pointer" onClick={() => navigate("create")}>
            New Poll
          </button>
        </div>
        <div className="card p-4 text-red-600 text-sm">
          {err} <button className="underline ml-2" onClick={fetchPolls}>Retry</button>
        </div>
      </section>
    );
  }

  if (polls.length === 0) {
    return (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-black">My Polls</h2>
          <button className="btn-primary cursor-pointer" onClick={() => navigate("create")}>
            New Poll
          </button>
        </div>
        <div className="card p-6 text-black">No polls yet. Create your first poll.</div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">My Polls</h2>
        <button className="btn-primary cursor-pointer" onClick={() => navigate("create")}>
          New Poll
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {polls.map((p) => (
          <PollCard
            key={p.id}
            poll={p}
            onOpen={open}
            onStart={start}
            onClose={close}
            onDeleted={handleDeleted}        // optimistic remove
            onDeleteFailed={handleDeleteFailed} // rollback if server fails
          />
        ))}
      </div>
    </section>
  );
}
