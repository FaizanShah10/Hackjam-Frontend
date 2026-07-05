import { useState } from "react";
import {
  ChevronDown,
  HelpCircle,
  MessageCircleMore,
  ShieldCheck,
} from "lucide-react";

const faqs = [
  {
    question: "Do participants need to create an account?",
    answer:
      "No. Participants simply enter the unique 6-digit session code and can immediately start voting. No registration, downloads, or installations are required.",
  },
  {
    question: "Can participants join from mobile devices?",
    answer:
      "Yes. PollFusion works seamlessly on phones, tablets, and desktops directly in the browser, providing a fully responsive experience.",
  },
  {
    question: "How many participants can join a poll?",
    answer:
      "PollFusion is designed to scale for classrooms, company meetings, conferences, workshops, and large live events with many simultaneous participants.",
  },
  {
    question: "Are results updated in real time?",
    answer:
      "Yes. Every vote is reflected instantly in the creator dashboard through live charts, percentages, and response analytics.",
  },
  {
    question: "Can I review analytics after the session ends?",
    answer:
      "Absolutely. Every session includes detailed insights including participation, poll responses, engagement metrics, and historical results.",
  },
  {
    question: "Is PollFusion secure?",
    answer:
      "Yes. Every polling session is isolated using a unique session code and secure backend architecture to ensure reliable and accurate voting.",
  },
];

export default function FAQSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-transparent py-28">
      {/* Background */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-violet-100/40 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto mb-20 max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <HelpCircle size={16} />
            Frequently Asked Questions
          </div>

          <h2 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
            Everything You Need to Know
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Have questions? We've answered the most common ones to help you get
            started with confidence.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">

          {/* FAQ */}

          <div className="space-y-5">

            {faqs.map((faq, index) => {
              const open = active === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
                >
                  <button
                    onClick={() => setActive(open ? -1 : index)}
                    className="flex w-full items-center justify-between px-7 py-6 text-left"
                  >
                    <h3 className="text-lg font-semibold text-slate-900">
                      {faq.question}
                    </h3>

                    <ChevronDown
                      className={`transition duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-500 ${
                      open
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-7 pb-6 text-slate-600 leading-8">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}