
import React from "react";

/**
 * Tip:
 * Replace the image URLs with your own assets (SVG/PNG/GIF).
 * The `panelBg` and `accent` colors give each card a pastel look.
 */
const steps = [
  {
    title: "Create",
    text:
      "Whatever you're looking to create, Mentimeter has the answer. Make your presentation in seconds from a template, or start from scratch, add an interactive slide, and you’re all set!",
    img: "https://www.mentimeter.com/cdn-cgi/image/width=750,f=auto,quality=75/https://static.mentimeter.com/static/images/HowItWorksCreate.png",
    panelBg: "bg-rose-100",
    accent: "bg-rose-400",
  },
  {
    title: "Interact",
    text:
      "To join your presentation, your audience can enter a unique presentation code at Menti.com. You can both ask and receive questions, with instant results as you go.",
    img: "https://www.mentimeter.com/cdn-cgi/image/width=750,f=auto,quality=75/https://static.mentimeter.com/static/images/HowItWorksInteract.png",
    panelBg: "bg-indigo-100",
    accent: "bg-indigo-400",
  },
  {
    title: "Analyze",
    text:
      "Track how your audience reacted to your presentation, with slide-by-slide details after you present. You now have access to valuable insights about the questions you asked.",
    img: "https://www.mentimeter.com/cdn-cgi/image/width=750,f=auto,quality=75/https://static.mentimeter.com/static/images/HowItWorksAnalyze.png",
    panelBg: "bg-amber-100",
    accent: "bg-amber-400",
  },
];

function StepCard({ title, text, img, panelBg, accent }) {
  return (
    <div
      className="
        rounded-[28px]
        border border-[#E3ECF7]
        bg-white
        shadow-[0_12px_24px_rgba(0,0,0,0.06)]
        p-6 md:p-8
        transition
        hover:shadow-[0_16px_28px_rgba(0,0,0,0.08)]
      "
    >
      {/* Title (top-left like the reference) */}
      <h3 className="text-2xl leading-[1.15] font-regular text-[#111827] mb-6">
        {title}
      </h3>

      {/* Large pastel panel with decorative shape + image */}
      <div
        className={`
          relative overflow-hidden rounded-[22px] ${panelBg}
          aspect-[4/3] mb-8
          grid place-items-center
        `}
      >
        {/* Decorative quarter arc */}
        <div
          className={`
            absolute -top-16 -left-10 w-40 h-40 ${accent}
            rounded-br-[120px]
          `}
        />
        {/* The image */}
        <img
          src={img}
          alt={title}
          className="h-3/4 w-auto rounded-md shadow-md object-cover"
        />
        {/* Floating plus badge like in the shot */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <span className="inline-grid place-items-center w-9 h-9 rounded-full bg-[#2F5E93] text-white text-lg font-semibold select-none">
            +
          </span>
        </div>
      </div>

      {/* Description with generous line-height like the reference */}
      <p className="text-md text-[#0f172a]">
        {text}
      </p>
    </div>
  );
}

export default function Steps() {
  return (
    <section className="py-20">
      <div className="flex flex-col items-center">
        <button className="px-4 py-1.5 rounded-lg text-[#111827] bg-[#E9F0FA] ring-1 ring-[#B9CBE4]">
          How it works
        </button>

        <h2 className="text-4xl md:text-5xl font-semibold mt-6 text-[#111827]">
          Get started in 3 steps
        </h2>
        <p className="mt-3 text-slate-700">
          PollFusion helps you create, interact, and analyze – let&apos;s see how!
        </p>
      </div>

      <div className="mt-12 max-w-7xl mx-auto grid gap-8 md:grid-cols-3 px-6 md:px-8">
        {steps.map((s) => (
          <StepCard key={s.title} {...s} />
        ))}
      </div>
    </section>
  );
}
