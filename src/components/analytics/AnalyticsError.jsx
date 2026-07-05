import React from "react";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function AnalyticsError({ message, onBack }) {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FECACA] bg-[#FEF2F2]">
        <AlertCircle size={22} className="text-[#EF4444]" />
      </div>
      <h2 className="text-lg font-semibold text-[#0F172A]">Unable to load analytics</h2>
      <p className="mt-2 text-sm text-[#64748B]">{message}</p>
      <button type="button" onClick={onBack} className="dashboard-btn-ghost mt-6 gap-1.5">
        <ArrowLeft size={16} />
        Back to Dashboard
      </button>
    </div>
  );
}
