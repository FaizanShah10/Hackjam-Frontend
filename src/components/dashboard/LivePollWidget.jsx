import React, { useState } from "react";
import { Radio, Copy, Check, Square } from "lucide-react";
import DashboardEmptyState from "./DashboardEmptyState";

export default function LivePollWidget({ poll, totalResponses, onEndPoll, ending }) {
  const [copied, setCopied] = useState(false);

  if (!poll) {
    return (
      <div className="dashboard-card h-full overflow-hidden">
        <div className="border-b border-[#E2E8F0] px-6 py-5">
          <h3 className="text-lg font-medium text-[#0F172A]">Live Poll</h3>
        </div>
        <DashboardEmptyState
          icon={Radio}
          title="No active polls"
          description="Start a poll to see real-time participation and responses here."
        />
      </div>
    );
  }

  const handleCopy = async () => {
    if (!poll.code) return;
    try {
      await navigator.clipboard.writeText(poll.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const totalPolls = poll.length;

  const progress =
    totalResponses > 0
      ? Math.min(100, Math.round((totalResponses / Math.max(totalPolls * 5, 1)) * 100))
      : poll.isLive
        ? 8
        : 0;

  return (
    <div className="dashboard-card relative h-full overflow-hidden transition-all duration-200 hover:shadow-md">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA]" />

      <div className="border-b border-[#E2E8F0] px-6 py-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-medium text-[#0F172A]">Live Poll</h3>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#BBF7D0] bg-[#F0FDF4] px-2 py-0.5 text-xs font-medium text-[#15803D]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            </span>
            Live
          </span>
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">Poll Title</p>
          <h4 className="mt-1 text-xl font-medium leading-snug text-[#0F172A]">{poll.title}</h4>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <p className="text-xs text-[#64748B]">Participants</p>
            <p className="mt-1 text-2xl font-normal text-[#0F172A]">—</p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <p className="text-xs text-[#64748B]">Responses</p>
            <p className="mt-1 text-2xl font-normal text-[#0F172A]">{totalResponses}</p>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-xs text-[#64748B]">
            <span>Response progress</span>
            <span>{progress.toFixed(0)}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-[#2563EB] transition-all duration-500"
              style={{ width: `${Math.max(progress, poll.isLive ? 8 : 0)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
          <div>
            <p className="text-xs text-[#64748B]">Join Code</p>
            <p className="mt-0.5 font-mono text-lg tracking-widest text-[#0F172A]">
              {poll.code || "—"}
            </p>
          </div>
          {poll.code && (
            <button
              type="button"
              onClick={handleCopy}
              className="dashboard-btn-ghost rounded-lg p-2"
              title="Copy join code"
            >
              {copied ? <Check size={16} className="text-[#22C55E]" /> : <Copy size={16} />}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => onEndPoll?.(poll)}
          disabled={ending}
          className="dashboard-btn-danger w-full justify-center"
        >
          <Square size={16} fill="currentColor" />
          {ending ? "Ending…" : "End Poll"}
        </button>
      </div>
    </div>
  );
}
