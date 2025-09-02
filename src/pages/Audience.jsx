import React from "react";

export default function Audience(){
  const data = [
    { id:"u1", name:"Guest 1", joined:"2m ago", votes:3 },
    { id:"u2", name:"Guest 2", joined:"5m ago", votes:1 },
  ];

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Audience</h2>
      <div className="card overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-white/5 text-slate-800">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Name</th>
              <th className="px-4 py-3 text-left font-semibold">Joined</th>
              <th className="px-4 py-3 text-left font-semibold">Votes</th>
            </tr>
          </thead>
          <tbody>
            {data.map(r=>(
              <tr key={r.id} className="border-t border-[var(--border)]">
                <td className="px-4 py-3 text-slate-800">{r.name}</td>
                <td className="px-4 py-3 text-slate-800">{r.joined}</td>
                <td className="px-4 py-3 text-slate-800">{r.votes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
