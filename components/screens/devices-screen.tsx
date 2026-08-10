"use client";

import { useMemo } from "react";
import { DataTable, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { TableSkeleton } from "@/components/ui/skeleton";
import { mockAccessDevices, paginate } from "@/lib/mock-data";
import { usePagination } from "@/hooks/use-pagination";
import type { AccessDevice } from "@/types";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

const deviceLabels: Record<string, string> = {
  lock: "Замок",
  door: "Дверь",
  gate: "Ворота",
};
const deviceTone: Record<string, "blue" | "purple" | "slate" | "amber"> = {
  box: "blue",
  filial: "purple",
  unassigned: "slate",
};

function batteryTone(level: number | null) {
  if (level === null) return "slate" as const;
  if (level < 20) return "red" as const;
  if (level < 50) return "amber" as const;
  return "green" as const;
}

export function DevicesScreen() {
  const local = usePagination<AccessDevice, {}>({
    table: "access_devices",
    pageSize: 9,
  });

  const mockData = useMemo(
    () => paginate(mockAccessDevices, local.page, local.pageSize),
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
          <DataTable headers={["Устройство", "Тип", "Привязка", "Сквозной номер", "Заводской номер", "Батарея"]}>
            {data?.results.map((d) => (
              <tr key={d.id} className="hover:bg-slate-50">
                <TableCell strong>{deviceLabels[d.device_type]}</TableCell>
                <TableCell>
                  <Badge tone={deviceTone[d.access_device_type]}>
                    {d.access_device_type === "box"
                      ? "Бокс"
                      : d.access_device_type === "filial"
                        ? "Филиал"
                        : "Не привязан"}
                  </Badge>
                </TableCell>
                <TableCell>
                  {d.box_id ? `Бокс №${d.box_id}` : d.filial_id ? `Филиал #${d.filial_id}` : "—"}
                </TableCell>
                <TableCell>{d.access_device_id}</TableCell>
                <TableCell>{d.manufacturer_number}</TableCell>
                <TableCell>
                  {d.battery_level === null ? (
                    "—"
                  ) : (
                    <Badge tone={batteryTone(d.battery_level)}>
                      {d.battery_level}%
                    </Badge>
                  )}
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