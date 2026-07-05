import React from "react";
import { Circle, CheckCircle2 } from "lucide-react";

export default function McqOptions({ options, picked, onPick }) {
  return (
    <div className="space-y-2.5" role="radiogroup" aria-label="Poll options">
      {options.map((opt, i) => {
        const selected = picked === i;
        return (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onPick(i)}
            className={`group flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 hover:scale-[1.01] ${
              selected
                ? "border-[#2563EB] bg-[#EFF6FF] shadow-[0_8px_24px_rgba(37,99,235,.1)]"
                : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:shadow-sm"
            }`}
          >
            {selected ? (
              <CheckCircle2 size={20} className="shrink-0 text-[#2563EB]" strokeWidth={1.75} />
            ) : (
              <Circle size={20} className="shrink-0 text-[#CBD5E1] group-hover:text-[#94A3B8]" strokeWidth={1.75} />
            )}
            <span className={`text-sm ${selected ? "font-medium text-[#0F172A]" : "text-[#0F172A]"}`}>
              {opt}
            </span>
          </button>
        );
      })}
    </div>
  );
}
