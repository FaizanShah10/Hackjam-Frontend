import React from "react";
import { Clock } from "lucide-react";

export default function CreatePollHeader() {
  return (
    <header className="flex flex-col gap-6 border-b border-[#E2E8F0] pb-8 sm:flex-row sm:items-start sm:justify-between">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] md:text-4xl">
          Create Poll
        </h1>
        <p className="mt-3 text-base text-[#64748B]">
          Build an engaging poll that participants can join instantly using a 6-digit code.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-4 shadow-sm">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
          <Clock size={18} strokeWidth={1.75} />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
            Estimated setup time
          </p>
          <p className="text-lg font-semibold text-[#0F172A]">30 seconds</p>
        </div>
      </div>
    </header>
  );
}
