import React, { useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/TopBar";
import { useAuth } from "../auth/AuthProvider";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  Users,
} from "lucide-react";

import Overview from "./Overview";
import Analytics from "./Analytics";
import CreatePoll from "./CreatePolls";
import Polls from "./Polls";
import Templates from "./Templates";
import Settings from "./Settings";
import Audience from "./Audience";

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "create", label: "Create Poll", icon: PlusCircle },
  { id: "polls", label: "My Polls", icon: ClipboardList },
  { id: "audience", label: "Audience", icon: Users },
];

export default function CreatorDashboard() {
  const [active, setActive] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const ActivePage = useMemo(
    () =>
      ({
        overview: Overview,
        create: CreatePoll,
        polls: Polls,
        analytics: Analytics,
        audience: Audience,
        templates: Templates,
        settings: Settings,
      }[active] || Overview),
    [active]
  );

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_role");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="flex">
        <Sidebar
          items={NAV}
          active={active}
          onSelect={setActive}
          user={user}
          onSettings={() => setActive("settings")}
          onLogout={handleLogout}
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
        />
        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <Topbar
            title={NAV.find((i) => i.id === active)?.label || "Creator"}
            user={user}
            onMenuClick={() => setMobileOpen(true)}
            onSettings={() => setActive("settings")}
          />
          <main className="flex-1 p-4 md:p-6 lg:p-8">
            <ActivePage navigate={setActive} />
          </main>
        </div>
      </div>
    </div>
  );
}
