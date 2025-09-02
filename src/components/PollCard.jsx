import React, { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useForm, useWatch, useFieldArray } from "react-hook-form";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

function StatusBadge({ live }) {
  return (
    <span
      className={`inline-flex mr-10 items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
        live
          ? "bg-emerald-600/15 text-emerald-700 ring-1 ring-emerald-600/30"
          : "bg-slate-600/15 text-slate-700 ring-1 ring-slate-600/30"
      }`}
    >
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-500" : "bg-slate-500"}`} />
      {live ? "Live" : "Closed"}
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

export default function PollCard({ poll, onOpen, onStart, onClose, onDeleted, onDeleteFailed }) {
  const token = useMemo(() => localStorage.getItem("auth_token"), []);
  const [localPoll, setLocalPoll] = useState(poll); // local copy for edit updates
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(localPoll.code || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };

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

  if (!result.isConfirmed) {
    // User hit Cancel → just close the popup (SweetAlert2 already closes it)
    return;
  }

  setIsDeleting(true);

  // Optional: show a loading state inside a modal while deleting
  const loadingModal = Swal.fire({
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

    // Safely parse JSON (in case backend returns no body)
    let data = {};
    try { data = await res.json(); } catch {}

    if (!res.ok) throw new Error(data?.message || "Failed to delete");

    // On success: update UI and show success modal
    onDeleted?.(localPoll.id);
    await Swal.fire({
      title: "Deleted!",
      text: "Poll deleted successfully.",
      icon: "success",
      timer: 1400,
      showConfirmButton: false,
    });
  } catch (e) {
    // If you were optimistically removing, you could roll back here:
    onDeleteFailed?.(localPoll);

    await Swal.fire({
      title: "Error",
      text: e?.message || "Failed to delete poll",
      icon: "error",
    });
  } finally {
    setIsDeleting(false);
    (await loadingModal).close?.(); // close the spinner if still open
  }
};


  useEffect(() => {
    setLocalPoll(poll);
  }, [poll]);

  return (
    <div className={`card p-4 flex flex-col gap-3 relative ${isDeleting ? "opacity-60" : ""}`}>
      {/* Kebab */}
      <div className="absolute right-2 top-2">
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="h-8 w-8 flex items-center justify-center rounded-md btn-primary"
          title="More"
        >
          ⋯
        </button>
        {menuOpen && (
          <div className="absolute right-0 mt-1 z-10 w-36 rounded-md border bg-white shadow">
            <button
              className="w-full text-left px-3 py-2 text-sm text-black cursor-pointer"
              onClick={() => { setMenuOpen(false); setEditOpen(true); }}
            >
              Edit
            </button>
            <button
              className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
              onClick={() => { setMenuOpen(false); askDelete(); }}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold truncate text-black" title={localPoll.title}>
            {localPoll.title}
          </h3>
        <p className="text-sm text-black truncate" title={localPoll.question}>
            {localPoll.question}
          </p>
        </div>
        <StatusBadge live={!!localPoll.isLive} />
      </div>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
        <span className="px-2 py-0.5 rounded bg-slate-100">{localPoll.type?.toUpperCase()}</span>
        {localPoll.type === "mcq" && (
          <span className="px-2 py-0.5 rounded bg-slate-100">
            {localPoll.options?.length || 0} options
          </span>
        )}
        <span className="ml-auto">{timeAgo(localPoll.createdAt)}</span>
      </div>

      {/* Code row */}
      <div className="flex items-center gap-2">
        <div className="text-sm">
          <span className="text-black">Code:</span>{" "}
          <span className="font-mono font-semibold text-black">{localPoll.code}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="ml-auto text-xs underline text-slate-700 hover:text-slate-900"
          title="Copy join code"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-2">
        <Link
          to={`/creator-dashboard/analytics/${localPoll.id}`}
          className="btn-primary"
          onClick={() => onOpen?.(localPoll)}
          title="View analytics / details"
        >
          View Analytics
        </Link>

        {!localPoll.isLive ? (
          <button
            className="btn-primary"
            onClick={() => {
              // ✅ 2) Optimistic local update for instant badge change
              setLocalPoll(p => ({ ...p, isLive: true }));
              onStart?.(localPoll);
            }}
            title="Start (make Live)"
          >
            Start
          </button>
        ) : (
          <button
            className="btn-primary"
            onClick={() => {
              // ✅ 2) Optimistic local update for instant badge change
              setLocalPoll(p => ({ ...p, isLive: false }));
              onClose?.(localPoll);
            }}
            title="Close poll"
          >
            Close
          </button>
        )}
      </div>

      {/* Edit Modal */}
      {editOpen && (
        <EditPollModal
          poll={localPoll}
          onClose={() => setEditOpen(false)}
          onSaved={(updated) => {
            // Map backend Poll to card shape; update card only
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

/* ================== Edit Modal (RHF) ================== */

function EditPollModal({ poll, onClose, onSaved }) {
  const token = useMemo(() => localStorage.getItem("auth_token"), []);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    control,
  } = useFormLikeCreate(poll);
  const { fields, append, remove } = useFieldArray({ control, name: "options" });

  const canSubmit = isValid && !isSubmitting;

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
      toast.success("Poll Updated Successfully!")
      onSaved?.(data.poll);
    } catch (e) {
      alert(e.message || "Failed to update poll");
    }
  };

  return (
    <div className="fixed inset-0 z-20 bg-black/40 grid place-items-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h3 className="font-semibold">Edit Poll</h3>
          <button onClick={onClose} className="text-slate-600 hover:text-black">✕</button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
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
            {errors.pollTitle && <p className="text-xs text-red-600 mt-1">{errors.pollTitle.message}</p>}
          </div>

          {/* Description */}
          <div>
            <textarea className="input min-h-24" placeholder="Description (optional)" {...register("description")} />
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
            {errors.questionTitle && <p className="text-xs text-red-600 mt-1">{errors.questionTitle.message}</p>}
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm mb-1 font-medium">Type</label>
            <select className="input" {...register("type", { required: true })}>
              <option value="mcq">Multiple Choice (MCQ)</option>
              <option value="text">Open-ended (Text)</option>
            </select>
          </div>

          {/* Options (MCQ only) */}
          <TypeConditional name="type" control={control} equals="mcq">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">Options</h4>
                <button type="button" className="btn-primary" onClick={() => append({ value: "" })}>
                  Add option
                </button>
              </div>

              {fields.map((field, idx) => (
                <div key={field.id} className="flex gap-2">
                  <input
                    className="input flex-1"
                    placeholder={`Option ${idx + 1}`}
                    {...register(`options.${idx}.value`, {
                      required: "Option cannot be empty",
                      validate: (v) => (v?.trim()?.length || 0) > 0 || "Option cannot be empty",
                    })}
                  />
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => remove(idx)}
                    disabled={fields.length <= 2}
                    title={fields.length <= 2 ? "MCQ needs at least 2 options" : "Remove"}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <p className="text-xs text-slate-500">MCQ requires at least 2 non-empty options.</p>
            </div>
          </TypeConditional>

          {/* isLive */}
          <label className="flex items-center gap-2">
            <input type="checkbox" {...register("isLive")} />
            <span className="text-sm">Set poll live</span>
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="btn-primary bg-slate-200 text-slate-800 hover:bg-slate-300">
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className={`btn-primary ${!canSubmit ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {isSubmitting ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ======= RHF helpers ======= */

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

function TypeConditional({ name, control, equals, children }) {
  const val = useWatch({ name, control });
  if (val !== equals) return null;
  return children;
}
