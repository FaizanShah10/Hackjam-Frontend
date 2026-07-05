import React, { useState } from "react";
import { Copy, Check } from "lucide-react";
import { formatCreated, formatRelativeTime } from "./chartUtils";

export default function PollSummaryCard({ poll, totalResponses }) {
  const [copied, setCopied] = useState(false);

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

  const rows = [
    { label: "Status", value: poll.isLive ? "Live" : "Closed", highlight: poll.isLive },
    { label: "Type", value: poll.type === "mcq" ? "MCQ" : poll.type.toUpperCase() },
    { label: "Created", value: formatCreated(poll.createdAt) },
    { label: "Join Code", value: poll.code || "—", mono: true, copyable: !!poll.code },
    { label: "Participants", value: "—" },
    { label: "Responses", value: totalResponses },
  ];

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white lg:sticky lg:top-24">
      <div className="border-b border-[#E2E8F0] px-5 py-4">
        <h3 className="text-base font-semibold text-[#0F172A]">Poll Summary</h3>
        <p className="mt-0.5 text-xs text-[#64748B]">
          Updated {formatRelativeTime(new Date())}
        </p>
      </div>
      <dl className="divide-y divide-[#E2E8F0]">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 px-5 py-3.5">
            <dt className="text-sm text-[#64748B]">{row.label}</dt>
            <dd className="flex items-center gap-2">
              {row.highlight ? (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#BBF7D0] bg-[#F0FDF4] px-2 py-0.5 text-xs font-medium text-[#15803D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                  {row.value}
                </span>
              ) : (
                <span
                  className={`text-sm font-medium text-[#0F172A] ${row.mono ? "font-mono tracking-wider" : ""}`}
                >
                  {row.value}
                </span>
              )}
              {row.copyable && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="dashboard-btn-ghost rounded-md p-1"
                  title="Copy join code"
                >
                  {copied ? (
                    <Check size={14} className="text-[#22C55E]" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
