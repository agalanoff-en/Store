"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { SECTIONS, type SectionKey } from "@/lib/sections";

interface ShellContextValue {
  section: SectionKey;
  setSection: (s: SectionKey) => void;
  filialFilter: number | null;
  setFilialFilter: (f: number | null) => void;
}

const ShellContext = createContext<ShellContextValue | null>(null);

export function ShellProvider({ children }: { children: ReactNode }) {
  const [section, setSection] = useState<SectionKey>("boxes");
  const [filialFilter, setFilialFilter] = useState<number | null>(null);

  return (
    <ShellContext.Provider
      value={{ section, setSection, filialFilter, setFilialFilter }}
    >
      {children}
    </ShellContext.Provider>
  );
}

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell must be used within ShellProvider");
  return ctx;
}

export { SECTIONS };
export type { SectionKey };