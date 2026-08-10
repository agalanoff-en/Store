"use client";

import { useMemo } from "react";
import { DataTable, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { TableSkeleton } from "@/components/ui/skeleton";
import { mockUsers, paginate } from "@/lib/mock-data";
import { usePagination } from "@/hooks/use-pagination";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { AdminUser } from "@/types";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

export function UsersScreen() {
  const local = usePagination<AdminUser, {}>({
    table: "user_profiles",
    pageSize: 9,
    select: "*, user_id",
  });

  const mockData = useMemo(
    () => paginate(mockUsers, local.page, local.pageSize),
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
          <DataTable headers={["Пользователь", "Телефон", "Тип", "Баланс", "Регистрация", "Статус"]}>
            {data?.results.map((u) => {
              const name =
                u.profile && "first_name" in u.profile
                  ? `${u.profile.last_name} ${u.profile.first_name}`
                  : u.profile && "organization_name" in u.profile
                    ? u.profile.organization_name
                    : "Без профиля";
              return (
                <tr key={u.id} className="hover:bg-slate-50">
                  <TableCell strong>{name}</TableCell>
                  <TableCell>+{u.phone}</TableCell>
                  <TableCell>
                    <Badge tone={u.client_type === "legal_entity" ? "purple" : "blue"}>
                      {u.client_type === "legal_entity" ? "Юрлицо" : "Физлицо"}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatCurrency(u.balance)}</TableCell>
                  <TableCell>{formatDate(u.date_joined)}</TableCell>
                  <TableCell>
                    <Badge tone={u.is_active ? "green" : "slate"}>
                      {u.is_active ? "Активен" : "Неактивен"}
                    </Badge>
                  </TableCell>
                </tr>
              );
            })}
          </DataTable>
          {data && <Pagination data={data} onPageChange={local.setPage} />}
        </>
      )}
    </div>
  );
}