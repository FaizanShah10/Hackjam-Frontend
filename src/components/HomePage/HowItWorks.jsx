import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  HiChartBar,
  HiCheck,
  HiClipboardCopy,
  HiLightningBolt,
  HiPlusCircle,
  HiShare,
  HiUsers,
} from "react-icons/hi";

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function PollEditorPreview({ active }) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm">
      <div className="mb-2 h-6 rounded-md bg-slate-100 px-2 text-[10px] leading-6 text-slate-500">
        Should Fridays become remote?
      </div>
      {["Yes, fully remote", "Hybrid only", "Keep in-office"].map((opt, i) => (
        <div
          key={opt}
          className={`mb-1.5 flex items-center gap-2 rounded-lg border px-2 py-1.5 text-[10px] text-slate-600 transition-all duration-500 ${
            active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
          }`}
          style={{ transitionDelay: `${200 + i * 100}ms` }}
        >
          <span className="h-2.5 w-2.5 rounded-full border border-slate-300" />
          {opt}
        </div>
      ))}
      <button
        type="button"
        className={`mt-2 w-full rounded-lg bg-gradient-to-r from-[#2563EB] to-[#4F46E5] py-1.5 text-[10px] font-semibold text-white transition-all duration-500 ${
          active ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        style={{ transitionDelay: "550ms" }}
      >
        Publish Poll
      </button>
    </div>
  );
}

function ShareCodePreview({ active }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm">
      <div className="flex-1">
        <p className="text-[10px] font-medium text-slate-500">Session Code</p>
        <p
          className={`mt-1 font-mono text-2xl font-bold tracking-[0.2em] text-[#0F172A] transition-all duration-700 ${
            active ? "opacity-100" : "opacity-0"
          }`}
        >
          483921
        </p>
        <button
          type="button"
          className={`mt-2 inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600 transition-all duration-500 ${
            active ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          <HiClipboardCopy size={12} />
          Copy
        </button>
      </div>
      <div
        className={`timeline-qr-pulse flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-[#2563EB]/30 bg-blue-50 transition-all duration-500 ${
          active ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
        style={{ transitionDelay: "450ms" }}
      >
        <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#2563EB]/70" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" />
          <rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" />
          <rect x="3" y="14" width="7" height="7" rx="1" fill="currentColor" />
          <rect x="14" y="14" width="3" height="3" fill="currentColor" />
          <rect x="18" y="14" width="3" height="3" fill="currentColor" />
          <rect x="14" y="18" width="3" height="3" fill="currentColor" />
          <rect x="18" y="18" width="3" height="3" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

function JoinMobilePreview({ active }) {
  return (
    <div className="mx-auto w-[140px] rounded-[18px] border-[3px] border-slate-800 bg-slate-800 p-1 shadow-lg">
      <div className="rounded-[14px] bg-white p-3">
        <p className="text-center text-[9px] font-semibold text-[#0F172A]">Join Session</p>
        <label className="mt-2 block text-[8px] text-slate-500">Enter Session Code</label>
        <div
          className={`mt-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1.5 text-center font-mono text-sm font-bold tracking-widest text-[#2563EB] transition-all duration-500 ${
            active ? "opacity-100" : "opacity-0"
          }`}
        >
          483921
        </div>
        <button
          type="button"
          className="mt-2 w-full rounded-md bg-[#2563EB] py-1 text-[9px] font-semibold text-white"
        >
          Join
        </button>
        <div
          className={`mt-2 flex items-center justify-center gap-1 text-[8px] font-medium text-[#22C55E] transition-all duration-500 ${
            active ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          <HiCheck size={10} />
          Connected!
        </div>
      </div>
    </div>
  );
}

function LiveResultsPreview({ active }) {
  const bars = [
    { label: "Yes", pct: 68 },
    { label: "Hybrid", pct: 21 },
    { label: "No", pct: 11 },
  ];

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold text-[#0F172A]">Live Results</span>
        <span className="flex items-center gap-1 text-[9px] font-bold text-[#22C55E]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22C55E]" />
          {active ? "247" : "0"} votes
        </span>
      </div>
      <div className="space-y-1.5">
        {bars.map(({ label, pct }, i) => (
          <div key={label}>
            <div className="flex justify-between text-[8px] text-slate-500">
              <span>{label}</span>
              <span>{pct}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] ${active ? "hero-progress-bar" : ""}`}
                style={{ "--target-width": `${pct}%`, animationDelay: `${i * 150}ms` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-center gap-2">
        <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#E2E8F0" />
          <circle
            cx="16"
            cy="16"
            r="12"
            fill="transparent"
            stroke="#2563EB"
            strokeWidth="6"
            strokeDasharray="50 100"
            transform="rotate(-90 16 16)"
            className={active ? "timeline-pie-draw" : ""}
          />
        </svg>
        <span className="text-[9px] text-slate-500">+12 reactions</span>
      </div>
    </div>
  );
}

function AnalyticsDashboardPreview({ active }) {
  return (
    <div className="hero-float rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold text-[#0F172A]">Performance</span>
        <button
          type="button"
          className={`rounded-md bg-slate-100 px-2 py-0.5 text-[8px] font-medium text-slate-600 transition-all duration-500 ${
            active ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "500ms" }}
        >
          Export Report
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-blue-50 p-2 text-center">
          <p className="text-[8px] text-slate-500">Participation</p>
          <p className="text-sm font-bold text-[#2563EB]">94%</p>
        </div>
        <div className="rounded-lg bg-violet-50 p-2 text-center">
          <p className="text-[8px] text-slate-500">Avg. Response</p>
          <p className="text-sm font-bold text-[#7C3AED]">2.4s</p>
        </div>
      </div>
      <p className="mt-2 text-[8px] font-medium text-slate-500">Top Responses</p>
      <div className="mt-1 space-y-1">
        {["Yes, fully remote — 68%", "Hybrid only — 21%"].map((row, i) => (
          <div
            key={row}
            className={`rounded bg-slate-50 px-2 py-1 text-[8px] text-slate-600 transition-all duration-500 ${
              active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
            }`}
            style={{ transitionDelay: `${250 + i * 120}ms` }}
          >
            {row}
          </div>
        ))}
      </div>
    </div>
  );
}

const PREVIEWS = {
  create: PollEditorPreview,
  share: ShareCodePreview,
  join: JoinMobilePreview,
  live: LiveResultsPreview,
  analyze: AnalyticsDashboardPreview,
};

const steps = [
  {
    id: "create",
    number: "01",
    icon: HiPlusCircle,
    title: "Create Your Poll",
    description:
      "Create multiple-choice polls, quizzes, surveys, or opinion questions in seconds using the intuitive dashboard.",
    gradient: "from-[#2563EB] to-[#4F46E5]",
  },
  {
    id: "share",
    number: "02",
    icon: HiShare,
    title: "Share Your Session Code",
    description:
      "PollFusion instantly generates a unique 6-digit session code that participants can use from any device.",
    gradient: "from-[#4F46E5] to-[#7C3AED]",
  },
  {
    id: "join",
    number: "03",
    icon: HiUsers,
    title: "Participants Join Instantly",
    description:
      "Participants simply enter the session code—no registration, downloads, or accounts required.",
    gradient: "from-[#2563EB] to-[#7C3AED]",
  },
  {
    id: "live",
    number: "04",
    icon: HiLightningBolt,
    title: "Watch Responses Live",
    description:
      "Votes appear instantly with animated charts, response counters, and live audience engagement.",
    gradient: "from-[#4F46E5] to-[#2563EB]",
  },
  {
    id: "analyze",
    number: "05",
    icon: HiChartBar,
    title: "Analyze Performance",
    description:
      "Review engagement statistics, participation rates, and response trends through a powerful analytics dashboard.",
    gradient: "from-[#7C3AED] to-[#4F46E5]",
  },
];

function TimelineStep({ step, index, active, isLast, layout }) {
  const Preview = PREVIEWS[step.id];
  const Icon = step.icon;
  const isVertical = layout === "vertical";

  return (
    <article
      className={`timeline-step relative flex flex-col transition-all duration-700 ${
        active ? "timeline-step-visible translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${isVertical ? "pl-14 sm:pl-16" : ""}`}
      style={{ transitionDelay: `${index * 120}ms` }}
      aria-labelledby={`step-title-${step.id}`}
    >
      {isVertical && (
        <>
          <div
            className={`absolute left-0 top-6 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${step.gradient} text-xs font-bold text-white shadow-md shadow-blue-500/20`}
            aria-hidden="true"
          >
            {index + 1}
          </div>
          {!isLast && (
            <div
              className={`absolute left-[18px] top-[60px] h-[calc(100%-28px)] w-0.5 bg-gradient-to-b from-[#2563EB]/40 to-[#7C3AED]/20 ${
                active ? "timeline-line-vertical" : "opacity-30"
              }`}
              aria-hidden="true"
            />
          )}
        </>
      )}

      {layout === "horizontal" && !isLast && (
        <div
          className={`absolute left-[calc(50%+28px)] top-7 hidden h-0.5 w-[calc(100%-56px)] xl:block ${
            active ? "timeline-line-horizontal" : "bg-slate-200"
          }`}
          aria-hidden="true"
        />
      )}

      <div className="group relative flex flex-col rounded-[20px] border border-slate-200/80 bg-white p-5 shadow-[0_4px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2563EB]/30 hover:shadow-[0_16px_32px_rgba(37,99,235,0.1)]">
        <div className="mb-4 flex items-center gap-3">
          <div
            className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${step.gradient} text-white shadow-lg shadow-blue-500/25`}
          >
            <Icon size={22} aria-hidden="true" />
            {!isVertical && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#2563EB] shadow-sm">
                {index + 1}
              </span>
            )}
          </div>
          {isVertical && (
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Step {step.number}
            </span>
          )}
        </div>

        <h3 id={`step-title-${step.id}`} className="text-base font-bold text-[#0F172A]">
          {step.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">{step.description}</p>

        <div className="mt-4">
          <Preview active={active} />
        </div>
      </div>
    </article>
  );
}

const calloutStats = [
  { emoji: "⚡", text: "Join in under 10 seconds" },
  { emoji: "👥", text: "Unlimited participants" },
  { emoji: "📊", text: "Real-time analytics" },
];

export default function HowItWorks() {
  const [sectionRef, sectionVisible] = useInView();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-transparent py-[120px]"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.05),transparent_65%)]" />
        <div className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-[#2563EB]/8 blur-3xl" />
        <div className="absolute -right-24 bottom-1/4 h-64 w-64 rounded-full bg-[#7C3AED]/8 blur-3xl" />
      </div>

      <div ref={sectionRef} className="relative mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/60 bg-blue-50/80 px-4 py-1.5 text-sm font-medium text-[#2563EB]">
            <span aria-hidden="true">⚡</span>
            How It Works
          </div>

          <h2
            id="how-it-works-heading"
            className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl md:text-[48px] md:leading-[1.15]"
          >
            Go From Poll Creation to Live Results in Minutes
          </h2>

          <p className="mx-auto mt-5 max-w-[700px] text-lg leading-relaxed text-slate-600">
            Whether you&apos;re teaching a classroom, hosting an event, or leading a company meeting,
            PollFusion makes audience participation effortless with just a few simple steps.
          </p>
        </div>

        {/* Desktop horizontal timeline */}
        <div
          className="mt-16 hidden gap-5 xl:grid xl:grid-cols-5"
          role="list"
          aria-label="PollFusion workflow steps"
        >
          {steps.map((step, i) => (
            <div key={step.id} role="listitem">
              <TimelineStep
                step={step}
                index={i}
                active={sectionVisible}
                isLast={i === steps.length - 1}
                layout="horizontal"
              />
            </div>
          ))}
        </div>

        {/* Tablet staggered grid */}
        <div
          className="mt-16 hidden gap-6 md:grid md:grid-cols-2 xl:hidden"
          role="list"
          aria-label="PollFusion workflow steps"
        >
          {steps.map((step, i) => (
            <div key={step.id} role="listitem" className={i === 4 ? "md:col-span-2 md:max-w-md md:justify-self-center md:w-full" : ""}>
              <TimelineStep
                step={step}
                index={i}
                active={sectionVisible}
                isLast={i === steps.length - 1}
                layout="vertical"
              />
            </div>
          ))}
        </div>

        {/* Mobile vertical timeline */}
        <div className="mt-16 flex flex-col gap-8 md:hidden" role="list" aria-label="PollFusion workflow steps">
          {steps.map((step, i) => (
            <div key={step.id} role="listitem">
              <TimelineStep
                step={step}
                index={i}
                active={sectionVisible}
                isLast={i === steps.length - 1}
                layout="vertical"
              />
            </div>
          ))}
        </div>

        {/* Bottom callout */}
        <div
          className={`mt-20 rounded-3xl bg-gradient-to-br from-[#EFF6FF] via-[#EEF2FF] to-[#F5F3FF] p-8 text-center shadow-lg shadow-blue-900/5 transition-all duration-700 md:p-12 ${
            sectionVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          <h3 className="text-xl font-bold text-[#0F172A] md:text-2xl">
            No Downloads. No Sign-Ups. Just Instant Participation.
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
            Participants can join from any phone, tablet, or laptop in seconds using only a
            6-digit code, making PollFusion ideal for classrooms, conferences, meetings, hackathons,
            workshops, and live events.
          </p>

          <ul className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap sm:gap-8">
            {calloutStats.map(({ emoji, text }) => (
              <li key={text} className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                <span aria-hidden="true">{emoji}</span>
                {text}
              </li>
            ))}
          </ul>

          <Link
            to="/sign-up"
            className="hero-cta-primary mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/40"
          >
            Create Your First Poll
          </Link>
        </div>
      </div>
    </section>
  );
}
