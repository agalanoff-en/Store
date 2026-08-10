export type SectionKey =
  | "boxes"
  | "scheme"
  | "filials"
  | "users"
  | "oferts"
  | "payments"
  | "tariffs"
  | "devices"
  | "logs"
  | "indexations";

export interface Section {
  key: SectionKey;
  label: string;
  icon: string;
}

export const SECTIONS: Section[] = [
  { key: "boxes", label: "Боксы", icon: "box" },
  { key: "scheme", label: "Схема склада", icon: "grid" },
  { key: "filials", label: "Филиалы", icon: "building" },
  { key: "users", label: "Пользователи", icon: "users" },
  { key: "oferts", label: "Оферты", icon: "file" },
  { key: "payments", label: "Платежи", icon: "card" },
  { key: "tariffs", label: "Тарифы", icon: "tag" },
  { key: "devices", label: "Устройства доступа", icon: "lock" },
  { key: "logs", label: "Логи доступа", icon: "history" },
  { key: "indexations", label: "Индексации", icon: "percent" },
];

export const SECTION_LABELS: Record<SectionKey, string> = SECTIONS.reduce(
  (acc, s) => ({ ...acc, [s.key]: s.label }),
  {} as Record<SectionKey, string>
);