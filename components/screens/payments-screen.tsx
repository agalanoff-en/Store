"use client";

import { useMemo } from "react";
import { DataTable, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { TableSkeleton } from "@/components/ui/skeleton";
import { mockPayments, paginate } from "@/lib/mock-data";
import { usePagination } from "@/hooks/use-pagination";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import type { Payment } from "@/types";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

const methodLabels: Record<string, string> = {
  acquiring: "Эквайринг",
  bank_transfer: "По реквизитам",
};
const typeLabels: Record<string, string> = {
  rent: "Аренда",
  deposit: "Депозит",
  refund: "Возврат",
};

export function PaymentsScreen() {
  const local = usePagination<Payment, {}>({
    table: "payments",
    pageSize: 9,
  });

  const mockData = useMemo(
    () => paginate(mockPayments, local.page, local.pageSize),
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
          <DataTable headers={["Номер", "Сумма", "Тип", "Способ", "Статус", "Дата"]}>
            {data?.results.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <TableCell strong>{p.number}</TableCell>
                <TableCell>{formatCurrency(p.amount)}</TableCell>
                <TableCell>
                  <Badge tone={p.payment_type === "rent" ? "blue" : p.payment_type === "deposit" ? "purple" : "amber"}>
                    {typeLabels[p.payment_type]}
                  </Badge>
                </TableCell>
                <TableCell>{methodLabels[p.payment_method]}</TableCell>
                <TableCell>
                  <Badge tone={p.is_successful ? "green" : "red"}>
                    {p.is_successful ? "Успешен" : "Ошибка"}
                  </Badge>
                </TableCell>
                <TableCell>{formatDateTime(p.created_at)}</TableCell>
              </tr>
            ))}
          </DataTable>
          {data && <Pagination data={data} onPageChange={local.setPage} />}
        </>
      )}
    </div>
  );
}