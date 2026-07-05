import React from "react";
import { useNavigate } from "react-router-dom";
import { ExternalLink, MoreHorizontal } from "lucide-react";
import DashboardEmptyState from "./DashboardEmptyState";
import { ClipboardList } from "lucide-react";

function StatusBadge({ isLive }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${
        isLive
          ? "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]"
          : "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]"
      }`}
    >
      {isLive && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
        </span>
      )}
      {isLive ? "Live" : "Closed"}
    </span>
  );
}

function formatDate(dateLike) {
  try {
    return new Date(dateLike).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

export default function RecentPollsTable({ polls, onCreate }) {
  const navigate = useNavigate();

  if (!polls?.length) {
    return (
      <div className="dashboard-card overflow-hidden">
        <div className="border-b border-[#E2E8F0] px-6 py-5">
          <h3 className="text-lg font-medium text-[#0F172A]">Recent Polls</h3>
        </div>
        <DashboardEmptyState
          icon={ClipboardList}
          title="No polls yet"
          description="Create your first poll to start collecting real-time responses from your audience."
          ctaText="Create Poll"
          onCta={onCreate}
        />
      </div>
    );
  }

  return (
    <div className="dashboard-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-5">
        <div>
          <h3 className="text-lg font-medium text-[#0F172A]">Recent Polls</h3>
          <p className="mt-0.5 text-sm text-[#64748B]">Your latest poll activity</p>
        </div>
        <button type="button" onClick={onCreate} className="dashboard-btn-secondary text-sm">
          New Poll
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="sticky top-0 z-[1] border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <tr>
              {["Poll Name", "Status", "Participants", "Responses", "Created", "Actions"].map(
                (col) => (
                  <th
                    key={col}
                    className="px-6 py-3 text-xs font-medium uppercase tracking-wide text-[#64748B]"
                  >
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {polls.map((poll) => (
              <tr
                key={poll.id}
                className="group transition-colors hover:bg-[#F8FAFC]"
              >
                <td className="px-6 py-4">
                  <div className="max-w-[220px] truncate font-medium text-[#0F172A]">
                    {poll.title}
                  </div>
                  {poll.code && (
                    <div className="mt-0.5 text-xs text-[#94A3B8]">Code: {poll.code}</div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge isLive={poll.isLive} />
                </td>
                <td className="px-6 py-4 text-[#64748B]">—</td>
                <td className="px-6 py-4 text-[#64748B]">—</td>
                <td className="px-6 py-4 text-[#64748B]">{formatDate(poll.createdAt)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 opacity-70 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      title="View analytics"
                      onClick={() => navigate(`/creator-dashboard/analytics/${poll.id}`)}
                      className="dashboard-btn-ghost rounded-lg p-2"
                    >
                      <ExternalLink size={16} />
                    </button>
                    <button
                      type="button"
                      title="More actions"
                      onClick={() => navigate(`/creator-dashboard/analytics/${poll.id}`)}
                      className="dashboard-btn-ghost rounded-lg p-2"
                    >
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
