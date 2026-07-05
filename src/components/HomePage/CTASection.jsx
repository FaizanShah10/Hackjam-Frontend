import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  BarChart3,
  Users,
  Hash,
} from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700" />

      <div className="absolute -top-32 left-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute -bottom-40 right-0 h-[450px] w-[450px] rounded-full bg-violet-400/20 blur-3xl" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(to right, white 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-5xl rounded-[36px] border border-white/15 bg-white/10 p-10 backdrop-blur-xl shadow-[0_25px_70px_rgba(0,0,0,0.25)] lg:p-16">

          {/* Badge */}

          <div className="flex justify-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white">
              <Sparkles size={16} />
              Start Engaging Your Audience Today
            </div>

          </div>

          {/* Heading */}

          <h2 className="mx-auto mt-8 max-w-4xl text-center text-5xl font-bold leading-tight tracking-tight text-white lg:text-6xl">
            Create Interactive Polls
            <br />
            That People Actually Want to Participate In.
          </h2>

          {/* Description */}

          <p className="mx-auto mt-8 max-w-3xl text-center text-lg leading-8 text-blue-100">
            Launch your first poll in less than a minute, invite participants
            using a simple 6-digit code, and watch responses appear live with
            beautiful analytics that help you make better decisions.
          </p>

          {/* Benefits */}

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">

              <Hash className="mb-5 text-cyan-300" size={32} />

              <h3 className="text-lg font-semibold text-white">
                No Sign-Up for Participants
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100">
                Participants simply enter a 6-digit code and instantly join your
                live session.
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">

              <Users className="mb-5 text-cyan-300" size={32} />

              <h3 className="text-lg font-semibold text-white">
                Engage Any Audience
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100">
                Perfect for classrooms, business meetings, conferences,
                hackathons, workshops, and community events.
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">

              <BarChart3 className="mb-5 text-cyan-300" size={32} />

              <h3 className="text-lg font-semibold text-white">
                Real-Time Insights
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100">
                Monitor participation, analyze responses, and make informed
                decisions with live dashboards.
              </p>

            </div>

          </div>

          {/* CTA */}

          <div className="mt-16 flex flex-col items-center justify-center gap-5 sm:flex-row">

            <button className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-semibold text-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-2xl">

              Create Your First Poll

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

            </button>

            <button className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-lg font-medium text-white transition-all duration-300 hover:bg-white/20">
              Join a Live Session
            </button>

          </div>

          {/* Trust Indicators */}

          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-blue-100">

            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-300" />
              Free to Get Started
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-300" />
              No Credit Card Required
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-300" />
              Join from Any Device
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}