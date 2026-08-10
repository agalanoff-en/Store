"use client";

// Легковесная система уведомлений (toast) без внешних зависимостей.

export type ToastVariant = "success" | "error" | "info" | "warning";

export interface ToastItem {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
  duration?: number;
}

type Listener = (toasts: ToastItem[]) => void;

const EMPTY_TOASTS: ToastItem[] = [];

let toasts: ToastItem[] = [];
let listeners: Listener[] = [];
let counter = 0;

// Кэшированный снапшот для useSyncExternalStore. Хранит стабильную ссылку на
// последнее переданное значение, чтобы getSnapshot всегда возвращал один и тот
// же объект до фактического изменения состояния — это исключает бесконечный
// цикл рендеринга в useSyncExternalStore.
let cachedSnapshot: ToastItem[] = EMPTY_TOASTS;

function emit() {
  // Обновляем кэш стабильной ссылкой и только затем уведомляем подписчиков.
  cachedSnapshot = [...toasts];
  listeners.forEach((l) => l([...toasts]));
}

function subscribe(listener: Listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

function getSnapshot() {
  return cachedSnapshot;
}

// Серверный снапшот. Этот компонент монтируется только на клиенте (см. Toaster),
// поэтому на сервере он не вызывается. Для безопасности возвращаем тот же
// кэшированный снапшот, что и getSnapshot, — стабильная ссылка.
function getServerSnapshot(): ToastItem[] {
  return cachedSnapshot;
}

function push(
  variant: ToastVariant,
  title: string,
  description?: string,
  duration = 4000
) {
  const id = ++counter;
  toasts = [...toasts, { id, title, description, variant, duration }];
  emit();

  if (duration > 0) {
    setTimeout(() => remove(id), duration);
  }
  return id;
}

function remove(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

export const toast = {
  success: (title: string, description?: string) =>
    push("success", title, description),
  error: (title: string, description?: string) =>
    push("error", title, description),
  info: (title: string, description?: string) =>
    push("info", title, description),
  warning: (title: string, description?: string) =>
    push("warning", title, description),
  remove,
  subscribe,
  getSnapshot,
  getServerSnapshot,
};