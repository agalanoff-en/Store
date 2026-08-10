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

let toasts: ToastItem[] = [];
let listeners: Listener[] = [];
let counter = 0;

function emit() {
  listeners.forEach((l) => l([...toasts]));
}

function subscribe(listener: Listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

function getSnapshot() {
  return toasts;
}

function getServerSnapshot(): ToastItem[] {
  return [];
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