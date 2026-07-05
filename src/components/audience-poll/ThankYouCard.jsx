import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function ThankYouCard() {
  return (
    <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BBF7D0] bg-white">
          <CheckCircle2 size={20} className="text-[#22C55E]" strokeWidth={1.75} />
        </div>
        <div>
          <h3 className="font-semibold text-[#15803D]">Response recorded</h3>
          <p className="mt-1 text-sm text-[#166534]">
            Thanks! Your response has been recorded. Live results update below.
          </p>
        </div>
      </div>
    </div>
  );
}
