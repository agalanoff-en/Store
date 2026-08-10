"use client";

import {
  Box,
  LayoutGrid,
  Building2,
  Users,
  FileText,
  CreditCard,
  Tag,
  Lock,
  History,
  Percent,
} from "lucide-react";
import { useShell, SECTIONS, type SectionKey } from "@/components/shell/shell-context";
import { cn } from "@/lib/utils";

const iconMap: Record<string, typeof Box> = {
  box: Box,
  grid: LayoutGrid,
  building: Building2,
  users: Users,
  file: FileText,
  card: CreditCard,
  tag: Tag,
  lock: Lock,
  history: History,
  percent: Percent,
};

export function Sidebar() {
  const { section, setSection } = useShell();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 font-bold text-white">
          S
        </div>
        <div>
          <div className="text-sm font-bold text-slate-800">Storage Admin</div>
          <div className="text-xs text-slate-400">Сеть складов</div>
        </div>
      </div>

      <nav className="custom-scroll flex-1 overflow-y-auto p-3">
        {SECTIONS.map((s) => {
          const Icon = iconMap[s.icon] ?? Box;
          const active = section === s.key;
          return (
            <button
              key={s.key}
              onClick={() => setSection(s.key)}
              className={cn(
                "mb-0.5 flex w-full items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary-50 text-primary-700"
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <Icon className={cn("h-4 w-4", active ? "text-primary-600" : "text-slate-400")} />
              <span>{s.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export type { SectionKey };