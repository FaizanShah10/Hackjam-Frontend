import React from "react";

export default function FormSection({ title, description, children, className = "" }) {
  return (
    <section
      className={`rounded-3xl border border-slate-200/60 bg-white p-8 shadow-[0_20px_50px_rgba(15,23,42,.05)] transition-shadow duration-200 hover:shadow-[0_24px_56px_rgba(15,23,42,.07)] ${className}`}
    >
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-[#0F172A]">{title}</h3>
        {description && (
          <p className="mt-1.5 text-sm text-[#64748B]">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}
