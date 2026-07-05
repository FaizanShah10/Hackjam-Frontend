import React, { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useForm, useWatch, useFieldArray } from "react-hook-form";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.css";
import {
  MoreHorizontal,
  Copy,
  Check,
  Clock3,
  BarChart3,
  ListChecks,
  Play,
  Square,
  Pencil,
  Trash2,
  X,
  GripVertical,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

/* ============================================================
   Small presentational pieces
   ============================================================ */

function StatusBadge({ live }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
        live
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${
          live ? "bg-emerald-500" : "bg-slate-400"
        }`}
      />
      {live ? "Live" : "Draft"}
    </span>
  );
}

function timeAgo(isoOrDate) {
  try {
    const d = new Date(isoOrDate);
    const s = Math.floor((Date.now() - d.getTime()) / 1000);
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    const dd = Math.floor(h / 24);
    if (dd < 7) return `${dd}d ago`;
    return d.toLocaleDateString();
  } catch {
    return "";
  }
}

/* ============================================================
   PollCard
   ============================================================ */

export default function PollCard({ poll, onOpen, onStart, onClose, onDeleted, onDeleteFailed }) {
  const token = useMemo(() => localStorage.getItem("auth_token"), []);
  const [localPoll, setLocalPoll] = useState(poll);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    setLocalPoll(poll);
  }, [poll]);

  // BUG FIX: kebab menu had no outside-click / escape handling.
  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e) => {
      if (menuRef.current?.contains(e.target) || menuBtnRef.current?.contains(e.target)) return;
      setMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // BUG FIX: clipboard failures were swallowed silently with an empty catch.
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(localPoll.code || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      toast.error("Couldn't copy the code — copy it manually.");
    }
  };

  // BUG FIX: Start/Close previously mutated localPoll optimistically with
  // zero rollback path. If onStart/onClose fails against the backend, the
  // card silently lies about poll state. Now it reverts and tells the user.
  const handleToggleLive = async (nextLive) => {
    if (isToggling) return;
    setIsToggling(true);
    setLocalPoll((p) => ({ ...p, isLive: nextLive }));
    try {
      if (nextLive) {
        await onStart?.(localPoll);
      } else {
        await onClose?.(localPoll);
      }
    } catch (e) {
      if (mountedRef.current) {
        setLocalPoll((p) => ({ ...p, isLive: !nextLive }));
        toast.error(e?.message || `Failed to ${nextLive ? "start" : "close"} poll`);
      }
    } finally {
      if (mountedRef.current) setIsToggling(false);
    }
  };

  // BUG FIX: the loading Swal was configured with allowOutsideClick: false,
  // allowEscapeKey: false, and showConfirmButton: false, then the code did
  // `(await loadingModal).close?.()` — but Swal.fire()'s promise only
  // resolves once the modal is closed, and nothing here was capable of
  // closing it. That await could hang indefinitely. Fixed by calling
  // Swal.close() directly instead of awaiting the fire() promise.
  const askDelete = async () => {
    const result = await Swal.fire({
      title: "Delete this poll?",
      text: "This cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
      reverseButtons: true,
      focusCancel: true,
    });

    if (!result.isConfirmed) return;

    setIsDeleting(true);

    Swal.fire({
      title: "Deleting…",
      allowOutsideClick: false,
      allowEscapeKey: false,
      didOpen: () => Swal.showLoading(),
      showConfirmButton: false,
    });

    try {
      const res = await fetch(`${API_BASE}/polls/${localPoll.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
      });

      let data = {};
      try {
        data = await res.json();
      } catch {}

      if (!res.ok) throw new Error(data?.message || "Failed to delete");

      Swal.close();
      onDeleted?.(localPoll.id);
      await Swal.fire({
        title: "Deleted!",
        text: "Poll deleted successfully.",
        icon: "success",
        timer: 1400,
        showConfirmButton: false,
      });
    } catch (e) {
      onDeleteFailed?.(localPoll);
      Swal.close();
      await Swal.fire({
        title: "Error",
        text: e?.message || "Failed to delete poll",
        icon: "error",
      });
    } finally {
      if (mountedRef.current) setIsDeleting(false);
    }
  };

  const optionCount = localPoll.options?.length || 0;
  const isMcq = localPoll.type === "mcq";

  return (
    <div
      className={`group relative flex flex-col bg-white border border-slate-200/60 rounded-3xl p-6
      shadow-[0_20px_50px_rgba(15,23,42,.06)] transition-all duration-300
      hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl
      ${isDeleting ? "opacity-60 pointer-events-none" : ""}`}
    >
      {/* Kebab */}
      <div className="absolute right-4 top-4">
        <button
          ref={menuBtnRef}
          onClick={() => setMenuOpen((v) => !v)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label="Poll options"
          className="h-9 w-9 flex items-center justify-center rounded-full text-slate-400
          hover:bg-slate-100 hover:text-slate-700 transition-colors focus:outline-none
          focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <MoreHorizontal size={18} />
        </button>
        {menuOpen && (
          <div
            ref={menuRef}
            role="menu"
            className="absolute right-0 mt-2 z-10 w-40 rounded-2xl border border-slate-100 bg-white
            shadow-lg py-1.5 overflow-hidden"
          >
            <button
              role="menuitem"
              className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-sm text-slate-700
              hover:bg-slate-50 focus:outline-none focus-visible:bg-slate-50"
              onClick={() => {
                setMenuOpen(false);
                setEditOpen(true);
              }}
            >
              <Pencil size={15} className="text-slate-400" />
              Edit
            </button>
            <button
              role="menuitem"
              className="w-full flex items-center gap-2.5 text-left px-4 py-2.5 text-sm text-red-600
              hover:bg-red-50 focus:outline-none focus-visible:bg-red-50"
              onClick={() => {
                setMenuOpen(false);
                askDelete();
              }}
            >
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Header */}
      <div className="pr-10">
        <StatusBadge live={!!localPoll.isLive} />
        <h3
          className="mt-3 text-xl font-semibold text-slate-900 truncate"
          title={localPoll.title}
        >
          {localPoll.title}
        </h3>
        <p className="mt-1 text-sm text-slate-500 truncate" title={localPoll.question}>
          {localPoll.question}
        </p>
      </div>

      <div className="my-5 h-px bg-slate-100" />

      {/* Join code */}
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Join Code</p>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="font-mono font-bold text-lg tracking-widest text-slate-900">
            {localPoll.code}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium
            transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              copied
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {copied ? (
              <>
                <Check size={13} /> Copied
              </>
            ) : (
              <>
                <Copy size={13} /> Copy
              </>
            )}
          </button>
        </div>
      </div>

      <div className="my-5 h-px bg-slate-100" />

      {/* Metadata row */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <BarChart3 size={15} className="text-slate-400" />
        <span>{isMcq ? "Multiple Choice" : "Open Text"}</span>
        {isMcq && (
          <>
            <span className="text-slate-300">•</span>
            <ListChecks size={15} className="text-slate-400" />
            <span>{optionCount} Options</span>
          </>
        )}
        <span className="text-slate-300">•</span>
        <Clock3 size={15} className="text-slate-400" />
        <span>{timeAgo(localPoll.createdAt)}</span>
      </div>

      <div className="my-5 h-px bg-slate-100" />

      {/* Actions */}
      <div className="flex items-center justify-between gap-3">
        <Link
          to={`/creator-dashboard/analytics/${localPoll.id}`}
          onClick={() => onOpen?.(localPoll)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600
          hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
          rounded-md transition-transform group-hover:translate-x-0.5"
        >
          View Analytics <span aria-hidden>→</span>
        </Link>

        {!localPoll.isLive ? (
          <button
            onClick={() => handleToggleLive(true)}
            disabled={isToggling}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm
            font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors
            focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Play size={14} /> {isToggling ? "Starting…" : "Start Poll"}
          </button>
        ) : (
          <button
            onClick={() => handleToggleLive(false)}
            disabled={isToggling}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2
            text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors
            focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Square size={14} /> {isToggling ? "Closing…" : "Close Poll"}
          </button>
        )}
      </div>

      {/* Edit Modal */}
      {editOpen && (
        <EditPollModal
          poll={localPoll}
          onClose={() => setEditOpen(false)}
          onSaved={(updated) => {
            const mapped = {
              id: updated._id || localPoll.id,
              title: updated.pollTitle,
              question: updated.questionTitle,
              description: updated.description,
              type: updated.type,
              options: updated.options || [],
              isLive: !!updated.isLive,
              code: updated.code || localPoll.code,
              createdAt: updated.createdAt || localPoll.createdAt,
            };
            setLocalPoll(mapped);
            setEditOpen(false);
          }}
        />
      )}
    </div>
  );
}

/* ============================================================
   Edit Modal
   ============================================================ */

function EditPollModal({ poll, onClose, onSaved }) {
  const token = useMemo(() => localStorage.getItem("auth_token"), []);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    control,
  } = useFormLikeCreate(poll);
  const { fields, append, remove } = useFieldArray({ control, name: "options" });
  const type = useWatch({ name: "type", control });
  const isLive = useWatch({ name: "isLive", control });

  const canSubmit = isValid && !isSubmitting;

  // Close on Escape (modal previously had no keyboard dismissal at all).
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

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

    try {
      const res = await fetch(`${API_BASE}/polls/edit/${poll.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to update poll");
      toast.success("Poll updated successfully!");
      onSaved?.(data.poll);
    } catch (e) {
      // NOTE: previously used a bare alert() here. Swapped for the same
      // toast pattern used everywhere else in this component for consistency.
      toast.error(e.message || "Failed to update poll");
    }
  };

  return (
    <div
      className="fixed inset-0 z-20 bg-slate-900/40 backdrop-blur-sm grid place-items-center p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-poll-title"
        className="w-full max-w-lg rounded-3xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between px-7 pt-7">
          <div>
            <h3 id="edit-poll-title" className="text-xl font-semibold text-slate-900">
              Edit Poll
            </h3>
            <p className="mt-1 text-sm text-slate-500">Update your poll information</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="h-9 w-9 flex items-center justify-center rounded-full text-slate-400
            hover:bg-slate-100 hover:text-slate-700 transition-colors focus:outline-none
            focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="px-7 pb-7 pt-6 space-y-7">
          {/* Poll Details */}
          <section className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Poll Details
            </h4>
            <div>
              <input
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900
                placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400
                focus:border-blue-400"
                placeholder="Poll title"
                {...register("pollTitle", {
                  required: "Poll title is required",
                  minLength: { value: 2, message: "Min 2 characters" },
                })}
              />
              {errors.pollTitle && (
                <p className="text-xs text-red-600 mt-1.5">{errors.pollTitle.message}</p>
              )}
            </div>
            <div>
              <input
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900
                placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400
                focus:border-blue-400"
                placeholder="Question title"
                {...register("questionTitle", {
                  required: "Question title is required",
                  minLength: { value: 2, message: "Min 2 characters" },
                })}
              />
              {errors.questionTitle && (
                <p className="text-xs text-red-600 mt-1.5">{errors.questionTitle.message}</p>
              )}
            </div>
            <textarea
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900
              placeholder:text-slate-400 min-h-24 focus:outline-none focus:ring-2 focus:ring-blue-400
              focus:border-blue-400"
              placeholder="Description (optional)"
              {...register("description")}
            />
          </section>

          <div className="h-px bg-slate-100" />

          {/* Poll Type */}
          <section className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Poll Type
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <TypeCard
                label="Multiple Choice"
                description="Participants choose one option."
                selected={type === "mcq"}
                inputProps={register("type", { required: true })}
                value="mcq"
              />
              <TypeCard
                label="Open Text"
                description="Participants submit written responses."
                selected={type === "text"}
                inputProps={register("type", { required: true })}
                value="text"
              />
            </div>
          </section>

          {/* Options (MCQ only) */}
          {type === "mcq" && (
            <>
              <div className="h-px bg-slate-100" />
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Answer Options
                  </h4>
                  <button
                    type="button"
                    onClick={() => append({ value: "" })}
                    className="text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    + Add option
                  </button>
                </div>

                <div className="space-y-2">
                  {fields.map((field, idx) => (
                    <div
                      key={field.id}
                      className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2"
                    >
                      <GripVertical size={15} className="text-slate-300 shrink-0" />
                      <input
                        className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400
                        focus:outline-none"
                        placeholder={`Option ${idx + 1}`}
                        {...register(`options.${idx}.value`, {
                          required: "Option cannot be empty",
                          validate: (v) => (v?.trim()?.length || 0) > 0 || "Option cannot be empty",
                        })}
                      />
                      <button
                        type="button"
                        onClick={() => remove(idx)}
                        disabled={fields.length <= 2}
                        aria-label={`Remove option ${idx + 1}`}
                        title={fields.length <= 2 ? "MCQ needs at least 2 options" : "Remove"}
                        className="text-slate-400 hover:text-red-600 disabled:opacity-30
                        disabled:hover:text-slate-400 transition-colors"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
                {fields.some((_, idx) => errors.options?.[idx]) && (
                  <p className="text-xs text-red-600">MCQ requires at least 2 non-empty options.</p>
                )}
              </section>
            </>
          )}

          <div className="h-px bg-slate-100" />

          {/* Publishing */}
          <section className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-900">Publish immediately</p>
              <p className="text-xs text-slate-500 mt-0.5">Participants can join instantly.</p>
            </div>
            <ToggleSwitch checked={!!isLive} inputProps={register("isLive")} />
          </section>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-12 rounded-xl border border-slate-200 px-5 text-sm font-medium text-slate-700
              hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2
              focus-visible:ring-blue-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="h-12 rounded-xl bg-blue-600 px-5 text-sm font-medium text-white
              hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors
              focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              {isSubmitting ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ============================================================
   Small edit-modal building blocks
   ============================================================ */

function TypeCard({ label, description, selected, inputProps, value }) {
  return (
    <label
      className={`relative flex cursor-pointer flex-col rounded-2xl border px-4 py-3.5 transition-colors ${
        selected
          ? "border-blue-400 bg-blue-50/60 shadow-sm"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <input type="radio" value={value} className="sr-only" {...inputProps} />
      <span className="text-sm font-medium text-slate-900">{label}</span>
      <span className="mt-0.5 text-xs text-slate-500">{description}</span>
    </label>
  );
}

function ToggleSwitch({ checked, inputProps }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" {...inputProps} />
      <div
        className={`h-6 w-11 rounded-full transition-colors peer-focus-visible:ring-2
        peer-focus-visible:ring-blue-400 ${checked ? "bg-blue-600" : "bg-slate-200"}`}
      >
        <div
          className={`h-5 w-5 mt-0.5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </div>
    </label>
  );
}

/* ============================================================
   RHF helpers (unchanged logic)
   ============================================================ */

function useFormLikeCreate(poll) {
  const defaults = {
    pollTitle: poll.title || "",
    questionTitle: poll.question || "",
    description: poll.description || "",
    type: poll.type || "mcq",
    options: (poll.options || []).map((v) => ({ value: v })) || [{ value: "" }, { value: "" }],
    isLive: !!poll.isLive,
  };
  return useForm({ mode: "onChange", defaultValues: defaults });
}