"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { useShell } from "@/components/shell/shell-context";
import { Drawer } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { BoxCard } from "@/components/screens/box-card";
import { mockBoxes, mockFilials } from "@/lib/mock-data";
import { getSupabase } from "@/lib/supabase/client";
import { layoutBoxes, buildSchemeSvg, STATUS_COLORS } from "@/lib/scheme-generator";
import { BOX_STATUS_LABELS, type Box, type BoxStatus } from "@/types";
import { toast } from "@/lib/toast-store";

const supabaseConfigured =
  !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("YOUR-PROJECT") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.includes("YOUR-ANON");

export function SchemeScreen() {
  const { filialFilter } = useShell();
  const [boxes, setBoxes] = useState<Box[]>(mockBoxes);
  const [loading, setLoading] = useState(false);
  const [floor, setFloor] = useState<number | "">(1);
  const [building, setBuilding] = useState("");
  const [selectedBox, setSelectedBox] = useState<Box | null>(null);
  const [exporting, setExporting] = useState(false);

  const filtered = useMemo(() => {
    let list = boxes;
    if (filialFilter) list = list.filter((b) => b.filial_id === filialFilter);
    if (floor !== "") list = list.filter((b) => b.floor === floor);
    if (building) list = list.filter((b) => b.building === building);
    return list;
  }, [boxes, filialFilter, floor, building]);

  const { placed, width, height } = useMemo(
    () => layoutBoxes(filtered),
    [filtered]
  );

  const buildings = useMemo(
    () => Array.from(new Set(boxes.map((b) => b.building))),
    [boxes]
  );

  const filialName = useMemo(() => {
    if (!filialFilter) return "все филиалы";
    return mockFilials.find((f) => f.id === filialFilter)?.name ?? "филиал";
  }, [filialFilter]);

  const title = `Схема склада · ${filialName} · этаж ${floor === "" ? "все" : floor}${building ? ` · корпус ${building}` : ""}`;

  function loadBoxes() {
    if (!supabaseConfigured) return;
    setLoading(true);
    getSupabase()
      .from("boxes")
      .select("*")
      .order("id")
      .then(({ data, error }) => {
        if (error) {
          toast.error("Ошибка загрузки схемы", error.message);
        } else if (data) {
          setBoxes(data as Box[]);
        }
        setLoading(false);
      });
  }

  async function handleExport() {
    setExporting(true);
    try {
      const svg = buildSchemeSvg(filtered, title);
      const name = `scheme-filial${filialFilter ?? "all"}-floor${floor}-building${building || "all"}`;
      const res = await fetch("/api/scheme/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ svg, name }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      toast.success("Схема сохранена", `Файл: ${json.filename}`);
    } catch (e) {
      toast.error("Ошибка экспорта", e instanceof Error ? e.message : undefined);
    } finally {
      setExporting(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-72" />
          <Skeleton className="h-9 w-40" />
        </div>
        <Skeleton className="h-[500px] w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Панель управления */}
      <div className="flex flex-wrap items-end justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1 text-sm text-slate-500">
            Этаж
            <Select value={String(floor)} onChange={(e) => setFloor(e.target.value ? Number(e.target.value) : "")} className="w-28">
              <option value="">Все</option>
              {[1, 2, 3, 4].map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </Select>
          </label>
          <label className="flex flex-col gap-1 text-sm text-slate-500">
            Корпус
            <Select value={building} onChange={(e) => setBuilding(e.target.value)} className="w-28">
              <option value="">Все</option>
              {buildings.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </Select>
          </label>
          <Button variant="secondary" onClick={() => { setFloor(1); setBuilding(""); }}>
            Сбросить
          </Button>
        </div>
        <Button onClick={handleExport} loading={exporting}>
          <Download className="h-4 w-4" />
          Экспорт SVG
        </Button>
      </div>

      {/* Легенда */}
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-slate-200 bg-white px-4 py-3">
        <span className="text-xs font-semibold text-slate-500">Легенда:</span>
        {(Object.keys(STATUS_COLORS) as BoxStatus[]).map((status) => (
          <span key={status} className="flex items-center gap-1.5 text-xs text-slate-600">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{
                backgroundColor: STATUS_COLORS[status].fill,
                border: `1.5px solid ${STATUS_COLORS[status].stroke}`,
              }}
            />
            {BOX_STATUS_LABELS[status]}
          </span>
        ))}
      </div>

      {/* SVG-схема */}
      <div className="custom-scroll overflow-auto rounded-lg border border-slate-200 bg-white p-4">
        {filtered.length === 0 ? (
          <div className="flex h-64 items-center justify-center text-sm text-slate-400">
            Нет боксов для отображения
          </div>
        ) : (
          <svg
            width={Math.min(width, 1200)}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            fontFamily="system-ui, sans-serif"
            className="mx-auto"
          >
            <rect x="0" y="0" width={width} height={height} fill="#fafafa" rx="8" />
            <text x="40" y="24" fontSize="16" fontWeight="600" fill="#0f172a">
              {title}
            </text>
            {placed.map((p) => {
              const color = STATUS_COLORS[p.box.status];
              return (
                <g
                  key={p.box.id}
                  transform={`translate(${p.x}, ${p.y})`}
                  onClick={() => setSelectedBox(p.box)}
                  style={{ cursor: "pointer" }}
                >
                  <rect
                    x="0" y="0" width={p.width} height={p.height} rx="4"
                    fill={color.fill} stroke={color.stroke} strokeWidth="2"
                  />
                  <text
                    x={p.width / 2} y={p.height / 2 - 2}
                    textAnchor="middle" fontSize="12" fontWeight="700" fill={color.text}
                  >
                    {p.box.number}
                  </text>
                  {p.height > 34 && (
                    <text
                      x={p.width / 2} y={p.height / 2 + 14}
                      textAnchor="middle" fontSize="9" fill={color.text}
                    >
                      {p.box.name}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Карточка бокса */}
      <Drawer
        open={!!selectedBox}
        onClose={() => setSelectedBox(null)}
        title={selectedBox ? `${selectedBox.name} (№ ${selectedBox.number})` : "Бокс"}
        width={440}
      >
        {selectedBox && <BoxCard box={selectedBox} />}
      </Drawer>
    </div>
  );
}