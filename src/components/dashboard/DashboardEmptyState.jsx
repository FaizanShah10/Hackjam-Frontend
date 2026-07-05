import React from "react";
import { BarChart3 } from "lucide-react";

export default function DashboardEmptyState({
  icon: Icon = BarChart3,
  title = "Nothing here yet",
  description = "Get started by creating your first item.",
  ctaText,
  onCta,
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
        <Icon size={22} className="text-[#94A3B8]" strokeWidth={1.5} />
      </div>
      <h4 className="text-base font-medium text-[#0F172A]">{title}</h4>
      <p className="mt-1.5 max-w-sm text-sm text-[#64748B]">{description}</p>
      {ctaText && onCta && (
        <button type="button" onClick={onCta} className="dashboard-btn-primary mt-5">
          {ctaText}
        </button>
      )}
    </div>
  );
}
