"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase/client";
import { useShell } from "@/components/shell/shell-context";
import { Button } from "@/components/ui/button";
import { toast } from "@/lib/toast-store";
import { SECTION_LABELS } from "@/lib/sections";
import { FilialSwitcher } from "@/components/shell/filial-switcher";

export function Header() {
  const router = useRouter();
  const { section } = useShell();

  async function handleLogout() {
    await getSupabase().auth.signOut();
    toast.info("Вы вышли из системы");
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="flex items-center gap-6">
        <h1 className="text-lg font-semibold text-slate-800">
          {SECTION_LABELS[section]}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <FilialSwitcher />
        <div className="h-8 w-px bg-slate-200" />
        <Button variant="ghost" onClick={handleLogout}>
          <LogOut className="h-4 w-4" />
          Выйти
        </Button>
      </div>
    </header>
  );
}