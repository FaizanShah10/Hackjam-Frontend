import React from "react";
import { UserPlus, Vote, Radio } from "lucide-react";
import { formatRelativeTime } from "./chartUtils";

const ICONS = {
  joined: UserPlus,
  voted: Vote,
  live: Radio,
};

export default function LiveFeedCard({ events, isLive }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white">
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
        <div>
          <h3 className="text-base font-semibold text-[#0F172A]">Live Activity</h3>
          <p className="mt-0.5 text-xs text-[#64748B]">Real-time participant events</p>
        </div>
        {isLive && (
          <span className="inline-flex items-center gap-1.5 text-xs text-[#15803D]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            </span>
            Live
          </span>
        )}
      </div>

      {events.length === 0 ? (
        <div className="px-5 py-10 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <Radio size={18} className="text-[#94A3B8]" />
          </div>
          <p className="text-sm font-medium text-[#0F172A]">No activity yet</p>
          <p className="mt-1 text-xs text-[#64748B]">
            {isLive ? "Waiting for participants to join and vote." : "Poll is closed."}
          </p>
        </div>
      ) : (
        <ul className="max-h-72 divide-y divide-[#E2E8F0] overflow-y-auto">
          {events.map((event) => {
            const Icon = ICONS[event.type] || Vote;
            return (
              <li
                key={event.id}
                className="flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-[#F8FAFC]"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]">
                  <Icon size={14} strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-[#0F172A]">
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    {event.text}
                  </p>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">
                    {formatRelativeTime(event.time)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
