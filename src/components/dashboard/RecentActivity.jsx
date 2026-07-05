import React, { useMemo } from "react";
import { CircleDot, Radio, Archive, Plus } from "lucide-react";
import DashboardEmptyState from "./DashboardEmptyState";

function timeAgoSafe(dateLike) {
  try {
    const d = new Date(dateLike);
    const s = Math.floor((Date.now() - d.getTime()) / 1000);
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    const dd = Math.floor(h / 24);
    if (dd < 7) return `${dd}d ago`;
    return d.toLocaleDateString();
  } catch {
    return "";
  }
}

export default function RecentActivity({ recentPolls, onCreate }) {
  const activities = useMemo(() => {
    if (!recentPolls?.length) return [];
    return recentPolls.map((poll) => ({
      id: poll.id,
      icon: poll.isLive ? Radio : poll.title ? Plus : Archive,
      title: poll.isLive
        ? `"${poll.title}" is now live`
        : `Created "${poll.title}"`,
      time: timeAgoSafe(poll.createdAt),
      live: poll.isLive,
    }));
  }, [recentPolls]);

  if (!activities.length) {
    return (
      <div className="dashboard-card h-full overflow-hidden">
        <div className="border-b border-[#E2E8F0] px-6 py-5">
          <h3 className="text-lg font-medium text-[#0F172A]">Recent Activity</h3>
        </div>
        <DashboardEmptyState
          icon={CircleDot}
          title="No activity yet"
          description="Your poll creation and live session events will show up here."
          ctaText="Create Poll"
          onCta={onCreate}
        />
      </div>
    );
  }

  return (
    <div className="dashboard-card flex h-full flex-col overflow-hidden">
      <div className="border-b border-[#E2E8F0] px-6 py-5">
        <h3 className="text-lg font-medium text-[#0F172A]">Recent Activity</h3>
        <p className="mt-0.5 text-sm text-[#64748B]">Latest updates from your workspace</p>
      </div>
      <ul className="flex-1 divide-y divide-[#E2E8F0] overflow-y-auto">
        {activities.map((item) => (
          <li
            key={item.id}
            className="group flex items-start gap-3 px-6 py-4 transition-colors hover:bg-[#F8FAFC]"
          >
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                item.live
                  ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
                  : "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]"
              }`}
            >
              <item.icon size={16} strokeWidth={1.75} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-[#0F172A]">{item.title}</p>
              <p className="mt-0.5 text-xs text-[#94A3B8]">{item.time}</p>
            </div>
            {item.live && (
              <span className="shrink-0 rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[#2563EB]">
                Live
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
