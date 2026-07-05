import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiCheck, HiPlay } from "react-icons/hi";
import { ArrowRight } from "lucide-react";

function AnimatedVotes({ target = 247 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(start + (target - start) * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [target]);

  return <span aria-live="polite">{count}</span>;
}

function PollBar({ label, pct, color, delay = 0 }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-600">{label}</span>
        <span className="font-semibold text-[#0F172A]">{pct}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${color} hero-progress-bar`}
          style={{ "--target-width": `${pct}%`, animationDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}

function MiniGraph() {
  return (
    <svg viewBox="0 0 80 32" className="h-8 w-full" aria-hidden="true">
      <polyline
        points="0,28 12,22 24,24 36,14 48,16 60,8 72,10 80,4"
        fill="none"
        stroke="url(#graphGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hero-graph-line"
      />
      <defs>
        <linearGradient id="graphGrad" x1="0" y1="0" x2="80" y2="0">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MiniPieChart() {
  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
      <circle cx="18" cy="18" r="14" fill="#E2E8F0" />
      <circle
        cx="18"
        cy="18"
        r="14"
        fill="transparent"
        stroke="#2563EB"
        strokeWidth="8"
        strokeDasharray="55 100"
        transform="rotate(-90 18 18)"
      />
      <circle
        cx="18"
        cy="18"
        r="14"
        fill="transparent"
        stroke="#7C3AED"
        strokeWidth="8"
        strokeDasharray="30 100"
        strokeDashoffset="-55"
        transform="rotate(-90 18 18)"
      />
    </svg>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none" aria-hidden="true">
      {/* Main dashboard card */}
      <div className="hero-float hero-float-main relative z-10 rounded-3xl border border-white/80 bg-white/90 p-6 shadow-2xl shadow-blue-900/10 backdrop-blur-sm md:p-7">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-40" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#22C55E]">Live Poll</span>
          </div>
          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#2563EB]">Code: 482916</span>
        </div>

        <p className="mb-5 text-base font-semibold text-[#0F172A] md:text-lg">
          Should Fridays become remote?
        </p>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Poll Results</p>
        <div className="space-y-3">
          <PollBar label="Yes, fully remote" pct={68} color="bg-gradient-to-r from-[#2563EB] to-[#4F46E5]" delay={200} />
          <PollBar label="Hybrid only" pct={21} color="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED]" delay={400} />
          <PollBar label="Keep in-office" pct={11} color="bg-slate-300" delay={600} />
        </div>

        <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
          <span className="text-sm text-slate-500">Responses</span>
          <span className="text-sm font-bold text-[#0F172A]">
            <AnimatedVotes /> Live Votes
          </span>
        </div>
      </div>

      {/* Floating card — participants */}
      <div className="hero-float hero-float-1 absolute -right-2 top-0 z-20 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-xl shadow-blue-900/10 backdrop-blur-md md:-right-6 md:top-2">
        <p className="text-xs font-medium text-slate-500">Participants</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
          <span className="text-sm font-bold text-[#0F172A]">+18 joined</span>
        </div>
      </div>

      {/* Floating card — live activity */}
      <div className="hero-float hero-float-2 absolute -left-4 bottom-16 z-20 w-44 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-xl shadow-blue-900/10 backdrop-blur-md md:-left-8 md:bottom-20 md:w-48">
        <p className="text-xs font-medium text-slate-500">Live Activity</p>
        <p className="mt-0.5 text-[11px] leading-snug text-slate-400">Responses arriving every second</p>
        <div className="mt-2">
          <MiniGraph />
        </div>
      </div>

      {/* Floating card — analytics */}
      <div className="hero-float hero-float-3 absolute -bottom-4 right-4 z-20 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-xl shadow-blue-900/10 backdrop-blur-md md:-bottom-6 md:right-0">
        <p className="mb-2 text-xs font-medium text-slate-500">Analytics</p>
        <div className="flex items-center gap-3">
          <MiniPieChart />
          <div className="space-y-1">
            <div className="flex items-end gap-0.5">
              {[40, 65, 35, 80, 55].map((h, i) => (
                <div
                  key={i}
                  className="w-1.5 rounded-sm bg-gradient-to-t from-[#2563EB] to-[#7C3AED] hero-bar-grow"
                  style={{ height: `${h * 0.22}px`, animationDelay: `${i * 80}ms` }}
                />
              ))}
            </div>
            <p className="text-[10px] font-semibold text-[#0F172A]">247 responses</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [code, setCode] = useState("");
  const nav = useNavigate();

  const join = () => {
    const c = code.trim();
    if (!c) return;
    nav(`/join/${encodeURIComponent(c)}`);
  };

  const onKey = (e) => {
    if (e.key === "Enter") join();
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[90vh] overflow-hidden bg-transparent pb-24 pt-28 md:pb-[100px] md:pt-[120px]"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#EEF2FF]" />
        <div className="hero-grid absolute inset-0 opacity-[0.35]" />
        <div className="absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-[#2563EB]/10 blur-3xl" />
        <div className="absolute -right-24 top-40 h-[380px] w-[380px] rounded-full bg-[#7C3AED]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[#4F46E5]/5 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.06),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8">
        {/* Join poll glass card */}
        <div
          id="join-poll"
          className="hero-fade-up mx-auto mb-12 max-w-2xl rounded-2xl border border-white/70 bg-white/60 p-4 shadow-lg shadow-blue-900/5 backdrop-blur-xl md:mb-16 md:p-5"
        >
          <label htmlFor="poll-code-input" className="mb-3 block text-center text-sm font-semibold text-[#0F172A]">
            Join Live Poll
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              id="poll-code-input"
              className="flex-1 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-3 text-center text-lg font-semibold tracking-[0.3em] text-[#0F172A] outline-none transition placeholder:tracking-normal placeholder:font-normal placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 sm:text-left"
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              aria-label="Enter 6-digit poll code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              onKeyDown={onKey}
            />
            <button
              type="button"
              onClick={join}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-4 py-4 font-semibold text-white text-xs shadow-md shadow-blue-500/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
            >
              Join Session
              <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true"><ArrowRight className="w-4 h-4" /></span>
            </button>
          </div>
        </div>

        {/* Two-column hero content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — copy */}
          <div className="hero-fade-up hero-fade-up-delay text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/60 bg-blue-50/80 px-4 py-1.5 text-sm font-medium text-[#2563EB]">
              <span aria-hidden="true">🚀</span>
              Live Polling Platform
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-bold leading-[1.08] tracking-tight text-[#0F172A] sm:text-5xl md:text-6xl lg:text-[4.25rem]"
            >
              Turn Every Audience Into{" "}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
                Active Participants
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[600px] text-lg leading-relaxed text-slate-600 md:text-xl lg:mx-0">
              Create live polls in seconds, share a simple 6-digit code, collect responses instantly,
              and visualize engagement through powerful real-time dashboards.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                to="/sign-up"
                className="hero-cta-primary inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/40 sm:w-auto"
              >
                Get Started Free
              </Link>
              <button
                type="button"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white/80 px-8 py-4 text-base font-semibold text-[#0F172A] backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:bg-white sm:w-auto"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 transition group-hover:bg-blue-50">
                  <HiPlay className="text-[#2563EB]" size={16} />
                </span>
                Watch Demo
              </button>
            </div>

            <ul className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start" aria-label="Product benefits">
              {["No participant sign-up", "Real-time analytics", "Free to start"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#22C55E]/15">
                    <HiCheck className="text-[#22C55E]" size={12} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — dashboard preview */}
          <div className="hero-fade-up hero-fade-up-delay-2 px-2 sm:px-4 lg:px-0">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
