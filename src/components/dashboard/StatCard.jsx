import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export default function StatCard({ icon: Icon, title, value, trend, trendLabel }) {
  const trendUp = trend > 0;
  const trendDown = trend < 0;
  const TrendIcon = trendUp ? TrendingUp : trendDown ? TrendingDown : Minus;

  return (
    <div className="dashboard-card group p-6 transition-all duration-200 hover:scale-[1.01] hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] transition-colors group-hover:border-[#CBD5E1]">
          <Icon size={18} strokeWidth={1.75} />
        </div>
        {trendLabel && (
          <span
            className={`inline-flex items-center gap-1 text-xs ${
              trendUp ? "text-[#22C55E]" : trendDown ? "text-[#EF4444]" : "text-[#64748B]"
            }`}
          >
            <TrendIcon size={12} strokeWidth={2} />
            {trendLabel}
          </span>
        )}
      </div>
      <p className="mt-5 text-[42px] font-normal leading-none tracking-tight text-[#0F172A]">
        {value}
      </p>
      <p className="mt-2 text-sm text-[#64748B]">{title}</p>
    </div>
  );
}
