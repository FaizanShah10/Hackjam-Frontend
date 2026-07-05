import React from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";

function StatusBadge({ isLive }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-xs font-medium ${
        isLive
          ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
          : "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]"
      }`}
    >
      {isLive && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
        </span>
      )}
      {isLive ? "Live" : "Closed"}
    </span>
  );
}

export default function AnalyticsHeader({ poll, totalResponses, onBack }) {
  return (
    <header className="border-b border-[#E2E8F0] pb-6">
      <button
        type="button"
        onClick={onBack}
        className="dashboard-btn-ghost -ml-2 mb-4 gap-1.5 px-2 py-1.5 text-sm text-[#64748B] hover:text-[#0F172A]"
      >
        <ArrowLeft size={16} strokeWidth={1.75} />
        Dashboard
      </button>

      <nav className="mb-3 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
        <span>Analytics</span>
        <ChevronRight size={12} className="text-[#CBD5E1]" />
        <span className="truncate text-[#0F172A]">{poll.pollTitle}</span>
      </nav>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A] md:text-3xl">
              {poll.pollTitle}
            </h1>
            <StatusBadge isLive={poll.isLive} />
          </div>
          {poll.description && (
            <p className="mt-2 max-w-2xl text-sm text-[#64748B]">{poll.description}</p>
          )}
          <p className="mt-2 text-sm text-[#64748B]">
            {poll.questionTitle}
            {poll.isLive && totalResponses > 0 && (
              <span className="text-[#64748B]"> · {totalResponses} responses collected</span>
            )}
          </p>
        </div>
      </div>
    </header>
  );
}
