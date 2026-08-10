"use client";

import { useMemo } from "react";
import { DataTable, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { TableSkeleton } from "@/components/ui/skeleton";
import { mockOferts, paginate } from "@/lib/mock-data";
import { usePagination } from "@/hooks/use-pagination";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Ofert } from "@/types";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

export function OfertsScreen() {
  const local = usePagination<Ofert, {}>({
    table: "oferts",
    pageSize: 9,
  });

  const mockData = useMemo(
    () => paginate(mockOferts, local.page, local.pageSize),
    [local.page, local.pageSize]
  );

  const data = supabaseConfigured ? local.data : mockData;
  const loading = supabaseConfigured ? local.loading : false;

  return (
    <div className="space-y-4">
      {loading ? (
        <TableSkeleton rows={6} cols={6} />
      ) : (
        <>
          <DataTable headers={["Номер", "Бокс", "Тип", "Начало", "Окончание", "Цена", "Активна"]}>
            {data?.results.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50">
                <TableCell strong>{o.number || "—"}</TableCell>
                <TableCell>Бокс №{o.box_id}</TableCell>
                <TableCell>
                  <Badge tone={o.usage_type === "rent" ? "blue" : "purple"}>
                    {o.usage_type === "rent" ? "Аренда" : "Гостевой визит"}
                  </Badge>
                </TableCell>
                <TableCell>{formatDateTime(o.start_date)}</TableCell>
                <TableCell>{formatDateTime(o.end_date)}</TableCell>
                <TableCell>{formatCurrency(o.price)}</TableCell>
                <TableCell>
                  <Badge tone={o.is_active ? "green" : "slate"}>
                    {o.is_active ? "Да" : "Нет"}
                  </Badge>
                </TableCell>
              </tr>
            ))}
          </DataTable>
          {data && <Pagination data={data} onPageChange={local.setPage} />}
        </>
      )}
    </div>
  );
}

function formatDateTime(v: string | null) {
  return v ? formatDate(v, true) : "—";
}