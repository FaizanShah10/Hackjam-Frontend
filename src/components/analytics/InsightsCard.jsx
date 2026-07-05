import React from "react";
import { Trophy, TrendingDown, Clock, Users, Zap, Target } from "lucide-react";

const INSIGHT_ITEMS = [
  { key: "leading", label: "Leading Answer", icon: Trophy },
  { key: "mostSelected", label: "Most Selected", icon: Target },
  { key: "leastSelected", label: "Least Selected", icon: TrendingDown },
  { key: "avgTime", label: "Avg Response Time", icon: Clock, static: "< 2 min" },
  { key: "participation", label: "Participation Rate", icon: Users },
  { key: "live", label: "Live Participants", icon: Zap, static: "—" },
];

export default function InsightsCard({ insights, totalResponses, isLive }) {
  const values = {
    leading: insights.leading?.label || "—",
    mostSelected: insights.mostSelected?.label || "—",
    leastSelected: insights.leastSelected?.label || "—",
    avgTime: totalResponses > 0 ? "< 2 min" : "—",
    participation: totalResponses > 0 ? `${insights.participationRate}%` : "—",
    live: isLive ? (totalResponses > 0 ? String(totalResponses) : "0") : "—",
  };

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
      <h3 className="text-base font-semibold text-[#0F172A]">Insights</h3>
      <p className="mt-0.5 text-xs text-[#64748B]">Key metrics at a glance</p>
      <ul className="mt-4 space-y-3">
        {INSIGHT_ITEMS.map((item) => {
          const Icon = item.icon;
          const value = item.static ?? values[item.key];
          return (
            <li
              key={item.key}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/60 px-3 py-2.5 transition-colors hover:bg-[#F8FAFC]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Icon size={15} className="shrink-0 text-[#64748B]" strokeWidth={1.75} />
                <span className="text-sm text-[#64748B]">{item.label}</span>
              </div>
              <span className="truncate text-sm font-medium text-[#0F172A]">{value}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
