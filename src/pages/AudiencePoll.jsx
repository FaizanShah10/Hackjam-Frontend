// pages/AudiencePoll.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

function Bar({ label, count, pct }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-sm mb-1">
        <div className="truncate">{label}</div>
        <div className="text-slate-500">
          {count} · {pct}%
        </div>
      </div>
      <div className="w-full bg-slate-200/50 rounded-full h-3 overflow-hidden">
        <div
          className="h-3 rounded-full bg-[#2F5E93] transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function AudiencePoll() {
  const { code } = useParams();
  const [loading, setLoading] = useState(true);
  const [poll, setPoll] = useState(null);
  const [error, setError] = useState("");
  const [picked, setPicked] = useState(null);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // live summary
  const [summary, setSummary] = useState(null);

  // simple email check (kept lightweight)
  const isValidEmail = (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || "").trim());

  // fetch poll by code
  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(
          `${API_BASE}/polls/code/${encodeURIComponent(code)}`,
          { credentials: "include" }
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.message || "Invalid code");
        setPoll(data.poll);
      } catch (e) {
        const msg = e.message || "Failed to load poll";
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [code]);

  // poll summary every 3s (only if poll exists and is live and submitted OR you want always-on)
  useEffect(() => {
    if (!poll || !poll.isLive) return;
    let t;
    const fetchSummary = async () => {
      try {
        const res = await fetch(`${API_BASE}/polls/${poll.id}/summary`, {
          credentials: "include",
        });
        const data = await res.json();
        if (res.ok) setSummary(data);
      } catch {
        /* ignore polling errors */
      }
    };
    if (submitted || poll.type === "text") {
      fetchSummary();
      t = setInterval(fetchSummary, 3000);
    }
    return () => clearInterval(t);
  }, [poll, submitted]);

  const submit = async () => {
    if (!poll?.isLive) {
      toast.info("This poll is not live right now.");
      return;
    }
    if (!name.trim() || !email.trim()) {
      toast.warning("Please enter your name and email.");
      return;
    }
    if (!isValidEmail(email)) {
      toast.warning("Please enter a valid email address.");
      return;
    }
    if (poll.type === "mcq" && (picked === null || picked === undefined)) {
      toast.warning("Please select an option.");
      return;
    }
    if (poll.type === "text" && !(text || "").trim()) {
      toast.warning("Please type your response.");
      return;
    }

    try {
      setSubmitting(true);
      const body =
        poll.type === "mcq"
          ? {
              optionIndex: picked,
              name: name.trim(),
              email: email.trim(),
            }
          : {
              text: (text || "").trim(),
              name: name.trim(),
              email: email.trim(),
            };

      const res = await fetch(
        `${API_BASE}/polls/${encodeURIComponent(code)}/responses`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(body),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to submit");
      setSubmitted(true);
      toast.success("Thanks! Your response has been recorded.");
    } catch (e) {
      toast.error(e.message || "Failed to submit");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="max-w-2xl mx-auto p-6 card">Loading…</div>;
  }
  if (error) {
    return (
      <>
        <div className="max-w-2xl mx-auto p-6 card text-red-600">{error}</div>
        <ToastContainer position="top-right" newestOnTop />
      </>
    );
  }
  if (!poll) {
    return (
      <>
        <div className="max-w-2xl mx-auto p-6 card">Poll not found.</div>
        <ToastContainer position="top-right" newestOnTop />
      </>
    );
  }

  return (
    <>
    <div className="w-[100vw] h-[100vh] flex items-center justify-center bg-slate-300">
      <div className="max-w-2xl mx-auto p-6">
      {/* Remove this ToastContainer if you already have a global one */}
      <ToastContainer position="top-right" newestOnTop />

      <div className="card p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{poll.pollTitle}</h2>
          <span
            className={`px-2 py-0.5 rounded text-xs ${
              poll.isLive
                ? "bg-emerald-100 text-emerald-700"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {poll.isLive ? "Live" : "Closed"}
          </span>
        </div>
        {poll.description && (
          <p className="text-slate-500 mt-1">{poll.description}</p>
        )}

        <div className="mt-4">
          <h4 className="font-semibold">{poll.questionTitle}</h4>

          {!submitted && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm mb-1">Your Name</label>
                <input
                  className="input text-sm"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Your Email</label>
                <input
                  className="input text-sm"
                  type="email"
                  placeholder="Enter your correct Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* MCQ */}
          {poll.type === "mcq" && !submitted && (
            <div className="mt-3 space-y-2">
              {poll.options.map((opt, i) => (
                <label
                  key={i}
                  className="flex items-center gap-3 p-3 rounded border cursor-pointer hover:bg-slate-50"
                >
                  <input
                    type="radio"
                    name="opt"
                    checked={picked === i}
                    onChange={() => setPicked(i)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
              <div className="flex justify-end mt-3">
                <button
                  className="btn-primary cursor-pointer disabled:opacity-60"
                  onClick={submit}
                  disabled={submitting}
                >
                  {submitting ? "Submitting…" : "Submit"}
                </button>
              </div>
            </div>
          )}

          {/* Text */}
          {poll.type === "text" && !submitted && (
            <div className="mt-3 space-y-2">
              <textarea
                className="input min-h-28"
                placeholder="Type your response…"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="flex justify-end mt-1">
                <button
                  className="btn-primary cursor-pointer disabled:opacity-60"
                  onClick={submit}
                  disabled={submitting}
                >
                  {submitting ? "Submitting…" : "Submit"}
                </button>
              </div>
            </div>
          )}

          {/* Thank you / results */}
          {submitted && (
            <div className="mt-4 p-4 rounded bg-emerald-50 text-emerald-800">
              Thanks! Your response has been recorded.
            </div>
          )}

          {/* Live results */}
          {poll.type === "mcq" && summary && (
            <div className="mt-6 space-y-3">
              {poll.options.map((opt, idx) => {
                const count = summary.counts?.[idx] ?? 0;
                const total = summary.total ?? 0;
                const pct = total ? Math.round((count * 100) / total) : 0;
                return <Bar key={idx} label={opt} count={count} pct={pct} />;
              })}
              {!summary.total && (
                <div className="text-sm text-slate-500">No responses yet.</div>
              )}
            </div>
          )}

          {poll.type === "text" && summary && (
            <div className="mt-6 text-sm text-slate-600">
              Total responses: {summary.total ?? 0}
              {/* You can add a paginated preview of texts with GET /polls/:id/responses */}
            </div>
          )}
        </div>
      </div>
    </div>

    </div>
    
    </>
    
  );
}
