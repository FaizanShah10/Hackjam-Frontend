import React from "react";
import { BarChart3 } from "lucide-react";

export default function AnalyticsEmptyState({
  title = "No responses yet",
  description = "Share your poll to start collecting data.",
  compact = false,
}) {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${compact ? "px-5 py-10" : "px-8 py-16"}`}>
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
        <BarChart3 size={22} className="text-[#94A3B8]" strokeWidth={1.5} />
      </div>
      <h4 className="text-base font-medium text-[#0F172A]">{title}</h4>
      <p className="mt-1.5 max-w-sm text-sm text-[#64748B]">{description}</p>
    </div>
  );
}
