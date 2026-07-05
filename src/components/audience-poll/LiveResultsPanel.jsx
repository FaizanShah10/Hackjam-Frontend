import React from "react";
import { BarChart3 } from "lucide-react";

function ResultBar({ label, count, pct, highlight }) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/50 p-4 transition-colors hover:bg-[#F8FAFC]">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className={`truncate font-medium ${highlight ? "text-[#2563EB]" : "text-[#0F172A]"}`}>
          {label}
        </span>
        <span className="shrink-0 text-[#64748B]">
          {count} · {pct}%
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${pct}%`,
            backgroundColor: highlight ? "#2563EB" : "#64748B",
          }}
        />
      </div>
    </div>
  );
}

export default function LiveResultsPanel({ poll, summary, picked }) {
  if (!summary) return null;

  const total = summary.total ?? 0;

  if (poll.type === "mcq") {
    return (
      <div className="rounded-3xl border border-slate-200/60 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,.05)]">
        <div className="mb-5 flex items-center gap-2">
          <BarChart3 size={18} className="text-[#64748B]" strokeWidth={1.75} />
          <div>
            <h3 className="text-base font-semibold text-[#0F172A]">Live Results</h3>
            <p className="text-xs text-[#64748B]">Updates every few seconds</p>
          </div>
        </div>

        {!total ? (
          <p className="py-6 text-center text-sm text-[#64748B]">No responses yet.</p>
        ) : (
          <div className="space-y-3">
            {poll.options.map((opt, idx) => {
              const count = summary.counts?.[idx] ?? 0;
              const pct = total ? Math.round((count * 100) / total) : 0;
              return (
                <ResultBar
                  key={idx}
                  label={opt}
                  count={count}
                  pct={pct}
                  highlight={picked === idx}
                />
              );
            })}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-sm">
          <span className="text-[#64748B]">Total responses</span>
          <span className="font-medium text-[#0F172A]">{total}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200/60 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,.05)]">
      <h3 className="text-base font-semibold text-[#0F172A]">Live Results</h3>
      <p className="mt-4 text-3xl font-normal tracking-tight text-[#0F172A]">
        {total}
      </p>
      <p className="mt-1 text-sm text-[#64748B]">Total responses collected</p>
    </div>
  );
}
