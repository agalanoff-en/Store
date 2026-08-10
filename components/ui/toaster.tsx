"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { toast, type ToastItem, type ToastVariant } from "@/lib/toast-store";
import { cn } from "@/lib/utils";

const variantStyles: Record<ToastVariant, { icon: string; classes: string }> = {
  success: { icon: "✓", classes: "border-green-200 bg-green-50 text-green-800" },
  error: { icon: "✕", classes: "border-red-200 bg-red-50 text-red-800" },
  info: { icon: "ℹ", classes: "border-blue-200 bg-blue-50 text-blue-800" },
  warning: { icon: "⚠", classes: "border-amber-200 bg-amber-50 text-amber-800" },
};

function ToastCard({ item }: { item: ToastItem }) {
  const s = variantStyles[item.variant];
  return (
    <div
      className={cn(
        "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border p-3 shadow-card animate-[slideIn_0.2s_ease-out]",
        s.classes
      )}
      role="alert"
    >
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/70 text-sm font-bold">
        {s.icon}
      </span>
      <div className="flex-1">
        <p className="text-sm font-semibold">{item.title}</p>
        {item.description && (
          <p className="mt-0.5 text-xs opacity-90">{item.description}</p>
        )}
      </div>
      <button
        onClick={() => toast.remove(item.id)}
        className="shrink-0 text-xs opacity-60 hover:opacity-100"
        aria-label="Закрыть"
      >
        ✕
      </button>
    </div>
  );
}

export function Toaster() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const items = useSyncExternalStore(
    toast.subscribe,
    toast.getSnapshot,
    toast.getServerSnapshot
  );

  // Не рендерим ничего на сервере и до завершения гидратации на клиенте.
  // Это исключает расхождение снапшотов между getSnapshot и getServerSnapshot,
  // из-за которого React предупреждал о возможном бесконечном цикле рендеринга.
  if (!mounted) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex flex-col items-end gap-2">
      {items.map((item) => (
        <ToastCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export { toast };