import React from "react";
export default function EmptyState({ title="Nothing here", subtitle="Create your first item", ctaText="Create", onCta }){
  return (
    <div className="card p-8 text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-slate-300 mt-1">{subtitle}</p>
      {onCta && <button className="btn-primary mt-4" onClick={onCta}>{ctaText}</button>}
    </div>
  );
}
