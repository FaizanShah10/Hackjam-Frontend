import React from "react";
import { GripVertical, Trash2, Plus } from "lucide-react";

export default function AnswerOptionsSection({ fields, register, errors, onAppend, onRemove }) {
  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {fields.map((field, idx) => (
          <div
            key={field.id}
            className="group flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/50 p-4 transition-all duration-200 hover:border-[#CBD5E1] hover:bg-white hover:shadow-sm"
          >
            <button
              type="button"
              tabIndex={-1}
              className="cursor-grab text-[#CBD5E1] transition-colors hover:text-[#94A3B8]"
              aria-hidden="true"
            >
              <GripVertical size={18} strokeWidth={1.75} />
            </button>

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium text-[#64748B]">
              {idx + 1}
            </div>

            <div className="min-w-0 flex-1">
              <label htmlFor={`option-${idx}`} className="sr-only">
                Option {idx + 1}
              </label>
              <input
                id={`option-${idx}`}
                className="poll-builder-input w-full"
                placeholder={`Option ${idx + 1}`}
                {...register(`options.${idx}.value`, {
                  required: "Option cannot be empty",
                  validate: (v) =>
                    (v?.trim()?.length || 0) > 0 || "Option cannot be empty",
                })}
              />
              {errors?.options?.[idx]?.value && (
                <p className="mt-1 text-xs text-[#EF4444]">
                  {errors.options[idx].value.message}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onRemove(idx)}
              disabled={fields.length <= 2}
              title={fields.length <= 2 ? "MCQ needs at least 2 options" : "Remove option"}
              className="rounded-lg p-2 text-[#94A3B8] transition-all hover:bg-[#FEF2F2] hover:text-[#EF4444] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#94A3B8]"
              aria-label={`Remove option ${idx + 1}`}
            >
              <Trash2 size={18} strokeWidth={1.75} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onAppend}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#E2E8F0] bg-white px-6 py-4 text-sm font-medium text-[#64748B] transition-all duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF]/50 hover:text-[#2563EB] hover:scale-[1.01]"
      >
        <Plus size={18} strokeWidth={2} />
        Add Another Option
      </button>

      <p className="text-xs text-[#64748B]">
        Multiple choice requires at least <span className="font-medium text-[#0F172A]">2</span> non-empty options.
      </p>
    </div>
  );
}
