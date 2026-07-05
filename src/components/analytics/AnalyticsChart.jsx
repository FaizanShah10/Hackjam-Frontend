import React from "react";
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
  AreaChart,
  Area,
} from "recharts";
import AnalyticsEmptyState from "./AnalyticsEmptyState";

const tooltipStyle = {
  borderRadius: 8,
  border: "1px solid #E2E8F0",
  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)",
  fontSize: 12,
};

export default function AnalyticsChart({
  chartType,
  chartData,
  palette,
  showPercents,
  questionTitle,
  totalResponses,
}) {
  if (totalResponses === 0) {
    return (
      <div className="min-h-[420px] rounded-2xl border border-[#E2E8F0] bg-white">
        <AnalyticsEmptyState
          title="Waiting for participants"
          description="Share your join code to start collecting responses. This chart will update automatically every few seconds."
        />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#0F172A]">Response Distribution</h2>
        <p className="mt-0.5 text-sm text-[#64748B]">{questionTitle}</p>
      </div>

      <div className="h-[min(52vh,480px)] w-full min-h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "bar" ? (
            <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val) => [`${val}`, "Votes"]} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} animationDuration={500} maxBarSize={56}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={palette[i]} />
                ))}
              </Bar>
            </BarChart>
          ) : chartType === "line" ? (
            <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val) => [`${val}`, "Votes"]} />
              <Line
                type="monotone"
                dataKey="count"
                stroke={palette[0]}
                strokeWidth={2}
                dot={{ r: 4, fill: palette[0], strokeWidth: 0 }}
                activeDot={{ r: 6 }}
                animationDuration={500}
              />
            </LineChart>
          ) : chartType === "area" ? (
            <AreaChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val) => [`${val}`, "Votes"]} />
              <Area
                type="monotone"
                dataKey="count"
                stroke={palette[0]}
                fill={palette[0]}
                fillOpacity={0.12}
                strokeWidth={2}
                animationDuration={500}
              />
            </AreaChart>
          ) : (
            <PieChart>
              <Pie
                data={chartData}
                dataKey="count"
                nameKey="label"
                cx="50%"
                cy="50%"
                innerRadius="45%"
                outerRadius="75%"
                paddingAngle={2}
                label={({ name, value, percent }) =>
                  `${name || ""}: ${value}${
                    showPercents ? ` (${Math.round((percent || 0) * 100)}%)` : ""
                  }`
                }
                animationDuration={500}
              >
                {chartData.map((_, i) => (
                  <Cell key={i} fill={palette[i]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(val) => [`${val}`, "Votes"]} />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
