"use client";

import { Children, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function DataTable({
  headers,
  children,
  loading,
  emptyText = "Нет данных",
  colSpan,
}: {
  headers: ReactNode[];
  children: ReactNode;
  loading?: boolean;
  emptyText?: string;
  colSpan?: number;
}) {
  const span = colSpan ?? headers.length;
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="custom-scroll overflow-x-auto">
        <table className="w-full min-w-full text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              {headers.map((h, i) => (
                <th
                  key={i}
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {children}
            {!loading && Children.count(children) === 0 && (
              <tr>
                <td colSpan={span} className="px-4 py-10 text-center text-sm text-slate-400">
                  {emptyText}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function TableCell({
  children,
  className,
  strong,
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return (
    <td className={cn("px-4 py-3 text-slate-700", strong && "font-medium", className)}>
      {children}
    </td>
  );
}

export function TableHead({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <th className={cn("px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500", className)}>{children}</th>;
}