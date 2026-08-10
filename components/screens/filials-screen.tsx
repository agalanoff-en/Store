"use client";

import { useMemo, useState } from "react";
import { useShell } from "@/components/shell/shell-context";
import { DataTable, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Field, Input } from "@/components/ui/input";
import { TableSkeleton } from "@/components/ui/skeleton";
import { mockFilials, paginate } from "@/lib/mock-data";
import { usePagination } from "@/hooks/use-pagination";
import { useMutation } from "@/hooks/use-mutation";
import type { Filial } from "@/types";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

export function FilialsScreen() {
  const local = usePagination<Filial, {}>({
    table: "filials",
    pageSize: 9,
  });

  const [editing, setEditing] = useState<Filial | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    name: "",
    address: "",
    location: "",
    floors_count: "1",
  });

  const mutation = useMutation({
    table: "filials",
    successMessage: "Филиал сохранён",
    onSuccess: () => local.refresh(),
  });

  const mockData = useMemo(
    () => paginate(mockFilials, local.page, local.pageSize),
    [local.page, local.pageSize]
  );

  const data = supabaseConfigured ? local.data : mockData;
  const loading = supabaseConfigured ? local.loading : false;

  function openCreate() {
    setForm({ name: "", address: "", location: "", floors_count: "1" });
    setCreating(true);
  }

  function openEdit(f: Filial) {
    setForm({
      name: f.name,
      address: f.address,
      location: f.location,
      floors_count: String(f.floors_count),
    });
    setEditing(f);
  }

  function handleSubmit() {
    const payload = {
      name: form.name,
      address: form.address,
      location: form.location,
      floors_count: Number(form.floors_count),
      latitude: "0",
      longitude: "0",
    };
    if (editing) {
      mutation.update(editing.id, payload);
    } else {
      mutation.insert(payload);
    }
    setCreating(false);
    setEditing(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={openCreate}>+ Добавить филиал</Button>
      </div>

      {loading ? (
        <TableSkeleton rows={6} cols={5} />
      ) : (
        <>
          <DataTable headers={["Название", "Адрес", "Локация", "Этажей", ""]}>
            {data?.results.map((f) => (
              <tr key={f.id} className="hover:bg-slate-50">
                <TableCell strong>{f.name}</TableCell>
                <TableCell>{f.address}</TableCell>
                <TableCell>{f.location}</TableCell>
                <TableCell>{f.floors_count}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" onClick={() => openEdit(f)}>
                    Изменить
                  </Button>
                </TableCell>
              </tr>
            ))}
          </DataTable>
          {data && <Pagination data={data} onPageChange={local.setPage} />}
        </>
      )}

      <Modal
        open={creating || !!editing}
        onClose={() => { setCreating(false); setEditing(null); }}
        title={editing ? "Редактировать филиал" : "Новый филиал"}
      >
        <div className="space-y-4">
          <Field label="Название" required>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Адрес" required>
            <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </Field>
          <Field label="Локация" required>
            <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </Field>
          <Field label="Количество этажей" required>
            <Input
              type="number"
              min={1}
              value={form.floors_count}
              onChange={(e) => setForm({ ...form, floors_count: e.target.value })}
            />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => { setCreating(false); setEditing(null); }}>
              Отмена
            </Button>
            <Button onClick={handleSubmit} loading={mutation.loading}>
              Сохранить
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}