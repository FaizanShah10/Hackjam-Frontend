import React from "react";

export default function Settings(){
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Workspace Settings</h2>
      <div className="card p-6 space-y-4">
        <div>
          <label className="block text-sm text-slate-300 mb-1">Workspace name</label>
          <input className="input" placeholder="My Team"/>
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Default theme</label>
          <select className="input">
            <option>Violet/Cyan</option>
            <option>Dark</option>
            <option>Light</option>
          </select>
        </div>
        <button className="btn-primary">Save</button>
      </div>
    </section>
  );
}
