import React from "react";
import { MessageSquare } from "lucide-react";

export default function TextResponseInput({ value, onChange }) {
  return (
    <div>
      <label htmlFor="text-response" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#0F172A]">
        <MessageSquare size={14} className="text-[#64748B]" />
        Your Response
      </label>
      <p className="mb-3 text-xs text-[#64748B]">
        Share your thoughts in a few sentences.
      </p>
      <textarea
        id="text-response"
        className="poll-builder-input min-h-[140px] w-full resize-y text-sm"
        placeholder="Type your response…"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
