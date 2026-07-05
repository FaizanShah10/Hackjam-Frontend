import React from "react";
import AnalyticsEmptyState from "./AnalyticsEmptyState";

const OPTION_EMOJIS = ["🙂", "😀", "😐", "👍", "⭐", "💡", "🎯", "✨"];

export default function BreakdownCard({ chartData, palette, showPercents, totalResponses }) {
  if (totalResponses === 0) {
    return (
      <div className="rounded-2xl border border-[#E2E8F0] bg-white">
        <div className="border-b border-[#E2E8F0] px-5 py-4">
          <h3 className="text-base font-semibold text-[#0F172A]">Response Breakdown</h3>
        </div>
        <AnalyticsEmptyState compact />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white">
      <div className="border-b border-[#E2E8F0] px-5 py-4">
        <h3 className="text-base font-semibold text-[#0F172A]">Response Breakdown</h3>
        <p className="mt-0.5 text-xs text-[#64748B]">Vote distribution across all options</p>
      </div>
      <div className="divide-y divide-[#E2E8F0] p-2">
        {chartData.map((row, idx) => (
          <div
            key={idx}
            className="rounded-xl p-4 transition-colors hover:bg-[#F8FAFC]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="text-lg" aria-hidden="true">
                  {OPTION_EMOJIS[idx % OPTION_EMOJIS.length]}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium text-[#0F172A]">{row.label}</p>
                  <p className="mt-0.5 text-sm text-[#64748B]">{row.count} votes</p>
                </div>
              </div>
              {showPercents && (
                <span className="shrink-0 text-lg font-medium text-[#0F172A]">{row.pct}%</span>
              )}
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${row.pct}%`,
                  backgroundColor: palette[idx] || "#2563EB",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
