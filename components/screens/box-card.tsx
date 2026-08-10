"use client";

import { Box } from "@/types";
import { StatusBadge, Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

export function BoxCard({ box }: { box: Box }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-lg bg-slate-50 p-4">
        <div>
          <div className="text-lg font-bold text-slate-800">{box.name}</div>
          <div className="text-sm text-slate-500">
            Корпус {box.building} · Этаж {box.floor}
          </div>
        </div>
        <StatusBadge status={box.status} />
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div className="rounded border border-slate-200 p-3">
          <dt className="text-xs text-slate-400">Номер</dt>
          <dd className="mt-1 font-medium text-slate-700">{box.number}</dd>
        </div>
        <div className="rounded border border-slate-200 p-3">
          <dt className="text-xs text-slate-400">Сквозной ID</dt>
          <dd className="mt-1 font-medium text-slate-700">{box.access_device_id}</dd>
        </div>
        <div className="rounded border border-slate-200 p-3">
          <dt className="text-xs text-slate-400">Размер (Д×Ш×В)</dt>
          <dd className="mt-1 font-medium text-slate-700">
            {box.length} × {box.width} × {box.height} м
          </dd>
        </div>
        <div className="rounded border border-slate-200 p-3">
          <dt className="text-xs text-slate-400">Площадь / Объём</dt>
          <dd className="mt-1 font-medium text-slate-700">
            {box.area} м² · {box.volume} м³
          </dd>
        </div>
        <div className="rounded border border-slate-200 p-3">
          <dt className="text-xs text-slate-400">Цена за месяц</dt>
          <dd className="mt-1 font-medium text-slate-700">{formatCurrency(box.monthly_price)}</dd>
        </div>
        <div className="rounded border border-slate-200 p-3">
          <dt className="text-xs text-slate-400">Тип</dt>
          <dd className="mt-1 font-medium text-slate-700">
            {box.is_locker ? "Локер" : "Бокс"}
            {box.special_price && <Badge tone="amber" className="ml-2">Спец. цена</Badge>}
          </dd>
        </div>
      </dl>

      <div className="pt-2">
        <Button variant="outline" className="w-full">
          Изменить статус
        </Button>
      </div>
    </div>
  );
}