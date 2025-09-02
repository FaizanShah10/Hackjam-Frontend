import React, { useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/TopBar";

import Overview from "./Overview";
import Analytics from "./Analytics";
import CreatePoll from "./CreatePolls";
import Polls from "./Polls";
import Templates from "./Templates";
import Settings from "./Settings";
import Audience from "./Audience";

import { FcStatistics, FcSurvey, FcComboChart, FcConferenceCall, FcSettings, FcTemplate } from "react-icons/fc";
import { FaPoll } from "react-icons/fa";




const NAV = [
  { id: "overview",  label: "Overview",    icon: <FcStatistics className="text-2xl" /> },
  { id: "create",    label: "Create Poll", icon: <FcSurvey className="text-2xl" /> },
  { id:"polls",       label:"My Polls",    icon: <FaPoll className="text-2xl" /> },
  { id: "audience",  label: "Audience",    icon: <FcConferenceCall className="text-2xl" /> },
];

export default function CreatorDashboard(){
  const [active, setActive] = useState("overview");
  const ActivePage = useMemo(()=>({
    overview: Overview,
    create: CreatePoll,
    polls: Polls,
    analytics: Analytics,
    audience: Audience,
    templates: Templates,
    settings: Settings,
  }[active] || Overview), [active]);

  return (
    <div className="min-h-screen bg-app text-slate-100">
      <div className="flex">
        <Sidebar items={NAV} active={active} onSelect={setActive}/>
        <div className="flex-1 min-h-screen">
          <Topbar title={NAV.find(i=>i.id===active)?.label || "Creator"} />
          <main className="p-6 md:p-8">
            <ActivePage navigate={setActive}/>
          </main>
        </div>
      </div>
    </div>
  );
}
