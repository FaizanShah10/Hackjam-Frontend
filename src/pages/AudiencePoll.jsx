// pages/AudiencePoll.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AudienceLoading from "../components/audience-poll/AudienceLoading";
import AudienceError from "../components/audience-poll/AudienceError";
import AudiencePollCard from "../components/audience-poll/AudiencePollCard";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function AudiencePoll() {
  const { code } = useParams();
  const [loading, setLoading] = useState(true);
  const [poll, setPoll] = useState(null);
  const [error, setError] = useState("");
  const [picked, setPicked] = useState(null);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState(null);

  const isValidEmail = (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || "").trim());

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(
          `${API_BASE}/polls/code/${encodeURIComponent(code)}`,
          { credentials: "include" }
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.message || "Invalid code");
        setPoll(data.poll);
      } catch (e) {
        const msg = e.message || "Failed to load poll";
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [code]);

  useEffect(() => {
    if (!poll || !poll.isLive) return;
    let t;
    const fetchSummary = async () => {
      try {
        const res = await fetch(`${API_BASE}/polls/${poll.id}/summary`, {
          credentials: "include",
        });
        const data = await res.json();
        if (res.ok) setSummary(data);
      } catch {
        /* ignore polling errors */
      }
    };
    if (submitted || poll.type === "text") {
      fetchSummary();
      t = setInterval(fetchSummary, 3000);
    }
    return () => clearInterval(t);
  }, [poll, submitted]);

  const submit = async () => {
    if (!poll?.isLive) {
      toast.info("This poll is not live right now.");
      return;
    }
    if (!name.trim() || !email.trim()) {
      toast.warning("Please enter your name and email.");
      return;
    }
    if (!isValidEmail(email)) {
      toast.warning("Please enter a valid email address.");
      return;
    }
    if (poll.type === "mcq" && (picked === null || picked === undefined)) {
      toast.warning("Please select an option.");
      return;
    }
    if (poll.type === "text" && !(text || "").trim()) {
      toast.warning("Please type your response.");
      return;
    }

    try {
      setSubmitting(true);
      const body =
        poll.type === "mcq"
          ? {
              optionIndex: picked,
              name: name.trim(),
              email: email.trim(),
            }
          : {
              text: (text || "").trim(),
              name: name.trim(),
              email: email.trim(),
            };

      const res = await fetch(
        `${API_BASE}/polls/${encodeURIComponent(code)}/responses`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(body),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to submit");
      setSubmitted(true);
      toast.success("Thanks! Your response has been recorded.");
    } catch (e) {
      toast.error(e.message || "Failed to submit");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <AudienceLoading />;

  if (error) {
    return (
      <>
        <AudienceError message={error} />
        <ToastContainer position="top-right" newestOnTop />
      </>
    );
  }

  if (!poll) {
    return (
      <>
        <AudienceError message="Poll not found." />
        <ToastContainer position="top-right" newestOnTop />
      </>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-10">
      <ToastContainer position="top-right" newestOnTop />

      <AudiencePollCard
        poll={poll}
        code={code}
        name={name}
        email={email}
        onNameChange={(e) => setName(e.target.value)}
        onEmailChange={(e) => setEmail(e.target.value)}
        picked={picked}
        onPick={setPicked}
        text={text}
        onTextChange={(e) => setText(e.target.value)}
        submitted={submitted}
        submitting={submitting}
        onSubmit={submit}
        summary={summary}
      />
    </div>
  );
}
