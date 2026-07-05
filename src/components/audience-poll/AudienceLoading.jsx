import React from "react";
import { Loader2 } from "lucide-react";

export default function AudienceLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4">
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-[#E2E8F0] bg-white px-10 py-12 shadow-[0_20px_50px_rgba(15,23,42,.05)]">
        <Loader2 size={28} className="animate-spin text-[#2563EB]" />
        <p className="text-sm text-[#64748B]">Loading poll…</p>
      </div>
    </div>
  );
}
