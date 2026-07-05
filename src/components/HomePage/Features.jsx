import React, { useEffect, useState } from "react";
import {
  HiArrowRight,
  HiChartBar,
  HiChartPie,
  HiCheck,
  HiHashtag,
  HiLightningBolt,
  HiShieldCheck,
  HiUsers,
} from "react-icons/hi";

const features = [
  {
    icon: HiLightningBolt,
    title: "Create Polls in Seconds",
    description:
      "Build live polls, quizzes, and surveys in less than a minute with an intuitive interface designed for speed.",
    gradient: "from-[#2563EB] to-[#4F46E5]",
    decor: "top-right",
  },
  {
    icon: HiHashtag,
    title: "Simple 6-Digit Join Code",
    description:
      "Participants instantly join using a unique session code—no registration, downloads, or accounts required.",
    gradient: "from-[#4F46E5] to-[#7C3AED]",
    decor: "bottom-left",
  },
  {
    icon: HiUsers,
    title: "Unlimited Audience Participation",
    description:
      "Invite students, employees, event attendees, or communities to participate simultaneously from any device.",
    gradient: "from-[#2563EB] to-[#7C3AED]",
    decor: "top-left",
  },
  {
    icon: HiChartBar,
    title: "Real-Time Results",
    description:
      "Watch votes update instantly with animated charts, progress bars, and live response tracking.",
    gradient: "from-[#4F46E5] to-[#2563EB]",
    decor: "bottom-right",
  },
  {
    icon: HiChartPie,
    title: "Powerful Analytics Dashboard",
    description:
      "Review participation, response trends, engagement metrics, and poll performance from one centralized dashboard.",
    gradient: "from-[#7C3AED] to-[#4F46E5]",
    decor: "top-right",
  },
  {
    icon: HiShieldCheck,
    title: "Secure & Reliable Voting",
    description:
      "Built to ensure smooth participation with secure sessions, reliable performance, and accurate live results.",
    gradient: "from-[#2563EB] to-[#4F46E5]",
    decor: "bottom-left",
  },
];

const benefits = [
  "No participant sign-up required",
  "Live visual analytics",
  "Mobile-friendly experience",
  "Easy setup in under one minute",
];

function CardDecor({ variant, gradient }) {
  const positions = {
    "top-right": "-right-6 -top-6",
    "top-left": "-left-6 -top-6",
    "bottom-right": "-bottom-4 -right-4",
    "bottom-left": "-bottom-4 -left-4",
  };

  return (
    <>
      <div
        className={`pointer-events-none absolute ${positions[variant]} h-28 w-28 rounded-full bg-gradient-to-br ${gradient} opacity-[0.07] blur-2xl`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute ${positions[variant]} h-16 w-16 rounded-full border border-blue-100/80 opacity-60`}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-6 top-6 flex gap-1 opacity-30"
        aria-hidden="true"
      >
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-[#2563EB]" />
        ))}
      </div>
    </>
  );
}

function FeatureCard({ icon: Icon, title, description, gradient, decor }) {
  return (
    <article className="feature-card group relative overflow-hidden rounded-[20px] border border-slate-200/80 bg-white p-8 shadow-[0_4px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-[7px] hover:border-[#2563EB]/35 hover:shadow-[0_20px_40px_rgba(37,99,235,0.12)]">
      <CardDecor variant={decor} gradient={gradient} />

      <div
        className={`relative mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg shadow-blue-500/20 transition-transform duration-300 group-hover:rotate-6`}
      >
        <Icon size={22} aria-hidden="true" />
      </div>

      <h3 className="relative text-lg font-bold text-[#0F172A]">{title}</h3>
      <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{description}</p>

      <a
        href="#how-it-works"
        className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#4F46E5]"
      >
        Learn More
        <HiArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </a>
    </article>
  );
}

function AnimatedMetric({ target, suffix = "" }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const duration = 1600;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [target]);

  return (
    <span aria-live="polite">
      {value}
      {suffix}
    </span>
  );
}

function AnalyticsPreview() {
  const bars = [
    { label: "Mon", h: 55 },
    { label: "Tue", h: 72 },
    { label: "Wed", h: 48 },
    { label: "Thu", h: 88 },
    { label: "Fri", h: 65 },
  ];

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
      <div className="hero-float hero-float-main relative z-10 rounded-3xl border border-white/80 bg-white/95 p-6 shadow-2xl shadow-blue-900/10 backdrop-blur-sm">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-semibold text-[#0F172A]">Session Analytics</p>
          <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#22C55E]">
            Live
          </span>
        </div>

        <div className="mb-5 grid grid-cols-3 gap-3">
          {[
            { label: "Responses", value: 247, suffix: "" },
            { label: "Participation", value: 94, suffix: "%" },
            { label: "Active Users", value: 18, suffix: "" },
          ].map(({ label, value, suffix }) => (
            <div key={label} className="rounded-xl bg-slate-50 px-3 py-2.5 text-center">
              <p className="text-[10px] font-medium text-slate-500">{label}</p>
              <p className="mt-0.5 text-lg font-bold text-[#0F172A]">
                <AnimatedMetric target={value} suffix={suffix} />
              </p>
            </div>
          ))}
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Weekly Engagement</p>
        <div className="mb-5 flex items-end justify-between gap-2 px-1">
          {bars.map(({ label, h }, i) => (
            <div key={label} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className="w-full max-w-[28px] rounded-md bg-gradient-to-t from-[#2563EB] to-[#7C3AED] hero-bar-grow"
                style={{ height: `${h}px`, animationDelay: `${i * 100}ms` }}
              />
              <span className="text-[10px] text-slate-400">{label}</span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">Poll completion</span>
            <span className="font-bold text-[#0F172A]">87%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5] hero-progress-bar"
              style={{ "--target-width": "87%" }}
            />
          </div>
        </div>
      </div>

      <div className="hero-float hero-float-1 absolute -right-2 top-2 z-20 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-xl backdrop-blur-md md:-right-4">
        <p className="text-[10px] font-medium text-slate-500">Response Rate</p>
        <p className="text-sm font-bold text-[#2563EB]">
          <AnimatedMetric target={94} suffix="%" />
        </p>
      </div>

      <div className="hero-float hero-float-2 absolute -left-3 bottom-12 z-20 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-xl backdrop-blur-md md:-left-6">
        <p className="mb-1 text-[10px] font-medium text-slate-500">Distribution</p>
        <svg viewBox="0 0 36 36" className="h-10 w-10">
          <circle cx="18" cy="18" r="14" fill="#E2E8F0" />
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="transparent"
            stroke="#2563EB"
            strokeWidth="8"
            strokeDasharray="58 100"
            transform="rotate(-90 18 18)"
          />
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="transparent"
            stroke="#7C3AED"
            strokeWidth="8"
            strokeDasharray="28 100"
            strokeDashoffset="-58"
            transform="rotate(-90 18 18)"
          />
        </svg>
      </div>

      <div className="hero-float hero-float-3 absolute -bottom-3 right-6 z-20 flex items-center gap-2 rounded-2xl border border-white/80 bg-white/95 px-3 py-2 shadow-xl backdrop-blur-md">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-40" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
        </span>
        <span className="text-xs font-semibold text-[#0F172A]">18 active now</span>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative overflow-hidden bg-transparent py-[120px]"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.04),transparent_60%)]" />
        <div className="absolute -left-40 top-20 h-[360px] w-[360px] rounded-full bg-[#2563EB]/8 blur-3xl" />
        <div className="absolute -right-32 bottom-32 h-[320px] w-[320px] rounded-full bg-[#7C3AED]/8 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/60 bg-blue-50/80 px-4 py-1.5 text-sm font-medium text-[#2563EB]">
            <span aria-hidden="true">✨</span>
            Powerful Features
          </div>

          <h2
            id="features-heading"
            className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl md:text-[48px] md:leading-[1.15]"
          >
            Everything You Need to Run Interactive Live Polls
          </h2>

          <p className="mx-auto mt-5 max-w-[700px] text-lg leading-relaxed text-slate-600">
            Create engaging polls, collect live responses without requiring participant accounts,
            and analyze every interaction through beautiful real-time dashboards.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>

        {/* Highlight banner */}
        <div className="mt-20 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#EFF6FF] via-[#EEF2FF] to-[#F5F3FF] p-8 shadow-lg shadow-blue-900/5 md:p-[60px]">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-2xl font-bold text-[#0F172A] md:text-3xl">
                Why Teams Love PollFusion
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
                PollFusion combines instant audience participation, real-time insights, and
                effortless collaboration into one seamless experience—whether you&apos;re teaching a
                class, running a company meeting, hosting a hackathon, or leading a workshop.
              </p>

              <ul className="mt-8 space-y-4" aria-label="PollFusion benefits">
                {benefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/15">
                      <HiCheck className="text-[#22C55E]" size={12} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <AnalyticsPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
