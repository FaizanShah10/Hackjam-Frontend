import React from "react";
import { BarChart3, LineChart, PieChart, AreaChart, Download, RefreshCw, Calendar } from "lucide-react";
import { PRESET_COLORS } from "./chartUtils";

const CHART_TYPES = [
  { id: "bar", label: "Bar", icon: BarChart3 },
  { id: "line", label: "Line", icon: LineChart },
  { id: "pie", label: "Pie", icon: PieChart },
  { id: "area", label: "Area", icon: AreaChart },
];

export default function ChartToolbar({
  chartType,
  onChartTypeChange,
  chartColor,
  onChartColorChange,
  showPercents,
  onShowPercentsChange,
  onExport,
  onRefresh,
  refreshing,
  dateRange,
  onDateRangeChange,
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
          {CHART_TYPES.map((type) => {
            const Icon = type.icon;
            const active = chartType === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => onChartTypeChange(type.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-all duration-200 ${
                  active
                    ? "bg-white font-medium text-[#0F172A] shadow-sm"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                <Icon size={14} strokeWidth={1.75} />
                <span className="hidden sm:inline">{type.label}</span>
              </button>
            );
          })}
        </div>

        <label className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-sm text-[#64748B]">
          <Calendar size={14} />
          <select
            value={dateRange}
            onChange={(e) => onDateRangeChange(e.target.value)}
            className="bg-transparent text-sm text-[#0F172A] outline-none"
            aria-label="Date range"
          >
            <option value="all">All time</option>
            <option value="today">Today</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-sm text-[#64748B] transition-colors hover:bg-[#F8FAFC]">
          <input
            type="checkbox"
            checked={showPercents}
            onChange={(e) => onShowPercentsChange(e.target.checked)}
            className="rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]/20"
          />
          Show %
        </label>

        <div className="hidden items-center gap-1.5 sm:flex">
          {PRESET_COLORS.slice(0, 4).map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => onChartColorChange(c.value)}
              title={c.name}
              className={`h-6 w-6 rounded-md border transition-transform hover:scale-105 ${
                chartColor === c.value ? "border-[#0F172A] ring-2 ring-[#0F172A]/10" : "border-[#E2E8F0]"
              }`}
              style={{ backgroundColor: c.value }}
            />
          ))}
          <input
            type="color"
            value={chartColor}
            onChange={(e) => onChartColorChange(e.target.value)}
            className="h-6 w-8 cursor-pointer rounded border border-[#E2E8F0] p-0"
            title="Custom color"
          />
        </div>

        <button
          type="button"
          onClick={onExport}
          className="dashboard-btn-secondary gap-1.5 px-3 py-1.5 text-sm"
        >
          <Download size={14} />
          <span className="hidden sm:inline">Export</span>
        </button>

        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshing}
          className="dashboard-btn-ghost gap-1.5 border border-[#E2E8F0] px-3 py-1.5 text-sm"
        >
          <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>
    </div>
  );
}
