"use client";

import { useMemo, useState } from "react";
import { useShell } from "@/components/shell/shell-context";
import { DataTable, TableCell } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/badge";
import { Skeleton, TableSkeleton } from "@/components/ui/skeleton";
import { Pagination } from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";
import { mockBoxes, paginate } from "@/lib/mock-data";
import { usePagination } from "@/hooks/use-pagination";
import { formatCurrency, formatNumber } from "@/lib/utils";
import type { Box } from "@/types";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

export function BoxesScreen() {
  const { filialFilter } = useShell();
  const [filters, setFilters] = useState({
    status: "",
    building: "",
    is_locker: "",
  });

  const local = usePagination<Box, any>({
    table: "boxes",
    select: "*",
    pageSize: 9,
    initialFilters: filters,
    buildQuery: (query, f: any) => {
      let q = query;
      if (f.status) q = q.eq("status", f.status);
      if (f.building) q = q.eq("building", f.building);
      if (f.is_locker === "true") q = q.eq("is_locker", true);
      if (f.is_locker === "false") q = q.eq("is_locker", false);
      if (filialFilter) q = q.eq("filial_id", filialFilter);
      return q;
    },
  });

  // Когда Supabase не настроен, используем мок-данные
  const mockFiltered = useMemo(() => {
    let list = mockBoxes;
    if (filialFilter) list = list.filter((b) => b.filial_id === filialFilter);
    if (filters.status) list = list.filter((b) => b.status === filters.status);
    if (filters.building) list = list.filter((b) => b.building === filters.building);
    if (filters.is_locker === "true") list = list.filter((b) => b.is_locker);
    if (filters.is_locker === "false") list = list.filter((b) => !b.is_locker);
    return paginate(list, local.page, local.pageSize);
  }, [filters, filialFilter, local.page, local.pageSize]);

  const data = supabaseConfigured ? local.data : mockFiltered;
  const loading = supabaseConfigured ? local.loading : false;

  return (
    <div className="space-y-4">
      {/* Фильтры */}
      <div className="flex flex-wrap items-end gap-3 rounded-lg border border-slate-200 bg-white p-4">
        <Field label="Статус">
          <Select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="w-44"
          >
            <option value="">Все статусы</option>
            <option value="available">Свободен</option>
            <option value="reserved">Забронирован</option>
            <option value="rented">Арендован</option>
            <option value="guest_visit">Гостевой визит</option>
            <option value="exit">Выезд</option>
            <option value="overdue">Просрочен</option>
            <option value="blocked">Заблокирован</option>
            <option value="unavailable">Недоступен</option>
          </Select>
        </Field>
        <Field label="Корпус">
          <Input
            value={filters.building}
            onChange={(e) => setFilters({ ...filters, building: e.target.value })}
            className="w-28"
            placeholder="А"
          />
        </Field>
        <Field label="Тип">
          <Select
            value={filters.is_locker}
            onChange={(e) => setFilters({ ...filters, is_locker: e.target.value })}
            className="w-36"
          >
            <option value="">Все</option>
            <option value="false">Бокс</option>
            <option value="true">Локер</option>
          </Select>
        </Field>
        <Button variant="secondary" onClick={() => setFilters({ status: "", building: "", is_locker: "" })}>
          Сбросить
        </Button>
      </div>

      {loading ? (
        <TableSkeleton rows={8} cols={6} />
      ) : (
        <>
          <DataTable
            headers={["Бокс", "Филиал", "Этаж", "Корпус", "Площадь", "Цена", "Статус"]}
          >
            {data?.results.map((box) => (
              <tr key={box.id} className="hover:bg-slate-50">
                <TableCell strong>
                  {box.number} · {box.name}
                </TableCell>
                <TableCell>—</TableCell>
                <TableCell>{box.floor}</TableCell>
                <TableCell>{box.building}</TableCell>
                <TableCell>{formatNumber(box.area)} м²</TableCell>
                <TableCell>{formatCurrency(box.monthly_price)}</TableCell>
                <TableCell>
                  <StatusBadge status={box.status} />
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