import React, { useMemo } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { toast } from "react-toastify";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function CreatePoll({ navigate }) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      pollTitle: "",
      questionTitle: "",
      description: "",
      type: "mcq",    // "mcq" | "text"
      options: [{ value: "" }, { value: "" }], // at least 2 for mcq
      isLive: false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "options",
  });

  const type = watch("type");
  const canSubmit = useMemo(() => isValid && !isSubmitting, [isValid, isSubmitting]);

  const onSubmit = async (values) => {
    // Build payload to match backend model
    const payload = {
      pollTitle: values.pollTitle.trim(),
      questionTitle: values.questionTitle.trim(),
      description: values.description?.trim() || "",
      type: values.type,
      options:
        values.type === "mcq"
          ? values.options.map(o => (o?.value || "").trim()).filter(Boolean)
          : [],
      isLive: !!values.isLive,
    };

    // Extra client-side guard for MCQ options
    if (payload.type === "mcq" && payload.options.length < 2) {
      alert("MCQ requires at least 2 non-empty options.");
      return;
    }


    try {
      const token = localStorage.getItem("auth_token");
      const res = await fetch(`${API_BASE}/polls`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to create poll");

      toast.success("Poll Created Successfully!!")
      navigate("/creator-dashboard/polls");
    } catch (err) {
      toast.error("Failed to create poll");
    }
  };

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-black">Create Poll</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4">
        {/* Poll Title */}
        <div>
          <input
            className="input"
            placeholder="Poll title"
            {...register("pollTitle", {
              required: "Poll title is required",
              minLength: { value: 2, message: "Min 2 characters" },
            })}
          />
          {errors.pollTitle && (
            <p className="text-xs text-red-600 mt-1">{errors.pollTitle.message}</p>
          )}
        </div>

        {/* Description (optional) */}
        <div>
          <textarea
            className="input min-h-24"
            placeholder="Description (optional)"
            {...register("description")}
          />
        </div>

        {/* Question Title */}
        <div>
          <input
            className="input"
            placeholder="Question title"
            {...register("questionTitle", {
              required: "Question title is required",
              minLength: { value: 2, message: "Min 2 characters" },
            })}
          />
          {errors.questionTitle && (
            <p className="text-xs text-red-600 mt-1">{errors.questionTitle.message}</p>
          )}
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm mb-1 font-medium text-black">Type</label>
          <select
            className="input"
            {...register("type", { required: true })}
          >
            <option value="mcq">Multiple Choice (MCQ)</option>
            <option value="text">Open-ended (Text)</option>
          </select>
        </div>

        {/* Options (only for MCQ) */}
        {type === "mcq" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-black">Options</h3>
              <button
                type="button"
                className="btn-primary cursor-pointer"
                onClick={() => append({ value: "" })}
              >
                Add option
              </button>
            </div>

            {fields.length === 0 && (
              <p className="text-slate-800 text-sm">Add at least 2 options.</p>
            )}

            <div className="space-y-2">
              {fields.map((field, idx) => (
                <div key={field.id} className="flex gap-2">
                  <input
                    className="input flex-1"
                    placeholder={`Option ${idx + 1}`}
                    {...register(`options.${idx}.value`, {
                      required: "Option cannot be empty",
                      validate: v =>
                        (v?.trim()?.length || 0) > 0 || "Option cannot be empty",
                    })}
                  />
                  <button
                    type="button"
                    className="btn-primary cursor-pointer"
                    onClick={() => remove(idx)}
                    disabled={fields.length <= 2} // keep at least 2
                    title={fields.length <= 2 ? "MCQ needs at least 2 options" : "Remove"}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Group-level hint */}
            <p className="text-xs text-slate-800">
              MCQ requires at least <b>2</b> non-empty options.
            </p>
          </div>
        )}

        {/* isLive toggle (optional) */}
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register("isLive")} />
          <span className="text-sm text-slate-800">Set poll live immediately</span>
        </label>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <button
            type="submit"
            disabled={!canSubmit}
            className={`btn-primary cursor-pointer ${
              !canSubmit ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Creating..." : "Create Poll"}
          </button>
        </div>
      </form>
    </section>
  );
}
