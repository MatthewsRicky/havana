"use client";

import {
  LayoutDashboard,
  Utensils,
  Settings,
  ExternalLink,
  PanelLeftClose,
} from "lucide-react";

type AdminSidebarProps = {
  activeView: "overview" | "menus" | "settings";
  onViewChange: (view: "overview" | "menus" | "settings") => void;
  open: boolean;
  onClose: () => void;
};

const navigation = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "menus", label: "Menu management", icon: Utensils },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export default function AdminSidebar({
  activeView,
  onViewChange,
  open,
  onClose,
}: AdminSidebarProps) {
  return (
    <>
      {open && (
        <button
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-havana-espresso text-havana-cream transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-24 items-center justify-between border-b border-white/10 px-7">
          <div>
            <p className="font-display text-3xl tracking-[0.12em]">HAVANA</p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-havana-gold">
              Management portal
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="text-white/60 hover:text-white lg:hidden"
          >
            <PanelLeftClose size={20} />
          </button>
        </div>

        <div className="px-5 pt-9">
          <p className="mb-4 px-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeView === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onViewChange(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-3 text-left text-xs transition ${
                    active
                      ? "bg-havana-gold text-white"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3 py-3 text-xs text-white/55 transition hover:text-white"
          >
            View public website
            <ExternalLink size={14} />
          </a>

          <div className="mt-3 border-t border-white/10 px-3 pt-5">
            <p className="text-xs font-medium">Havana Administrator</p>
            <p className="mt-1 text-[10px] text-white/40">
              Demonstration environment
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
