import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";

function useInView(threshold = 0.12) {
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

const useCases = [
  {
    emoji: "🎓",
    title: "Education",
    description:
      "Transform traditional classrooms into engaging learning experiences with instant quizzes, live questions, and anonymous feedback.",
    benefits: ["Live quizzes", "Attendance checks", "Instant understanding assessment"],
    gradient: "from-[#2563EB] to-[#4F46E5]",
    decor: "top-right",
  },
  {
    emoji: "🏢",
    title: "Business Meetings",
    description:
      "Keep every meeting interactive by collecting opinions, voting on ideas, and measuring engagement in real time.",
    benefits: ["Team voting", "Employee feedback", "Decision making"],
    gradient: "from-[#4F46E5] to-[#7C3AED]",
    decor: "bottom-left",
  },
  {
    emoji: "🚀",
    title: "Hackathons",
    description:
      "Allow judges and participants to vote on projects, collect audience reactions, and display live rankings.",
    benefits: ["Project voting", "Audience choice awards", "Live leaderboard"],
    gradient: "from-[#2563EB] to-[#7C3AED]",
    decor: "top-left",
  },
  {
    emoji: "🎤",
    title: "Events & Conferences",
    description:
      "Increase audience participation with live Q&A sessions, instant polls, and real-time feedback throughout presentations.",
    benefits: ["Live Q&A", "Session feedback", "Audience interaction"],
    gradient: "from-[#4F46E5] to-[#2563EB]",
    decor: "bottom-right",
  },
  {
    emoji: "💡",
    title: "Workshops & Training",
    description:
      "Measure learning progress, gather participant opinions, and keep every workshop interactive from start to finish.",
    benefits: ["Knowledge checks", "Interactive exercises", "Training analytics"],
    gradient: "from-[#7C3AED] to-[#4F46E5]",
    decor: "top-right",
  },
  {
    emoji: "🌍",
    title: "Communities & Organizations",
    description:
      "Collect transparent community feedback and make collaborative decisions through secure live polling.",
    benefits: ["Community voting", "Opinion gathering", "Group decisions"],
    gradient: "from-[#2563EB] to-[#4F46E5]",
    decor: "bottom-left",
  },
];

const deviceHighlights = [
  { emoji: "📱", text: "Mobile Optimized" },
  { emoji: "💻", text: "Desktop Dashboard" },
  { emoji: "🌐", text: "Browser-Based" },
  { emoji: "⚡", text: "No Downloads Required" },
];

const decorPositions = {
  "top-right": "-right-8 -top-8",
  "top-left": "-left-8 -top-8",
  "bottom-right": "-bottom-6 -right-6",
  "bottom-left": "-bottom-6 -left-6",
};

function CardDecor({ variant, gradient }) {
  return (
    <>
      <div
        className={`pointer-events-none absolute ${decorPositions[variant]} h-32 w-32 rounded-full bg-gradient-to-br ${gradient} opacity-[0.08] blur-2xl`}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-8 top-8 flex gap-1.5 opacity-25"
        aria-hidden="true"
      >
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-[#2563EB]" />
        ))}
      </div>
    </>
  );
}

function UseCaseCard({ emoji, title, description, benefits, gradient, decor, index, visible }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-[24px] border border-slate-200/80 bg-white p-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-[#2563EB]/35 hover:shadow-[0_24px_48px_rgba(37,99,235,0.12)] ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 80}ms`, transitionDuration: "700ms" }}
    >
      <CardDecor variant={decor} gradient={gradient} />

      <div
        className={`relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-3xl shadow-lg shadow-blue-500/20 transition-transform duration-300 group-hover:scale-110`}
        aria-hidden="true"
      >
        {emoji}
      </div>

      <h3 className="relative text-xl font-bold text-[#0F172A]">{title}</h3>
      <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{description}</p>

      <ul className="relative mt-5 space-y-2" aria-label={`${title} benefits`}>
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-2 text-sm text-slate-700">
            <span className="text-[#2563EB]" aria-hidden="true">•</span>
            {benefit}
          </li>
        ))}
      </ul>

      <a
        href="#how-it-works"
        className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#4F46E5]"
      >
        Explore Use Case
        <HiArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </a>
    </article>
  );
}

function DesktopMockup() {
  return (
    <div className="hero-float hero-float-main w-full max-w-[340px] rounded-xl border border-slate-200/80 bg-white shadow-2xl shadow-blue-900/10">
      <div className="flex items-center gap-1.5 border-b border-slate-100 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span className="h-2 w-2 rounded-full bg-green-400" />
        <span className="ml-2 text-[10px] text-slate-400">PollFusion Dashboard</span>
      </div>
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-[#0F172A]">Live Session</p>
          <span className="rounded-full bg-green-50 px-2 py-0.5 text-[9px] font-semibold text-[#22C55E]">Active</span>
        </div>
        <div className="mb-3 grid grid-cols-3 gap-2">
          {[
            { label: "Responses", val: "247" },
            { label: "Rate", val: "94%" },
            { label: "Active", val: "18" },
          ].map(({ label, val }) => (
            <div key={label} className="rounded-lg bg-slate-50 p-2 text-center">
              <p className="text-[8px] text-slate-500">{label}</p>
              <p className="text-sm font-bold text-[#2563EB]">{val}</p>
            </div>
          ))}
        </div>
        <div className="space-y-1.5">
          {[68, 21, 11].map((pct, i) => (
            <div key={i} className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]"
                style={{ width: `${pct}%` }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TabletMockup() {
  return (
    <div className="hero-float hero-float-2 w-[180px] rounded-xl border-[3px] border-slate-700 bg-slate-700 p-1 shadow-xl">
      <div className="rounded-lg bg-white p-3">
        <p className="text-[9px] font-semibold text-[#0F172A]">Analytics</p>
        <div className="mt-2 flex items-end justify-between gap-1">
          {[40, 70, 55, 85, 60].map((h, i) => (
            <div
              key={i}
              className="w-4 rounded-sm bg-gradient-to-t from-[#2563EB] to-[#7C3AED]"
              style={{ height: `${h * 0.5}px` }}
            />
          ))}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="#E2E8F0" />
            <circle cx="12" cy="12" r="10" fill="transparent" stroke="#2563EB" strokeWidth="5" strokeDasharray="35 100" transform="rotate(-90 12 12)" />
          </svg>
          <p className="text-[8px] text-slate-500">Session overview</p>
        </div>
      </div>
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="hero-float hero-float-3 w-[120px] rounded-[20px] border-[3px] border-slate-800 bg-slate-800 p-1 shadow-xl">
      <div className="rounded-[16px] bg-white p-3">
        <p className="text-center text-[8px] font-semibold text-[#0F172A]">Join Poll</p>
        <p className="mt-2 text-center font-mono text-lg font-bold tracking-widest text-[#2563EB]">483921</p>
        <button type="button" className="mt-2 w-full rounded-md bg-[#2563EB] py-1 text-[8px] font-semibold text-white">
          Vote Now
        </button>
        <div className="mt-2 space-y-1">
          {["Option A", "Option B"].map((opt) => (
            <div key={opt} className="rounded border border-slate-200 px-2 py-1 text-[7px] text-slate-600">
              {opt}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DeviceShowcase() {
  return (
    <div className="relative mx-auto flex h-[320px] w-full max-w-md items-center justify-center md:max-w-lg lg:mx-0 lg:h-[360px]" aria-hidden="true">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-50/80 to-violet-50/60" />
      <div className="absolute left-1/4 top-8 h-24 w-24 rounded-full bg-[#2563EB]/10 blur-2xl" />
      <div className="absolute bottom-8 right-1/4 h-20 w-20 rounded-full bg-[#7C3AED]/10 blur-2xl" />

      <div className="relative z-10 translate-x-4">
        <DesktopMockup />
      </div>
      <div className="absolute bottom-6 left-0 z-20 -rotate-6">
        <TabletMockup />
      </div>
      <div className="absolute right-0 top-10 z-30 rotate-6">
        <MobileMockup />
      </div>

      {/* Glass overlay accent */}
      <div className="absolute bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full border border-white/60 bg-white/50 px-4 py-1.5 text-[10px] font-medium text-slate-600 backdrop-blur-md shadow-sm">
        Synced across all devices
      </div>
    </div>
  );
}

function FeatureHighlight({ visible }) {
  return (
    <div
      className={`mt-20 grid items-center gap-12 overflow-hidden rounded-[28px] border border-slate-200/60 bg-white p-8 shadow-lg shadow-blue-900/5 md:p-12 lg:grid-cols-2 lg:gap-16 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transition: "opacity 700ms ease, transform 700ms ease", transitionDelay: "480ms" }}
    >
      <DeviceShowcase />

      <div className="text-center lg:text-left">
        <h3 className="text-2xl font-bold text-[#0F172A] md:text-3xl">
          Works Anywhere, On Any Device.
        </h3>
        <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
          Participants can join instantly from their phone, tablet, or computer without installing
          anything. PollFusion is fully responsive, making live participation effortless regardless
          of screen size.
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {deviceHighlights.map(({ emoji, text }) => (
            <li
              key={text}
              className="flex items-center gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0F172A]"
            >
              <span className="text-lg" aria-hidden="true">{emoji}</span>
              {text}
            </li>
          ))}
        </ul>

        <Link
          to="/sign-up"
          className="hero-cta-primary mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/40"
        >
          Start Your First Session
        </Link>
      </div>
    </div>
  );
}

export default function UseCases() {
  const [sectionRef, sectionVisible] = useInView();

  return (
    <section
      id="use-cases"
      aria-labelledby="use-cases-heading"
      className="relative overflow-hidden bg-transparent py-[120px]"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.04),transparent_60%)]" />
        <div className="absolute -right-40 top-32 h-80 w-80 rounded-full bg-[#7C3AED]/6 blur-3xl" />
        <div className="absolute -left-32 bottom-20 h-72 w-72 rounded-full bg-[#2563EB]/6 blur-3xl" />
      </div>

      <div ref={sectionRef} className="relative mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/60 bg-blue-50/80 px-4 py-1.5 text-sm font-medium text-[#2563EB]">
            <span aria-hidden="true">🎯</span>
            Perfect For Every Audience
          </div>

          <h2
            id="use-cases-heading"
            className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl md:text-[48px] md:leading-[1.15]"
          >
            One Platform. Endless Ways to Engage Your Audience.
          </h2>

          <p className="mx-auto mt-5 max-w-[700px] text-lg leading-relaxed text-slate-600">
            Whether you&apos;re teaching students, running company meetings, hosting hackathons, or
            gathering community feedback, PollFusion makes every interaction engaging and measurable.
          </p>
        </div>

        {/* Use case grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase, index) => (
            <UseCaseCard key={useCase.title} {...useCase} index={index} visible={sectionVisible} />
          ))}
        </div>

        <FeatureHighlight visible={sectionVisible} />
      </div>
    </section>
  );
}
