import React from "react";
import {
  Users,
  Clock3,
  Vote,
  Activity,
} from "lucide-react";

export default function Audience() {
  const data = [
    {
      id: "u1",
      name: "Guest 1",
      joined: "2 min ago",
      votes: 3,
      status: "Active",
    },
    {
      id: "u2",
      name: "Guest 2",
      joined: "5 min ago",
      votes: 1,
      status: "Active",
    },
  ];

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">
            Audience Management
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
            Participants
          </h1>

          <p className="mt-2 max-w-2xl text-slate-500">
            View everyone who has joined your poll and monitor
            participation in real time.
          </p>
        </div>
      </div>

      {/* Summary Cards */}

      <div className="grid gap-5 md:grid-cols-3">
        <SummaryCard
          icon={<Users size={20} />}
          title="Total Participants"
          value={data.length}
        />

        <SummaryCard
          icon={<Vote size={20} />}
          title="Total Votes"
          value={data.reduce((a, b) => a + b.votes, 0)}
        />

        <SummaryCard
          icon={<Activity size={20} />}
          title="Active Users"
          value={data.filter((d) => d.status === "Active").length}
        />
      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Live Audience
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Participants currently connected to your poll.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-slate-50 text-left">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Participant
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Joined
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Votes
                </th>

                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {data.map((user) => (
                <tr
                  key={user.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                        {user.name.charAt(0)}
                      </div>

                      <div>
                        <p className="font-medium text-slate-900">
                          {user.name}
                        </p>

                        <p className="text-sm text-slate-500">
                          {user.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock3 size={16} />
                      {user.joined}
                    </div>
                  </td>

                  <td className="px-6 py-5 font-semibold text-slate-900">
                    {user.votes}
                  </td>

                  <td className="px-6 py-5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                      <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function SummaryCard({ icon, title, value }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
        {icon}
      </div>

      <p className="mt-5 text-sm text-slate-500">
        {title}
      </p>

      <h3 className="mt-1 text-3xl font-bold text-slate-900">
        {value}
      </h3>
    </div>
  );
}