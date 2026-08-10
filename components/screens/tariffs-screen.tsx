"use client";

import { useMemo, useState } from "react";
import { DataTable, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Field, Input, Select } from "@/components/ui/input";
import { TableSkeleton } from "@/components/ui/skeleton";
import { mockTariffs, mockFilials, paginate } from "@/lib/mock-data";
import { usePagination } from "@/hooks/use-pagination";
import { useMutation } from "@/hooks/use-mutation";
import { formatCurrency } from "@/lib/utils";
import type { Tariff } from "@/types";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

export function TariffsScreen() {
  const local = usePagination<Tariff, {}>({
    table: "tariffs",
    pageSize: 9,
  });

  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    filial_id: "1",
    is_locker: "false",
    area: "3.50",
    monthly_price: "5000.00",
  });

  const mutation = useMutation({
    table: "tariffs",
    successMessage: "Тариф создан",
    onSuccess: () => local.refresh(),
  });

  const mockData = useMemo(
    () => paginate(mockTariffs, local.page, local.pageSize),
    [local.page, local.pageSize]
  );

  const data = supabaseConfigured ? local.data : mockData;
  const loading = supabaseConfigured ? local.loading : false;

  function handleCreate() {
    mutation.insert({
      filial_id: Number(form.filial_id),
      is_locker: form.is_locker === "true",
      area: form.area,
      monthly_price: form.monthly_price,
    });
    setCreating(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setCreating(true)}>+ Добавить тариф</Button>
      </div>

      {loading ? (
        <TableSkeleton rows={6} cols={5} />
      ) : (
        <>
          <DataTable headers={["Филиал", "Тип", "Площадь", "Цена за месяц"]}>
            {data?.results.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50">
                <TableCell strong>
                  {mockFilials.find((f) => f.id === t.filial_id)?.name ?? `Филиал #${t.filial_id}`}
                </TableCell>
                <TableCell>
                  <Badge tone={t.is_locker ? "purple" : "blue"}>
                    {t.is_locker ? "Локер" : "Бокс"}
                  </Badge>
                </TableCell>
                <TableCell>{t.area} м²</TableCell>
                <TableCell>{formatCurrency(t.monthly_price)}</TableCell>
              </tr>
            ))}
          </DataTable>
          {data && <Pagination data={data} onPageChange={local.setPage} />}
        </>
      )}

      <Modal open={creating} onClose={() => setCreating(false)} title="Новый тариф">
        <div className="space-y-4">
          <Field label="Филиал" required>
            <Select
              value={form.filial_id}
              onChange={(e) => setForm({ ...form, filial_id: e.target.value })}
            >
              {mockFilials.map((f) => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </Select>
          </Field>
          <Field label="Тип" required>
            <Select
              value={form.is_locker}
              onChange={(e) => setForm({ ...form, is_locker: e.target.value })}
            >
              <option value="false">Бокс</option>
              <option value="true">Локер</option>
            </Select>
          </Field>
          <Field label="Площадь (м²)" required>
            <Input
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
            />
          </Field>
          <Field label="Цена за месяц" required>
            <Input
              value={form.monthly_price}
              onChange={(e) => setForm({ ...form, monthly_price: e.target.value })}
            />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setCreating(false)}>Отмена</Button>
            <Button onClick={handleCreate} loading={mutation.loading}>Создать</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}