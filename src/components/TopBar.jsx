import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronRight,
  Menu,
  Search,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

export default function Topbar({
  title,
  workspace = "My Workspace",
  user,
  onMenuClick,
  onSettings,
}) {
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_role");
    navigate("/");
  };

  const displayName = user?.name || "Creator";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/90 backdrop-blur-md">
      <div className="flex items-center gap-4 px-4 py-3 md:px-6 md:py-3.5">
        {/* Mobile menu */}
        <button
          type="button"
          onClick={onMenuClick}
          className="dashboard-btn-ghost rounded-lg p-2 md:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        {/* Breadcrumb & title */}
        <div className="min-w-0 flex-1">
          <nav className="mb-0.5 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
            <span>Dashboard</span>
            <ChevronRight size={12} className="text-[#CBD5E1]" />
            <span className="text-[#0F172A]">{title}</span>
          </nav>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h1 className="text-lg font-medium tracking-tight text-[#0F172A] md:text-xl">
              {title}
            </h1>
            <span className="hidden text-sm text-[#64748B] sm:inline">· {workspace}</span>
          </div>
        </div>

        {/* Search */}
        <div className="hidden max-w-xs flex-1 lg:flex">
          <div className="relative w-full">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />
            <input
              type="search"
              placeholder="Search polls, participants…"
              className="dashboard-input w-full py-2 pl-9 pr-3 text-sm"
              aria-label="Search"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="dashboard-btn-ghost relative rounded-lg p-2"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          </button>

          {/* Profile dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((v) => !v)}
              className="flex items-center gap-2 rounded-lg border border-transparent px-2 py-1.5 transition-colors hover:border-[#E2E8F0] hover:bg-[#F8FAFC]"
              aria-expanded={profileOpen}
              aria-haspopup="menu"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F1F5F9] text-xs font-medium text-[#475569]">
                {initials}
              </div>
              <span className="hidden text-sm font-medium text-[#0F172A] md:inline">
                {displayName.split(" ")[0]}
              </span>
              <ChevronDown size={14} className="hidden text-[#94A3B8] md:block" />
            </button>

            {profileOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white py-1 shadow-lg shadow-[#0F172A]/5"
              >
                <div className="border-b border-[#E2E8F0] px-4 py-3">
                  <p className="truncate text-sm font-medium text-[#0F172A]">{displayName}</p>
                  <p className="truncate text-xs text-[#64748B]">{user?.email || "creator@pollfusion.com"}</p>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    onSettings?.();
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
                >
                  <User size={16} className="text-[#64748B]" />
                  Profile
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    onSettings?.();
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
                >
                  <Settings size={16} className="text-[#64748B]" />
                  Settings
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-[#EF4444] transition-colors hover:bg-[#FEF2F2]"
                >
                  <LogOut size={16} />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
