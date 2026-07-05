import React, { useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Settings,
  LayoutGrid,
} from "lucide-react";

function NavItem({ item, active, collapsed, onSelect }) {
  const isActive = active === item.id;
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      title={collapsed ? item.label : undefined}
      className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${
        isActive
          ? "border-l-2 border-[#2563EB] bg-[#EFF6FF] pl-[10px] font-medium text-[#0F172A]"
          : "border-l-2 border-transparent text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
      } ${collapsed ? "justify-center px-2" : ""}`}
    >
      <Icon
        size={18}
        strokeWidth={isActive ? 2 : 1.75}
        className={isActive ? "text-[#2563EB]" : "text-[#64748B] group-hover:text-[#0F172A]"}
      />
      {!collapsed && <span>{item.label}</span>}
    </button>
  );
}

function UserAvatar({ name }) {
  const initials = (name || "C")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F1F5F9] text-xs font-medium text-[#475569]">
      {initials}
    </div>
  );
}

export default function Sidebar({
  items,
  active,
  onSelect,
  user,
  onSettings,
  onLogout,
  mobileOpen,
  onMobileClose,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const displayName = user?.name || "Creator";
  const role = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Creator";

  const sidebarContent = (
    <>
      {/* Logo & workspace */}
      <div className={`border-b border-[#E2E8F0] p-4 ${collapsed ? "px-3" : ""}`}>
        <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-sm font-bold text-white">
            P
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-base font-semibold tracking-tight text-[#0F172A]">
                Poll<span className="text-[#2563EB]">Fusion</span>
              </p>
            </div>
          )}
          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="hidden rounded-lg p-1.5 text-[#94A3B8] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] md:flex"
              aria-label="Collapse sidebar"
            >
              <ChevronLeft size={16} />
            </button>
          )}
        </div>

        {!collapsed && (
          <button
            type="button"
            className="mt-4 flex w-full items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-left text-sm transition-colors hover:border-[#CBD5E1] hover:bg-white"
          >
            <LayoutGrid size={16} className="text-[#64748B]" />
            <span className="flex-1 truncate font-medium text-[#0F172A]">My Workspace</span>
            <ChevronDown size={14} className="text-[#94A3B8]" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            active={active}
            collapsed={collapsed}
            onSelect={(id) => {
              onSelect(id);
              onMobileClose?.();
            }}
          />
        ))}
      </nav>

      {/* User profile */}
      <div className={`border-t border-[#E2E8F0] p-3 ${collapsed ? "px-2" : ""}`}>
        {collapsed ? (
          <div className="flex flex-col items-center gap-2">
            <UserAvatar name={displayName} />
            <button
              type="button"
              onClick={onSettings}
              className="dashboard-btn-ghost rounded-lg p-2"
              title="Settings"
            >
              <Settings size={16} />
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="dashboard-btn-ghost rounded-lg p-2 text-[#EF4444] hover:bg-[#FEF2F2]"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="dashboard-btn-ghost rounded-lg p-2"
              aria-label="Expand sidebar"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        ) : (
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <div className="flex items-center gap-3">
              <UserAvatar name={displayName} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#0F172A]">{displayName}</p>
                <p className="truncate text-xs text-[#64748B]">{role}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={onSettings}
                className="dashboard-btn-secondary flex-1 justify-center py-1.5 text-xs"
              >
                <Settings size={14} />
                Settings
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="dashboard-btn-ghost flex-1 justify-center border border-[#E2E8F0] py-1.5 text-xs text-[#EF4444] hover:border-[#FECACA] hover:bg-[#FEF2F2]"
              >
                <LogOut size={14} />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-[#0F172A]/20 backdrop-blur-sm md:hidden"
          onClick={onMobileClose}
          aria-label="Close menu"
        />
      )}

      {/* Desktop sidebar */}
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-[#E2E8F0] bg-white transition-all duration-300 md:flex ${
          collapsed ? "w-[72px]" : "w-64"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#E2E8F0] bg-white transition-transform duration-300 md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
