"use client";

import { cn } from "@/lib/utils";
import type { Paginated } from "@/types";

export function Pagination({
  data,
  onPageChange,
}: {
  data: Paginated<unknown>;
  onPageChange: (page: number) => void;
}) {
  if (data.total_pages <= 1) return null;

  const pages = Array.from({ length: data.total_pages }, (_, i) => i + 1);
  const current = data.current_page;

  // Схлопывание для больших диапазонов
  const visible = pages.filter(
    (p) =>
      p === 1 ||
      p === data.total_pages ||
      Math.abs(p - current) <= 1
  );

  const items: (number | "...")[] = [];
  visible.forEach((p, i) => {
    if (i > 0 && p - visible[i - 1] > 1) items.push("...");
    items.push(p);
  });

  return (
    <div className="flex items-center justify-between gap-4 pt-4">
      <span className="text-sm text-slate-500">
        Всего: {data.count} · Страница {current} из {data.total_pages}
      </span>
      <div className="flex items-center gap-1">
        <button
          disabled={current <= 1}
          onClick={() => onPageChange(current - 1)}
          className="rounded border border-slate-200 px-2.5 py-1 text-sm text-slate-600 disabled:opacity-40 hover:bg-slate-50"
        >
          ←
        </button>
        {items.map((p, i) =>
          p === "..." ? (
            <span key={`e${i}`} className="px-1 text-slate-400">
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={cn(
                "h-8 min-w-8 rounded px-2 text-sm",
                p === current
                  ? "bg-primary-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              )}
            >
              {p}
            </button>
          )
        )}
        <button
          disabled={current >= data.total_pages}
          onClick={() => onPageChange(current + 1)}
          className="rounded border border-slate-200 px-2.5 py-1 text-sm text-slate-600 disabled:opacity-40 hover:bg-slate-50"
        >
          →
        </button>
      </div>
    </div>
  );
}