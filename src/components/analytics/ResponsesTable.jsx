import React from "react";
import AnalyticsEmptyState from "./AnalyticsEmptyState";

export default function ResponsesTable({ questionTitle, textResponses, totalResponses }) {
  if (totalResponses === 0) {
    return (
      <div className="rounded-2xl border border-[#E2E8F0] bg-white">
        <div className="border-b border-[#E2E8F0] px-5 py-4">
          <h3 className="text-base font-semibold text-[#0F172A]">Text Responses</h3>
        </div>
        <AnalyticsEmptyState
          title="Waiting for participants"
          description="Open text responses will appear here as participants submit their answers."
        />
      </div>
    );
  }

  if (!textResponses.length) {
    return (
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
        <h3 className="text-base font-semibold text-[#0F172A]">{questionTitle}</h3>
        <p className="mt-4 text-sm text-[#64748B]">
          Responses recorded, but couldn&apos;t fetch text items.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white">
      <div className="border-b border-[#E2E8F0] px-5 py-4">
        <h3 className="text-base font-semibold text-[#0F172A]">Text Responses</h3>
        <p className="mt-0.5 text-xs text-[#64748B]">{questionTitle}</p>
      </div>
      <ul className="max-h-[28rem] divide-y divide-[#E2E8F0] overflow-y-auto">
        {textResponses.map((r) => (
          <li key={r.id} className="px-5 py-4 transition-colors hover:bg-[#F8FAFC]">
            <p className="text-sm text-[#0F172A]">{r.text}</p>
            <p className="mt-1.5 text-xs text-[#94A3B8]">
              {new Date(r.createdAt).toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
