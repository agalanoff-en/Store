"use client";

import { useMemo } from "react";
import { DataTable, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { TableSkeleton } from "@/components/ui/skeleton";
import { mockAccessLogs, paginate } from "@/lib/mock-data";
import { usePagination } from "@/hooks/use-pagination";
import { formatDateTime } from "@/lib/utils";
import type { AccessLog } from "@/types";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

export function LogsScreen() {
  const local = usePagination<AccessLog, {}>({
    table: "access_logs",
    pageSize: 9,
    buildQuery: (q) => q.order("accessed_at", { ascending: false }),
  });

  const mockData = useMemo(
    () => paginate([...mockAccessLogs].sort((a, b) => b.accessed_at.localeCompare(a.accessed_at)), local.page, local.pageSize),
    [local.page, local.pageSize]
  );

  const data = supabaseConfigured ? local.data : mockData;
  const loading = supabaseConfigured ? local.loading : false;

  return (
    <div className="space-y-4">
      {loading ? (
        <TableSkeleton rows={6} cols={5} />
      ) : (
        <>
          <DataTable headers={["Цель", "Объект", "Пользователь", "Время доступа"]}>
            {data?.results.map((l) => (
              <tr key={l.id} className="hover:bg-slate-50">
                <TableCell>
                  <Badge tone={l.target_type === "box" ? "blue" : "purple"}>
                    {l.target_type === "box" ? "Бокс" : "Филиал"}
                  </Badge>
                </TableCell>
                <TableCell strong>
                  {l.box_id ? `Бокс №${l.box_id}` : l.filial_id ? `Филиал #${l.filial_id}` : "—"}
                </TableCell>
                <TableCell>Пользователь {l.user_id}</TableCell>
                <TableCell>{formatDateTime(l.accessed_at)}</TableCell>
              </tr>
            ))}
          </DataTable>
          {data && <Pagination data={data} onPageChange={local.setPage} />}
        </>
      )}
    </div>
  );
}