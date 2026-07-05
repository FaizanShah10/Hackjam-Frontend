import React from "react";
import { AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function AudienceError({ message }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4">
      <div className="max-w-md rounded-3xl border border-[#E2E8F0] bg-white p-8 text-center shadow-[0_20px_50px_rgba(15,23,42,.05)]">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FECACA] bg-[#FEF2F2]">
          <AlertCircle size={22} className="text-[#EF4444]" />
        </div>
        <h2 className="text-lg font-semibold text-[#0F172A]">Unable to load poll</h2>
        <p className="mt-2 text-sm text-[#64748B]">{message}</p>
        <Link
          to="/"
          className="dashboard-btn-primary mt-6 inline-flex"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
