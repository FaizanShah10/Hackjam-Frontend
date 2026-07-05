import React from "react";
import {
  Plus,
  Copy,
  Upload,
  Download,
  UserPlus,
  ChevronRight,
} from "lucide-react";

const ACTIONS = [
  {
    id: "create",
    icon: Plus,
    title: "Create Poll",
    description: "Launch a new interactive poll",
  },
  {
    id: "duplicate",
    icon: Copy,
    title: "Duplicate Poll",
    description: "Copy an existing poll template",
  },
  {
    id: "import",
    icon: Upload,
    title: "Import Poll",
    description: "Bring in polls from a file",
  },
  {
    id: "export",
    icon: Download,
    title: "Export Results",
    description: "Download response data as CSV",
  },
  {
    id: "invite",
    icon: UserPlus,
    title: "Invite Participants",
    description: "Share access with your audience",
  },
];

export default function QuickActionsPanel({ onAction }) {
  return (
    <div className="dashboard-card overflow-hidden">
      <div className="border-b border-[#E2E8F0] px-6 py-5">
        <h3 className="text-lg font-medium text-[#0F172A]">Quick Actions</h3>
        <p className="mt-0.5 text-sm text-[#64748B]">Common tasks to move faster</p>
      </div>
      <div className="grid gap-px bg-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {ACTIONS.map((action) => (
          <button
            key={action.id}
            type="button"
            onClick={() => onAction(action.id)}
            className="group flex flex-col items-start bg-white p-5 text-left transition-all duration-200 hover:bg-[#F8FAFC] hover:scale-[1.01]"
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] transition-colors group-hover:border-[#CBD5E1] group-hover:text-[#0F172A]">
                <action.icon size={18} strokeWidth={1.75} />
              </div>
              <ChevronRight
                size={16}
                className="text-[#CBD5E1] transition-transform group-hover:translate-x-0.5 group-hover:text-[#94A3B8]"
              />
            </div>
            <span className="mt-4 text-sm font-medium text-[#0F172A]">{action.title}</span>
            <span className="mt-1 text-xs leading-relaxed text-[#64748B]">{action.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
