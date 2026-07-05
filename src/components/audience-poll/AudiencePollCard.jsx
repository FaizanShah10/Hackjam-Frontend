import React from "react";
import { ArrowRight } from "lucide-react";
import PollStatusBadge from "./PollStatusBadge";
import ParticipantForm from "./ParticipantForm";
import McqOptions from "./McqOptions";
import TextResponseInput from "./TextResponseInput";
import ThankYouCard from "./ThankYouCard";
import LiveResultsPanel from "./LiveResultsPanel";

export default function AudiencePollCard({
  poll,
  code,
  name,
  email,
  onNameChange,
  onEmailChange,
  picked,
  onPick,
  text,
  onTextChange,
  submitted,
  submitting,
  onSubmit,
  summary,
}) {
  return (
    <div className="w-full max-w-3xl">
      {/* Brand */}
      <div className="mb-6 text-center">
        <p className="text-lg font-bold tracking-tight text-[#0F172A]">
          Poll<span className="text-[#2563EB]">Fusion</span>
        </p>
        <p className="mt-1 text-xs text-[#64748B]">Join code · {code}</p>
      </div>

      <div className="rounded-3xl border border-slate-200/60 bg-white shadow-[0_20px_50px_rgba(15,23,42,.05)]">
        {/* Header */}
        <div className="border-b border-[#E2E8F0] px-6 py-5 sm:px-8 sm:py-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
                {poll.pollTitle}
              </h1>
              {poll.description && (
                <p className="mt-2 text-sm text-[#64748B]">{poll.description}</p>
              )}
            </div>
            <PollStatusBadge isLive={poll.isLive} />
          </div>
        </div>

        <div className="grid gap-0 lg:grid-cols-[1fr_300px]">
          {/* Main content */}
          <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                Question
              </p>
              <h2 className="mt-2 text-lg font-medium leading-snug text-[#0F172A]">
                {poll.questionTitle}
              </h2>
            </div>

            {!submitted && (
              <>
                <ParticipantForm
                  name={name}
                  email={email}
                  onNameChange={onNameChange}
                  onEmailChange={onEmailChange}
                />

                {poll.type === "mcq" && (
                  <div>
                    <p className="mb-3 text-sm font-medium text-[#0F172A]">
                      Select your answer
                    </p>
                    <McqOptions
                      options={poll.options}
                      picked={picked}
                      onPick={onPick}
                    />
                  </div>
                )}

                {poll.type === "text" && (
                  <TextResponseInput value={text} onChange={onTextChange} />
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    className="dashboard-btn-primary gap-2 px-6 py-2.5 disabled:cursor-not-allowed disabled:opacity-60"
                    onClick={onSubmit}
                    disabled={submitting || !poll.isLive}
                  >
                    {submitting ? "Submitting…" : "Submit Response"}
                    {!submitting && <ArrowRight size={16} />}
                  </button>
                </div>

                {!poll.isLive && (
                  <p className="text-center text-sm text-[#64748B]">
                    This poll is closed and no longer accepting responses.
                  </p>
                )}
              </>
            )}

            {submitted && <ThankYouCard />}
          </div>

          {/* Sidebar results */}
          {(submitted || poll.type === "text") && summary && (
            <aside className="border-t border-[#E2E8F0] bg-[#F8FAFC]/40 p-6 lg:border-l lg:border-t-0">
              <LiveResultsPanel poll={poll} summary={summary} picked={picked} />
            </aside>
          )}
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-[#94A3B8]">
        Powered by PollFusion · Your response is anonymous to other participants
      </p>
    </div>
  );
}
