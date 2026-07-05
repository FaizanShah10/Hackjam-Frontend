import React from "react";
import { AlertCircle, Check } from "lucide-react";

export default function ValidationMessage({ error, isValid, showValid }) {
  if (error) {
    return (
      <p
        role="alert"
        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#EF4444]"
      >
        <AlertCircle size={13} strokeWidth={2} />
        {error.message}
      </p>
    );
  }

  if (showValid && isValid) {
    return (
      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#22C55E]">
        <Check size={13} strokeWidth={2} />
        Looks good
      </p>
    );
  }

  return null;
}
