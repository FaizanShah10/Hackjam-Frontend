import React from "react";
import { Lightbulb, CheckCircle2, Circle } from "lucide-react";
import ToggleSwitch from "./ToggleSwitch";

const CHECKLIST = [
  { key: "title", label: "Poll title added" },
  { key: "question", label: "Question defined" },
  { key: "options", label: "Answer options ready" },
  { key: "publish", label: "Publishing configured" },
];

export default function PublishingPanel({
  isLive,
  onToggleLive,
  checklist,
  type,
}) {
  const completedCount = Object.values(checklist).filter(Boolean).length;

  return (
    <div className="space-y-4">
      {/* Publishing settings */}
      <div className="rounded-3xl border border-slate-200/60 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,.05)]">
        <h3 className="text-lg font-semibold text-[#0F172A]">Publishing</h3>
        <p className="mt-1 text-sm text-[#64748B]">Configure how your poll goes live</p>

        <dl className="mt-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-sm text-[#64748B]">Status</dt>
            <dd>
              <span
                className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-medium ${
                  isLive
                    ? "border border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
                    : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]"
                }`}
              >
                {isLive ? "Ready to publish" : "Draft"}
              </span>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-sm text-[#64748B]">Join Code</dt>
            <dd className="font-mono text-sm text-[#94A3B8]">Generated after publishing</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-sm text-[#64748B]">Est. Completion</dt>
            <dd className="text-sm font-medium text-[#0F172A]">15 sec</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-sm text-[#64748B]">Visibility</dt>
            <dd className="text-sm font-medium text-[#0F172A]">Private</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-[#E2E8F0] pt-6">
          <ToggleSwitch
            id="isLive-desktop"
            checked={!!isLive}
            onChange={onToggleLive}
            label="Publish immediately after creation"
            description="Participants can join instantly."
          />
        </div>
      </div>

      {/* Tips */}
      <div className="rounded-3xl border border-slate-200/60 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,.05)]">
        <div className="mb-4 flex items-center gap-2">
          <Lightbulb size={18} className="text-[#64748B]" strokeWidth={1.75} />
          <h3 className="text-base font-semibold text-[#0F172A]">Tips</h3>
        </div>
        <ul className="space-y-3 text-sm text-[#64748B]">
          <li>Keep your question short and specific for higher engagement.</li>
          <li>
            {type === "mcq"
              ? "Limit options to 4–6 for the best participant experience."
              : "Open text works best for feedback and open-ended opinions."}
          </li>
          <li>Preview your poll on the left before publishing.</li>
        </ul>
      </div>

      {/* Checklist */}
      <div className="rounded-3xl border border-slate-200/60 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,.05)]">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-[#0F172A]">Publishing Checklist</h3>
          <span className="text-xs font-medium text-[#64748B]">
            {completedCount}/{CHECKLIST.length}
          </span>
        </div>
        <ul className="space-y-3">
          {CHECKLIST.map((item) => {
            const done = checklist[item.key];
            return (
              <li key={item.key} className="flex items-center gap-3 text-sm">
                {done ? (
                  <CheckCircle2 size={18} className="shrink-0 text-[#22C55E]" strokeWidth={1.75} />
                ) : (
                  <Circle size={18} className="shrink-0 text-[#CBD5E1]" strokeWidth={1.75} />
                )}
                <span className={done ? "text-[#0F172A]" : "text-[#64748B]"}>{item.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
