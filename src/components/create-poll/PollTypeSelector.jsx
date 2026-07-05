import React from "react";
import { ListChecks, MessageSquareText } from "lucide-react";

const TYPES = [
  {
    value: "mcq",
    label: "Multiple Choice",
    description: "Participants choose one option.",
    icon: ListChecks,
  },
  {
    value: "text",
    label: "Open Text",
    description: "Participants submit written responses.",
    icon: MessageSquareText,
  },
];

export default function PollTypeSelector({ value, onChange, register }) {
  const { ref, ...rest } = register("type", { required: true });

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {TYPES.map((type) => {
        const selected = value === type.value;
        const Icon = type.icon;
        return (
          <button
            key={type.value}
            type="button"
            onClick={() => onChange(type.value)}
            className={`group relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200 hover:scale-[1.01] ${
              selected
                ? "border-[#2563EB] bg-[#EFF6FF] shadow-[0_8px_24px_rgba(37,99,235,.12)]"
                : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:shadow-sm"
            }`}
            aria-pressed={selected}
          >
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                selected
                  ? "border-[#2563EB] bg-[#2563EB]"
                  : "border-[#CBD5E1] bg-white group-hover:border-[#94A3B8]"
              }`}
            >
              {selected && <span className="h-2 w-2 rounded-full bg-white" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Icon
                  size={18}
                  className={selected ? "text-[#2563EB]" : "text-[#64748B]"}
                  strokeWidth={1.75}
                />
                <span className="font-medium text-[#0F172A]">{type.label}</span>
              </div>
              <p className="mt-1.5 text-sm text-[#64748B]">{type.description}</p>
            </div>
          </button>
        );
      })}
      <select ref={ref} {...rest} className="sr-only" tabIndex={-1} aria-hidden="true">
        <option value="mcq">mcq</option>
        <option value="text">text</option>
      </select>
    </div>
  );
}
