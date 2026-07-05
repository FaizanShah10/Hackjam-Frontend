import React from "react";
import { ArrowRight } from "lucide-react";

export default function CreatePollActionBar({
  onCancel,
  onSaveDraft,
  isSubmitting,
  canSubmit,
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] flex-col-reverse items-stretch justify-between gap-3 px-4 py-4 sm:flex-row sm:items-center md:px-8">
        <button
          type="button"
          onClick={onCancel}
          className="dashboard-btn-ghost justify-center px-6 py-2.5 text-sm"
        >
          Cancel
        </button>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onSaveDraft}
            disabled={isSubmitting}
            className="dashboard-btn-secondary justify-center px-6 py-2.5 text-sm disabled:opacity-50"
          >
            {isSubmitting ? "Saving…" : "Save Draft"}
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="dashboard-btn-primary justify-center px-6 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Publishing…" : "Publish Poll"}
            {!isSubmitting && <ArrowRight size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
