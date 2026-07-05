import React from "react";
import { Eye, Users, MessageSquare, Circle } from "lucide-react";

export default function LivePreviewPanel({ pollTitle, questionTitle, description, type, options, isLive }) {
  const filledOptions = (options || []).map((o) => o?.value?.trim()).filter(Boolean);
  const displayQuestion = questionTitle?.trim() || "What's your favorite framework?";
  const displayTitle = pollTitle?.trim() || "Untitled Poll";

  return (
    <div className="rounded-3xl border border-slate-200/60 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,.05)] lg:sticky lg:top-24">
      <div className="mb-5 flex items-center gap-2">
        <Eye size={18} className="text-[#64748B]" strokeWidth={1.75} />
        <h3 className="text-lg font-semibold text-[#0F172A]">Live Preview</h3>
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
        {pollTitle?.trim() && (
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-[#64748B]">
            {displayTitle}
          </p>
        )}
        <p className="text-base font-medium leading-snug text-[#0F172A]">
          {displayQuestion}
        </p>
        {description?.trim() && (
          <p className="mt-2 text-sm text-[#64748B]">{description.trim()}</p>
        )}

        <div className="my-5 border-t border-[#E2E8F0]" />

        {type === "mcq" ? (
          <ul className="space-y-2.5" role="list">
            {(filledOptions.length > 0 ? filledOptions : ["React", "Vue", "Angular", "Svelte"]).map(
              (opt, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] transition-colors"
                >
                  <Circle size={16} className="shrink-0 text-[#CBD5E1]" strokeWidth={1.5} />
                  <span className={filledOptions.length === 0 ? "text-[#94A3B8]" : ""}>{opt}</span>
                </li>
              )
            )}
          </ul>
        ) : (
          <div className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3">
            <p className="text-sm text-[#94A3B8]">Type your response here…</p>
          </div>
        )}

        <div className="my-5 border-t border-[#E2E8F0]" />

        <dl className="grid grid-cols-3 gap-3 text-center">
          <div>
            <dt className="flex items-center justify-center gap-1 text-xs text-[#64748B]">
              <Users size={12} />
              Participants
            </dt>
            <dd className="mt-1 text-lg font-medium text-[#0F172A]">0</dd>
          </div>
          <div>
            <dt className="flex items-center justify-center gap-1 text-xs text-[#64748B]">
              <MessageSquare size={12} />
              Responses
            </dt>
            <dd className="mt-1 text-lg font-medium text-[#0F172A]">0</dd>
          </div>
          <div>
            <dt className="text-xs text-[#64748B]">Status</dt>
            <dd className="mt-1">
              <span
                className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${
                  isLive
                    ? "bg-[#F0FDF4] text-[#15803D]"
                    : "bg-[#F1F5F9] text-[#64748B]"
                }`}
              >
                {isLive ? "Live" : "Draft"}
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
