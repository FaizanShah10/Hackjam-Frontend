import React, { useMemo } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { toast } from "react-toastify";
import CreatePollHeader from "../components/create-poll/CreatePollHeader";
import FormSection from "../components/create-poll/FormSection";
import PollTypeSelector from "../components/create-poll/PollTypeSelector";
import AnswerOptionsSection from "../components/create-poll/AnswerOptionsSection";
import LivePreviewPanel from "../components/create-poll/LivePreviewPanel";
import PublishingPanel from "../components/create-poll/PublishingPanel";
import CreatePollActionBar from "../components/create-poll/CreatePollActionBar";
import ValidationMessage from "../components/create-poll/ValidationMessage";
import ToggleSwitch from "../components/create-poll/ToggleSwitch";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function CreatePoll({ navigate }) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting, isValid, touchedFields },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      pollTitle: "",
      questionTitle: "",
      description: "",
      type: "mcq",
      options: [{ value: "" }, { value: "" }],
      isLive: false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "options",
  });

  const type = watch("type");
  const pollTitle = watch("pollTitle");
  const questionTitle = watch("questionTitle");
  const description = watch("description");
  const options = watch("options");
  const isLive = watch("isLive");

  const canSubmit = useMemo(() => isValid && !isSubmitting, [isValid, isSubmitting]);

  const checklist = useMemo(() => {
    const filledOptions = (options || []).filter((o) => o?.value?.trim()).length;
    return {
      title: (pollTitle?.trim()?.length || 0) >= 2,
      question: (questionTitle?.trim()?.length || 0) >= 2,
      options: type === "text" || filledOptions >= 2,
      publish: true,
    };
  }, [pollTitle, questionTitle, options, type]);

  const onSubmit = async (values) => {
    const payload = {
      pollTitle: values.pollTitle.trim(),
      questionTitle: values.questionTitle.trim(),
      description: values.description?.trim() || "",
      type: values.type,
      options:
        values.type === "mcq"
          ? values.options.map((o) => (o?.value || "").trim()).filter(Boolean)
          : [],
      isLive: !!values.isLive,
    };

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

      toast.success("Poll Created Successfully!!");
      navigate("/creator-dashboard/polls");
    } catch (err) {
      toast.error("Failed to create poll");
    }
  };

  const handleSaveDraft = handleSubmit((values) =>
    onSubmit({ ...values, isLive: false })
  );

  return (
    <div className="mx-auto max-w-[1400px] pb-28">
      <CreatePollHeader />

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8">
        <input type="checkbox" className="sr-only" {...register("isLive")} tabIndex={-1} aria-hidden="true" />
        <div className="grid gap-8 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_380px]">
          {/* Left column — builder */}
          <div className="space-y-6">
            {/* Section 1: Poll Information */}
            <FormSection
              title="Poll Information"
              description="Give your poll a clear title and define the question participants will answer."
            >
              <div className="space-y-6">
                <div>
                  <label htmlFor="pollTitle" className="block text-sm font-medium text-[#0F172A]">
                    Poll Title
                  </label>
                  <p className="mt-1 text-sm text-[#64748B]">
                    A short, descriptive name for your poll.
                  </p>
                  <input
                    id="pollTitle"
                    className="poll-builder-input mt-3 w-full"
                    placeholder="e.g. Team Standup Feedback"
                    {...register("pollTitle", {
                      required: "Poll title is required",
                      minLength: { value: 2, message: "Min 2 characters" },
                    })}
                  />
                  <ValidationMessage
                    error={errors.pollTitle}
                    isValid={!errors.pollTitle && (pollTitle?.trim()?.length || 0) >= 2}
                    showValid={!!touchedFields.pollTitle}
                  />
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-[#0F172A]">
                    Description
                    <span className="ml-1 font-normal text-[#64748B]">(optional)</span>
                  </label>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Provide context so participants understand the purpose.
                  </p>
                  <textarea
                    id="description"
                    className="poll-builder-input mt-3 min-h-[100px] w-full resize-y"
                    placeholder="Brief context for participants…"
                    {...register("description")}
                  />
                </div>

                <div>
                  <label htmlFor="questionTitle" className="block text-sm font-medium text-[#0F172A]">
                    Question
                  </label>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Ask one clear question. Keep it concise for better engagement.
                  </p>
                  <input
                    id="questionTitle"
                    className="poll-builder-input mt-3 w-full"
                    placeholder="e.g. What's your favorite framework?"
                    {...register("questionTitle", {
                      required: "Question title is required",
                      minLength: { value: 2, message: "Min 2 characters" },
                    })}
                  />
                  <ValidationMessage
                    error={errors.questionTitle}
                    isValid={!errors.questionTitle && (questionTitle?.trim()?.length || 0) >= 2}
                    showValid={!!touchedFields.questionTitle}
                  />
                </div>
              </div>
            </FormSection>

            {/* Section 2: Poll Type */}
            <FormSection
              title="Poll Type"
              description="Choose how participants will respond to your question."
            >
              <PollTypeSelector
                value={type}
                onChange={(val) => setValue("type", val, { shouldValidate: true })}
                register={register}
              />
            </FormSection>

            {/* Section 3: Answer Options */}
            {type === "mcq" && (
              <FormSection
                title="Answer Options"
                description="Add the choices participants can select from."
              >
                <AnswerOptionsSection
                  fields={fields}
                  register={register}
                  errors={errors}
                  onAppend={() => append({ value: "" })}
                  onRemove={remove}
                />
              </FormSection>
            )}

            {/* Publishing toggle (mobile — also in sidebar on desktop) */}
            <div className="rounded-3xl border border-slate-200/60 bg-white p-8 shadow-[0_20px_50px_rgba(15,23,42,.05)] lg:hidden">
              <h3 className="text-xl font-semibold text-[#0F172A]">Publishing Settings</h3>
              <p className="mt-1.5 text-sm text-[#64748B]">
                Control when your poll goes live.
              </p>
              <div className="mt-6">
                <ToggleSwitch
                  id="isLive-mobile"
                  checked={!!isLive}
                  onChange={(val) => setValue("isLive", val, { shouldValidate: true })}
                  label="Publish immediately after creation"
                  description="Participants can join instantly."
                />
              </div>
            </div>
          </div>

          {/* Right column — preview & publishing */}
          <aside className="space-y-4">
            <LivePreviewPanel
              pollTitle={pollTitle}
              questionTitle={questionTitle}
              description={description}
              type={type}
              options={options}
              isLive={isLive}
            />
            <div className="hidden lg:block">
              <PublishingPanel
                isLive={isLive}
                onToggleLive={(val) => setValue("isLive", val, { shouldValidate: true })}
                checklist={checklist}
                type={type}
              />
            </div>
          </aside>
        </div>

        <CreatePollActionBar
          onCancel={() => navigate("polls")}
          onSaveDraft={handleSaveDraft}
          isSubmitting={isSubmitting}
          canSubmit={canSubmit}
        />
      </form>
    </div>
  );
}
