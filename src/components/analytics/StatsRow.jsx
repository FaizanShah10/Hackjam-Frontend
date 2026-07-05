import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

function KpiCard({ value, label, trend, trendLabel }) {
  const trendUp = trend > 0;
  const trendDown = trend < 0;
  const TrendIcon = trendUp ? TrendingUp : trendDown ? TrendingDown : Minus;

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white px-5 py-4 transition-shadow hover:shadow-sm">
      <p className="text-3xl font-normal tracking-tight text-[#0F172A] md:text-4xl">{value}</p>
      <p className="mt-1 text-sm text-[#64748B]">{label}</p>
      {trendLabel && (
        <p
          className={`mt-2 flex items-center gap-1 text-xs ${
            trendUp ? "text-[#22C55E]" : trendDown ? "text-[#EF4444]" : "text-[#64748B]"
          }`}
        >
          <TrendIcon size={12} strokeWidth={2} />
          {trendLabel}
        </p>
      )}
    </div>
  );
}

export default function StatsRow({ totalResponses, poll, insights, responseDelta }) {
  const created = formatCreated(poll.createdAt);

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-4">
      <KpiCard
        value={totalResponses}
        label="Responses"
        trend={responseDelta}
        trendLabel={
          responseDelta > 0
            ? `↑ ${responseDelta} since last refresh`
            : totalResponses > 0
              ? "Live updating"
              : "Waiting for votes"
        }
      />
      <KpiCard
        value={poll.type === "mcq" ? `${insights.completionRate}%` : "—"}
        label="Completion Rate"
        trend={insights.completionRate > 0 ? 1 : 0}
        trendLabel={insights.completionRate > 0 ? "Top answer share" : undefined}
      />
      <KpiCard
        value={poll.isLive ? "Live" : "Closed"}
        label="Poll Status"
        trend={poll.isLive ? 1 : 0}
        trendLabel={poll.isLive ? "Accepting responses" : "No longer active"}
      />
      <KpiCard
        value={created}
        label="Created"
        trend={0}
        trendLabel={new Date(poll.createdAt).toLocaleTimeString(undefined, {
          hour: "numeric",
          minute: "2-digit",
        })}
      />
    </div>
  );
}

function formatCreated(dateLike) {
  try {
    const d = new Date(dateLike);
    const now = new Date();
    const diff = now - d;
    if (diff < 86400000) return "Today";
    if (diff < 172800000) return "Yesterday";
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  } catch {
    return "—";
  }
}
