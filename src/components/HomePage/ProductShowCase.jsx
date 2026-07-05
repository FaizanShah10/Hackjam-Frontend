import {
    BarChart3,
    PieChart,
    Users,
    Activity,
    Vote,
    ArrowRight,
  } from "lucide-react";
  
  export default function ProductShowcase() {
    return (
      <section className="relative overflow-hidden bg-transparent py-28">
        {/* Background */}
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-violet-300/20 blur-3xl" />
  
        <div className="mx-auto max-w-7xl px-6">
  
          {/* Heading */}
  
          <div className="mx-auto mb-20 max-w-3xl text-center">
  
            <span className="inline-flex rounded-full border border-blue-200 bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700">
              Live Dashboard Preview
            </span>
  
            <h2 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
              Watch Your Audience Come Alive
            </h2>
  
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Responses appear instantly, charts update in real time, and every
              interaction becomes valuable insight for better decisions.
            </p>
          </div>
  
          {/* Layout */}
  
          <div className="grid items-center gap-16 lg:grid-cols-2">
  
            {/* Dashboard */}
  
            <div className="relative">
  
              <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">
  
                {/* Header */}
  
                <div className="mb-8 flex items-center justify-between">
  
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      Live Analytics Dashboard
                    </h3>
  
                    <p className="mt-1 text-sm text-slate-500">
                      Session #483921
                    </p>
                  </div>
  
                  <div className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    ● Live
                  </div>
  
                </div>
  
                {/* Top Stats */}
  
                <div className="grid grid-cols-2 gap-4">
  
                  {[
                    {
                      icon: Users,
                      value: "1,284",
                      label: "Participants",
                    },
                    {
                      icon: Vote,
                      value: "97%",
                      label: "Participation",
                    },
                    {
                      icon: Activity,
                      value: "648",
                      label: "Votes / min",
                    },
                    {
                      icon: PieChart,
                      value: "14",
                      label: "Active Polls",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
                    >
                      <item.icon className="mb-3 h-6 w-6 text-blue-600" />
  
                      <div className="text-3xl font-bold text-slate-900">
                        {item.value}
                      </div>
  
                      <div className="mt-1 text-sm text-slate-500">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
  
                {/* Fake Chart */}
  
                <div className="mt-10">
  
                  <div className="mb-4 flex items-center justify-between">
  
                    <h4 className="font-semibold text-slate-900">
                      Poll Results
                    </h4>
  
                    <span className="text-sm text-slate-500">
                      Live Updating
                    </span>
  
                  </div>
  
                  {[
                    { label: "React", width: "92%" },
                    { label: "Vue", width: "62%" },
                    { label: "Angular", width: "34%" },
                    { label: "Svelte", width: "18%" },
                  ].map((item) => (
                    <div key={item.label} className="mb-5">
  
                      <div className="mb-2 flex justify-between text-sm">
  
                        <span>{item.label}</span>
  
                        <span>{item.width}</span>
  
                      </div>
  
                      <div className="h-3 rounded-full bg-slate-100">
  
                        <div
                          className="h-3 rounded-full bg-gradient-to-r from-blue-600 to-violet-600"
                          style={{ width: item.width }}
                        />
  
                      </div>
  
                    </div>
                  ))}
  
                </div>
              </div>
  
              {/* Floating Cards */}
  
              <div className="absolute -left-10 top-24 rounded-2xl bg-white p-5 shadow-xl">
  
                <div className="text-sm text-slate-500">
                  New Participants
                </div>
  
                <div className="mt-1 text-3xl font-bold text-green-600">
                  +26
                </div>
  
              </div>
  
              <div className="absolute -right-10 bottom-20 rounded-2xl bg-white p-5 shadow-xl">
  
                <BarChart3 className="mb-2 h-6 w-6 text-blue-600" />
  
                <div className="text-sm text-slate-500">
                  Response Rate
                </div>
  
                <div className="text-2xl font-bold text-slate-900">
                  97%
                </div>
  
              </div>
  
            </div>
  
            {/* Right Content */}
  
            <div>
  
              <span className="inline-flex rounded-full bg-violet-100 px-4 py-1 text-sm font-medium text-violet-700">
                Powerful Insights
              </span>
  
              <h3 className="mt-5 text-4xl font-bold text-slate-900">
                Every Vote Tells a Story.
              </h3>
  
              <p className="mt-6 text-lg leading-8 text-slate-600">
                PollFusion doesn't stop at collecting responses. Every interaction
                is transformed into meaningful analytics that help you understand
                participation, engagement, and trends as they happen.
              </p>
  
              <div className="mt-10 space-y-6">
  
                {[
                  "Live charts update instantly",
                  "Track audience engagement in real time",
                  "Monitor participation rates",
                  "Visualize responses with beautiful graphs",
                  "Export insights after every session",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                      ✓
                    </div>
  
                    <span className="text-lg text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
  
              </div>
  
              <button className="mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-4 font-semibold text-white transition hover:scale-105">
  
                Explore Dashboard
  
                <ArrowRight size={18} />
  
              </button>
  
            </div>
  
          </div>
  
        </div>
      </section>
    );
  }