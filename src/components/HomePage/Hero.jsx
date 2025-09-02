// components/Hero.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const [code, setCode] = useState("");
  const nav = useNavigate();

  const join = () => {
    const c = (code || "").trim();
    if (!c) return;
    // optionally validate: if strictly 6 digits -> /^[0-9]{6}$/.test(c)
    nav(`/join/${encodeURIComponent(c)}`);
  };

  const onKey = (e) => { if (e.key === "Enter") join(); };

  return (
    <>
      {/* Join Bar */}
      <div className="w-full h-16 bg-[#EEF3FA] flex items-center justify-center">
        <h2 className="text-[#2F5E93] font-medium">Enter code to join live Fusion</h2>
        <input
          className="px-4 py-2 w-36 ml-6 mr-3 bg-white rounded-lg border border-[#B9CBE4] outline-none"
          type="text"
          placeholder="123456"
          value={code}
          onChange={(e)=>setCode(e.target.value)}
          onKeyDown={onKey}
        />
        <button
          onClick={join}
          className="inline-block cursor-pointer px-6 py-2 rounded-full bg-[#2F5E93] text-white font-semibold hover:bg-[#225187] transition"
        >
          Join
        </button>
      </div>

      {/* Hero Section */}
      <section className="bg-white text-center py-28 px-4">
        <h1 className="text-4xl md:text-6xl font-medium text-[#2F5E93] leading-tight">
          PollFusion: Where Participation <br /> Meets Innovation
        </h1>
        <p className="mt-6 text-lg text-slate-700 max-w-2xl mx-auto">
          PollFusion transforms voting into engaging experiences — run live polls,
          collect instant feedback, and track team performance with ease.
          Perfect for creators, admins, and participants alike.
        </p>
        <button className="mt-8 bg-[#2F5E93] text-white px-6 py-3 rounded-full shadow hover:bg-[#225187] transition">
          Get started with PollFusion
        </button>
      </section>
    </>
  );
}
