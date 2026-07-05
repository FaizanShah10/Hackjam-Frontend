import React, { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AnalyticsHeader from "../components/analytics/AnalyticsHeader";
import StatsRow from "../components/analytics/StatsRow";
import ChartToolbar from "../components/analytics/ChartToolbar";
import AnalyticsChart from "../components/analytics/AnalyticsChart";
import BreakdownCard from "../components/analytics/BreakdownCard";
import InsightsCard from "../components/analytics/InsightsCard";
import PollSummaryCard from "../components/analytics/PollSummaryCard";
import LiveFeedCard from "../components/analytics/LiveFeedCard";
import ResponsesTable from "../components/analytics/ResponsesTable";
import AnalyticsLoading from "../components/analytics/AnalyticsLoading";
import AnalyticsError from "../components/analytics/AnalyticsError";
import {
  PRESET_COLORS,
  makePunchyPalette,
  buildChartData,
  computeInsights,
  exportChartCsv,
} from "../components/analytics/chartUtils";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

const GUEST_NAMES = ["Guest", "Sarah", "Ahmed", "Alex", "Jordan", "Taylor", "Morgan", "Casey"];

function filterByDateRange(items, range, dateKey = "createdAt") {
  if (!range || range === "all") return items;
  const now = Date.now();
  const limits = { today: 86400000, "7d": 7 * 86400000, "30d": 30 * 86400000 };
  const ms = limits[range];
  if (!ms) return items;
  return items.filter((item) => now - new Date(item[dateKey]).getTime() <= ms);
}

export default function Analytics() {
  const { id } = useParams();
  const token = useMemo(() => localStorage.getItem("auth_token"), []);
  const [poll, setPoll] = useState(null);
  const [textResponses, setTextResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const [chartType, setChartType] = useState("bar");
  const [chartColor, setChartColor] = useState(PRESET_COLORS[0].value);
  const [showPercents, setShowPercents] = useState(true);
  const [dateRange, setDateRange] = useState("all");
  const [refreshing, setRefreshing] = useState(false);
  const [feedEvents, setFeedEvents] = useState([]);
  const [responseDelta, setResponseDelta] = useState(0);

  const prevResponsesRef = useRef(0);
  const prevTextIdsRef = useRef(new Set());
  const guestCounterRef = useRef(31);

  const headers = useMemo(
    () => ({
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    }),
    [token]
  );

  const pushFeedEvent = useCallback((type, text) => {
    setFeedEvents((prev) => [
      { id: `${Date.now()}-${Math.random()}`, type, text, time: new Date() },
      ...prev,
    ].slice(0, 25));
  }, []);

  const loadPoll = async () => {
    const pRes = await fetch(`${API_BASE}/polls/${id}`, { headers, credentials: "include" });
    const pData = await pRes.json();
    if (!pRes.ok) throw new Error(pData?.message || "Failed to load poll");

    const newPoll = pData.poll;
    const newTotal =
      typeof newPoll.totalResponses === "number"
        ? newPoll.totalResponses
        : Array.isArray(newPoll.optionCounts)
          ? newPoll.optionCounts.reduce((a, b) => a + (b || 0), 0)
          : 0;

    if (prevResponsesRef.current > 0 && newTotal > prevResponsesRef.current) {
      const diff = newTotal - prevResponsesRef.current;
      setResponseDelta(diff);
      for (let i = 0; i < diff; i++) {
        const name = GUEST_NAMES[Math.floor(Math.random() * GUEST_NAMES.length)];
        const num = guestCounterRef.current++;
        pushFeedEvent("voted", i === 0 ? `${name} voted` : `Guest ${num} voted`);
      }
    } else if (prevResponsesRef.current === 0 && newTotal > 0) {
      pushFeedEvent("joined", `Guest ${guestCounterRef.current++} joined`);
      pushFeedEvent("voted", "First response received");
    }

    prevResponsesRef.current = newTotal;
    setPoll(newPoll);

    if (newPoll?.type === "text") {
      try {
        const rRes = await fetch(`${API_BASE}/polls/${id}/responses?limit=50&page=1`, {
          headers,
          credentials: "include",
        });
        const rData = await rRes.json();
        if (rRes.ok) {
          const items = rData.items || [];
          items.forEach((item) => {
            if (!prevTextIdsRef.current.has(item.id)) {
              prevTextIdsRef.current.add(item.id);
              if (prevTextIdsRef.current.size > 1) {
                pushFeedEvent("voted", "New text response received");
              }
            }
          });
          setTextResponses(items);
        }
      } catch {
        /* text responses optional */
      }
    } else {
      setTextResponses([]);
    }
  };

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        setErr("");
        await loadPoll();
      } catch (e) {
        setErr(e.message || "Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (!id) return;
    const t = setInterval(() => {
      loadPoll().catch(() => {});
    }, 3000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, headers]);

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      await loadPoll();
    } catch {
      /* silent on background refresh failure */
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) return <AnalyticsLoading />;
  if (err || !poll) {
    return (
      <AnalyticsError
        message={err || "Poll not found"}
        onBack={() => navigate("/creator-dashboard")}
      />
    );
  }

  const { totalResponses, chartData } = buildChartData(poll);
  const filteredTextResponses = filterByDateRange(textResponses, dateRange);
  const palette = makePunchyPalette(chartColor, chartData.length);
  const insights = computeInsights(chartData, totalResponses);

  return (
    <div className="mx-auto max-w-[1400px] space-y-6 bg-[#F8FAFC] pb-8">
      <AnalyticsHeader
        poll={poll}
        totalResponses={totalResponses}
        onBack={() => navigate("/creator-dashboard")}
      />

      <StatsRow
        totalResponses={totalResponses}
        poll={poll}
        insights={insights}
        responseDelta={responseDelta}
      />

      {poll.type === "mcq" ? (
        <>
          <ChartToolbar
            chartType={chartType}
            onChartTypeChange={setChartType}
            chartColor={chartColor}
            onChartColorChange={setChartColor}
            showPercents={showPercents}
            onShowPercentsChange={setShowPercents}
            onExport={() => exportChartCsv(chartData, poll.pollTitle)}
            onRefresh={handleRefresh}
            refreshing={refreshing}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />

          <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
            <div className="space-y-6">
              <AnalyticsChart
                chartType={chartType}
                chartData={chartData}
                palette={palette}
                showPercents={showPercents}
                questionTitle={poll.questionTitle}
                totalResponses={totalResponses}
              />

              <div className="grid gap-6 lg:grid-cols-2">
                <InsightsCard
                  insights={insights}
                  totalResponses={totalResponses}
                  isLive={poll.isLive}
                />
                <LiveFeedCard events={feedEvents} isLive={poll.isLive} />
              </div>

              <BreakdownCard
                chartData={chartData}
                palette={palette}
                showPercents={showPercents}
                totalResponses={totalResponses}
              />
            </div>

            <aside>
              <PollSummaryCard poll={poll} totalResponses={totalResponses} />
            </aside>
          </div>
        </>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            <ResponsesTable
              questionTitle={poll.questionTitle}
              textResponses={filteredTextResponses}
              totalResponses={totalResponses}
            />
            <LiveFeedCard events={feedEvents} isLive={poll.isLive} />
          </div>
          <aside>
            <PollSummaryCard poll={poll} totalResponses={totalResponses} />
          </aside>
        </div>
      )}
    </div>
  );
}
