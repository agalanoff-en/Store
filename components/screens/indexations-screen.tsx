"use client";

import { useMemo, useState } from "react";
import { DataTable, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Field, Input } from "@/components/ui/input";
import { TableSkeleton } from "@/components/ui/skeleton";
import { mockIndexations, paginate } from "@/lib/mock-data";
import { usePagination } from "@/hooks/use-pagination";
import { useMutation } from "@/hooks/use-mutation";
import { formatDate } from "@/lib/utils";
import type { BoxIndexation } from "@/types";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

export function IndexationsScreen() {
  const local = usePagination<BoxIndexation, {}>({
    table: "box_indexations",
    pageSize: 9,
  });

  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ box_id: "1", indexation_date: "", percentage: "10.0" });

  const mutation = useMutation({
    table: "box_indexations",
    successMessage: "Индексация создана",
    onSuccess: () => local.refresh(),
  });

  const mockData = useMemo(
    () => paginate(mockIndexations, local.page, local.pageSize),
    [local.page, local.pageSize]
  );

  const data = supabaseConfigured ? local.data : mockData;
  const loading = supabaseConfigured ? local.loading : false;

  function handleCreate() {
    mutation.insert({
      box_id: Number(form.box_id),
      indexation_date: form.indexation_date,
      percentage: form.percentage,
      is_applied: false,
    });
    setCreating(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setCreating(true)}>+ Запланировать индексацию</Button>
      </div>

      {loading ? (
        <TableSkeleton rows={6} cols={5} />
      ) : (
        <>
          <DataTable headers={["Бокс", "Дата индексации", "Процент", "Выполнена"]}>
            {data?.results.map((idx) => (
              <tr key={idx.id} className="hover:bg-slate-50">
                <TableCell strong>Бокс №{idx.box_id}</TableCell>
                <TableCell>{formatDate(idx.indexation_date)}</TableCell>
                <TableCell>{idx.percentage}%</TableCell>
                <TableCell>
                  <Badge tone={idx.is_applied ? "green" : "amber"}>
                    {idx.is_applied ? "Выполнена" : "Запланирована"}
                  </Badge>
                </TableCell>
              </tr>
            ))}
          </DataTable>
          {data && <Pagination data={data} onPageChange={local.setPage} />}
        </>
      )}

      <Modal open={creating} onClose={() => setCreating(false)} title="Запланировать индексацию">
        <div className="space-y-4">
          <Field label="ID бокса" required>
            <Input
              type="number"
              value={form.box_id}
              onChange={(e) => setForm({ ...form, box_id: e.target.value })}
            />
          </Field>
          <Field label="Дата индексации" required>
            <Input
              type="date"
              value={form.indexation_date}
              onChange={(e) => setForm({ ...form, indexation_date: e.target.value })}
            />
          </Field>
          <Field label="Процент" required>
            <Input
              type="number"
              step="0.1"
              value={form.percentage}
              onChange={(e) => setForm({ ...form, percentage: e.target.value })}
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