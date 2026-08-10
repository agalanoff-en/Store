"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { Select } from "@/components/ui/input";
import { useShell } from "@/components/shell/shell-context";
import { mockFilials } from "@/lib/mock-data";
import type { Filial } from "@/types";

export function FilialSwitcher() {
  const { filialFilter, setFilialFilter } = useShell();
  const [filials, setFilials] = useState<Filial[]>(mockFilials);
  const supabaseConfigured =
    !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

  useEffect(() => {
    if (!supabaseConfigured) return;
    let mounted = true;
    getSupabase()
      .from("filials")
      .select("*")
      .order("id")
      .then(({ data }) => {
        if (mounted && data) setFilials(data as Filial[]);
      });
    return () => {
      mounted = false;
    };
  }, [supabaseConfigured]);

  return (
    <label className="flex items-center gap-2 text-sm text-slate-500">
      <span className="hidden xl:inline">Филиал:</span>
      <Select
        value={filialFilter ?? ""}
        onChange={(e) =>
          setFilialFilter(e.target.value ? Number(e.target.value) : null)
        }
        className="w-48"
      >
        <option value="">Все филиалы</option>
        {filials.map((f) => (
          <option key={f.id} value={f.id}>
            {f.name}
          </option>
        ))}
      </Select>
    </label>
  );
}