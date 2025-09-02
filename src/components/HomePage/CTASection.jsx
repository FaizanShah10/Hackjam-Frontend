import React from "react";

export default function CTASection() {
  return (
    <section className="py-20 text-center bg-gradient-to-r from-[#9EC0EA] to-[#6EA2DD]">
      <h2 className="text-3xl md:text-4xl font-extrabold text-white">
        Power Up Your Polling with <span className="text-[#FDF6E3]">PollFusion</span>
      </h2>
      <p className="mt-4 text-lg text-slate-100 max-w-2xl mx-auto">
        PollFusion helps creators and admins host live polls, manage participants, 
        and track results — all in one collaborative dashboard.
      </p>
      <button className="mt-8 cursor-pointer bg-white text-[#2F5E93] px-6 py-3 rounded-lg shadow hover:bg-slate-200 transition">
        Get started with PollFusion, it’s free
      </button>
    </section>
  );
}
