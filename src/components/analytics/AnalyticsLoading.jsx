import React from "react";
import { Loader2 } from "lucide-react";

export default function AnalyticsLoading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <Loader2 size={28} className="animate-spin text-[#2563EB]" />
      <p className="text-sm text-[#64748B]">Loading analytics…</p>
    </div>
  );
}
