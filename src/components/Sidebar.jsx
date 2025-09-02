import React, { useState } from "react";

export default function Sidebar({ items, active, onSelect }){
  const [open, setOpen] = useState(true);
  return (
    <aside className={`sticky top-0 h-screen border-r border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur
      transition-all duration-300 ${open ? "w-64" : "w-20"} hidden md:flex flex-col`}>
      <div className="flex items-center gap-2 p-4 border-b border-[var(--border)]">
        <div className="size-9 rounded-xl" style={{background:"linear-gradient(135deg,var(--primary),var(--accent))"}}/>
        <div className={`text-lg font-semibold tracking-wide ${open ? "block" : "hidden"}`}>Creator</div>
        <button className="ml-auto text-slate-300 hover:text-white" onClick={()=>setOpen(v=>!v)}>
          {open ? "«" : "»"}
        </button>
      </div>
      <nav className="p-3 space-y-1 overflow-y-auto">
        {items.map(i=>(
          <button key={i.id} className={`sidebar-link cursor-pointer w-full ${active===i.id?"active":""}`} onClick={()=>onSelect(i.id)}>
            <span className="text-base">{i.icon}</span>
            <span className={`${open ? "inline" : "hidden"}`}>{i.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
