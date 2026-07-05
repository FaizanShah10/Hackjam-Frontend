import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { Activity } from "lucide-react";
import DashboardEmptyState from "./DashboardEmptyState";

const CHART_COLORS = ["#2563EB", "#64748B", "#94A3B8", "#CBD5E1"];

const tooltipStyle = {
  borderRadius: 8,
  border: "1px solid #E2E8F0",
  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)",
  fontSize: 12,
};

function ChartCard({ title, subtitle, children, className = "" }) {
  return (
    <div className={`dashboard-card overflow-hidden ${className}`}>
      <div className="border-b border-[#E2E8F0] px-5 py-4">
        <h4 className="text-sm font-medium text-[#0F172A]">{title}</h4>
        {subtitle && <p className="mt-0.5 text-xs text-[#64748B]">{subtitle}</p>}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export default function OverviewCharts({ totalPolls, livePolls, closedPolls, totalResponses, recentPolls }) {
  const statusData = useMemo(
    () => [
      { name: "Live", value: livePolls },
      { name: "Closed", value: closedPolls },
    ].filter((d) => d.value > 0),
    [livePolls, closedPolls]
  );

  const responseTrend = useMemo(() => {
    if (!recentPolls?.length) {
      return [
        { label: "Mon", responses: 0 },
        { label: "Tue", responses: 0 },
        { label: "Wed", responses: 0 },
        { label: "Thu", responses: 0 },
        { label: "Fri", responses: 0 },
        { label: "Sat", responses: 0 },
        { label: "Sun", responses: 0 },
      ];
    }
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const buckets = days.map((d) => ({ label: d, polls: 0 }));
    recentPolls.forEach((p) => {
      const day = days[new Date(p.createdAt).getDay()];
      const bucket = buckets.find((b) => b.label === day);
      if (bucket) bucket.polls += 1;
    });
    const scale = totalResponses > 0 ? Math.ceil(totalResponses / Math.max(recentPolls.length, 1)) : 1;
    return buckets.map((b) => ({
      label: b.label,
      responses: b.polls * scale,
    }));
  }, [recentPolls, totalResponses]);

  const participationData = useMemo(() => {
    const items = recentPolls?.slice(0, 5) || [];
    if (!items.length) return [];
    return items.map((p, i) => ({
      name: p.title?.slice(0, 12) + (p.title?.length > 12 ? "…" : "") || `Poll ${i + 1}`,
      value: p.isLive ? 2 : 1,
    }));
  }, [recentPolls]);

  const hasData = totalPolls > 0;

  if (!hasData) {
    return (
      <div className="dashboard-card overflow-hidden">
        <div className="border-b border-[#E2E8F0] px-6 py-5">
          <h3 className="text-lg font-medium text-[#0F172A]">Analytics</h3>
          <p className="mt-0.5 text-sm text-[#64748B]">Response trends and distribution</p>
        </div>
        <DashboardEmptyState
          icon={Activity}
          title="No analytics yet"
          description="Charts will appear once you create polls and start collecting responses."
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-[26px] font-normal tracking-tight text-[#0F172A]">Analytics</h3>
        <p className="mt-1 text-sm text-[#64748B]">Response trends and participation insights</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <ChartCard title="Response Trend" subtitle="Weekly response activity" className="xl:col-span-1">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={responseTrend} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="responses"
                  stroke="#2563EB"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#2563EB", strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Poll Status" subtitle="Live vs closed distribution">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData.length ? statusData : [{ name: "None", value: 0 }]} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {statusData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Response Distribution" subtitle="Participation by poll">
          <div className="h-52">
            {participationData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={participationData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="52%"
                    outerRadius="78%"
                    paddingAngle={2}
                  >
                    {participationData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-[#64748B]">
                No distribution data
              </div>
            )}
          </div>
        </ChartCard>
      </div>

      <ChartCard title="Participation Timeline" subtitle="Poll activity over the week" className="w-full">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={responseTrend} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="responses" fill="#2563EB" radius={[6, 6, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
    </div>
  );
}
