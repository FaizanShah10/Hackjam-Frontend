import React, { useState } from "react";
import EmptyState from "../components/EmptyState.jsx";

export default function Templates(){
  const [templates,setTemplates] = useState([]);

  if(templates.length===0)
    return <EmptyState title="No templates yet" subtitle="Save a poll as a template to reuse" />;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Templates</h2>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {templates.map(t=>(
          <div key={t.id} className="card p-4">
            <h3 className="font-semibold">{t.title}</h3>
            <p className="text-slate-300 text-sm mt-1">{t.questions?.length||0} questions</p>
            <div className="flex gap-2 mt-3">
              <button className="btn-primary">Use</button>
              <button className="btn-primary">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
