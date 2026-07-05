import React, { useEffect, useMemo, useState, useCallback } from "react";
import {
  BarChart3,
  Radio,
  Users,
  MessageSquare,
  TrendingUp,
  Clock,
  Loader2,
  AlertCircle,
} from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import QuickActionsPanel from "../components/dashboard/QuickActionsPanel";
import RecentPollsTable from "../components/dashboard/RecentPollsTable";
import LivePollWidget from "../components/dashboard/LivePollWidget";
import OverviewCharts from "../components/dashboard/OverviewCharts";
import RecentActivity from "../components/dashboard/RecentActivity";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

function computeTrend(recentPolls, key) {
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recent = recentPolls.filter((p) => new Date(p.createdAt).getTime() > weekAgo).length;
  if (key === "polls" && recent > 0) return { trend: 1, label: `↑ ${recent} this week` };
  if (key === "live" && recentPolls.some((p) => p.isLive)) return { trend: 1, label: "Active now" };
  return { trend: 0, label: "No change" };
}

function LoadingSkeleton() {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-3">
      <Loader2 size={28} className="animate-spin text-[#2563EB]" />
      <p className="text-sm text-[#64748B]">Loading dashboard…</p>
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="dashboard-card flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FECACA] bg-[#FEF2F2]">
        <AlertCircle size={22} className="text-[#EF4444]" />
      </div>
      <h3 className="text-base font-medium text-[#0F172A]">Failed to load dashboard</h3>
      <p className="mt-1 max-w-sm text-sm text-[#64748B]">{message}</p>
      <button type="button" onClick={onRetry} className="dashboard-btn-primary mt-5">
        Retry
      </button>
    </div>
  );
}

export default function Overview({ navigate }) {
  const token = useMemo(() => localStorage.getItem("auth_token"), []);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [ending, setEnding] = useState(false);
  const [data, setData] = useState({
    totalPolls: 0,
    livePolls: 0,
    closedPolls: 0,
    totalResponses: 0,
    recentPolls: [],
  });

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setErr("");
      const res = await fetch(`${API_BASE}/polls/creator/overview`, {
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || "Failed to load overview");
      setData(json);
    } catch (e) {
      setErr(e.message || "Failed to load overview");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  const handleQuickAction = (actionId) => {
    const routes = {
      create: "create",
      duplicate: "polls",
      import: "templates",
      export: "polls",
      invite: "audience",
    };
    navigate(routes[actionId] || "create");
  };

  const handleEndPoll = async (poll) => {
    if (!poll?.id) return;
    try {
      setEnding(true);
      const res = await fetch(`${API_BASE}/polls/${poll.id}/live`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify({ isLive: false }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || "Failed to end poll");
      await load();
    } catch (e) {
      alert(e.message || "Failed to end poll");
    } finally {
      setEnding(false);
    }
  };

  if (loading) return <LoadingSkeleton />;
  if (err) return <ErrorState message={err} onRetry={load} />;

  const { totalPolls, livePolls, closedPolls, totalResponses, recentPolls } = data;
  const livePoll = recentPolls.find((p) => p.isLive) || null;

  const engagementRate =
    totalPolls > 0 ? `${Math.round((totalResponses / totalPolls) * 10) / 10}` : "0";
  const avgResponseTime = totalResponses > 0 ? "< 2 min" : "—";

  const pollsTrend = computeTrend(recentPolls, "polls");
  const liveTrend = computeTrend(recentPolls, "live");

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      {/* Page header */}
      <div>
        <h2 className="text-[32px] font-normal leading-tight tracking-tight text-[#0F172A] md:text-[48px]">
          Overview
        </h2>
        <p className="mt-2 text-base text-[#64748B]">
          Monitor your polls, track engagement, and manage live sessions.
        </p>
      </div>

      {/* Statistics */}
      <section aria-label="Statistics">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
          <StatCard
            icon={BarChart3}
            title="Total Polls"
            value={totalPolls}
            trend={pollsTrend.trend}
            trendLabel={pollsTrend.label}
          />
          <StatCard
            icon={Radio}
            title="Active Polls"
            value={livePolls}
            trend={liveTrend.trend}
            trendLabel={liveTrend.label}
          />
          <StatCard
            icon={Users}
            title="Participants"
            value={totalResponses > 0 ? totalResponses : "—"}
            trend={0}
            trendLabel={totalResponses > 0 ? "Based on responses" : undefined}
          />
          <StatCard
            icon={MessageSquare}
            title="Responses"
            value={totalResponses}
            trend={totalResponses > 0 ? 1 : 0}
            trendLabel={totalResponses > 0 ? "Collecting data" : "No responses yet"}
          />
          <StatCard
            icon={TrendingUp}
            title="Engagement Rate"
            value={engagementRate}
            trend={Number(engagementRate) > 0 ? 1 : 0}
            trendLabel={Number(engagementRate) > 0 ? "Per poll avg" : undefined}
          />
          <StatCard
            icon={Clock}
            title="Avg Response Time"
            value={avgResponseTime}
            trend={0}
            trendLabel={totalResponses > 0 ? "Estimated" : undefined}
          />
        </div>
      </section>

      {/* Middle: Activity + Live Poll */}
      <section className="grid gap-6 lg:grid-cols-2" aria-label="Activity and live poll">
        <RecentActivity recentPolls={recentPolls} onCreate={() => navigate("create")} />
        <LivePollWidget
          poll={livePoll}
          totalResponses={totalResponses}
          onEndPoll={handleEndPoll}
          ending={ending}
        />
      </section>

      {/* Analytics */}
      <section aria-label="Analytics">
        <OverviewCharts
          totalPolls={totalPolls}
          livePolls={livePolls}
          closedPolls={closedPolls}
          totalResponses={totalResponses}
          recentPolls={recentPolls}
        />
      </section>

      {/* Recent Polls */}
      <section aria-label="Recent polls">
        <RecentPollsTable polls={recentPolls} onCreate={() => navigate("create")} />
      </section>

      {/* Quick Actions */}
      <section aria-label="Quick actions">
        <QuickActionsPanel onAction={handleQuickAction} />
      </section>
    </div>
  );
}
