import React from "react";
import { User, Mail } from "lucide-react";

export default function ParticipantForm({ name, email, onNameChange, onEmailChange }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/60 p-5">
      <h3 className="text-sm font-semibold text-[#0F172A]">Your details</h3>
      <p className="mt-1 text-xs text-[#64748B]">
        Required before submitting your response.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="participant-name" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#0F172A]">
            <User size={14} className="text-[#64748B]" />
            Your Name
          </label>
          <input
            id="participant-name"
            className="poll-builder-input w-full text-sm"
            placeholder="Enter your name"
            value={name}
            onChange={onNameChange}
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="participant-email" className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#0F172A]">
            <Mail size={14} className="text-[#64748B]" />
            Your Email
          </label>
          <input
            id="participant-email"
            className="poll-builder-input w-full text-sm"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={onEmailChange}
            autoComplete="email"
          />
        </div>
      </div>
    </div>
  );
}
