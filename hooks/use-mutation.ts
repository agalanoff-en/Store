"use client";

import { useCallback, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { toast } from "@/lib/toast-store";

interface MutationOptions {
  table: string;
  successMessage?: string;
  errorMessage?: string;
  onSuccess?: (data: any) => void;
}

export function useMutation({
  table,
  successMessage = "Данные сохранены",
  errorMessage = "Ошибка операции",
  onSuccess,
}: MutationOptions) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const insert = useCallback(
    async (values: Record<string, unknown>) => {
      setLoading(true);
      setError(null);
      try {
        const { data, error: err } = await getSupabase()
          .from(table)
          .insert(values)
          .select()
          .single();
        if (err) throw err;
        toast.success(successMessage);
        onSuccess?.(data);
        return data;
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        setError(msg);
        toast.error(errorMessage, msg);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [table, successMessage, errorMessage, onSuccess]
  );

  const update = useCallback(
    async (id: number | string, values: Record<string, unknown>) => {
      setLoading(true);
      setError(null);
      try {
        const { data, error: err } = await getSupabase()
          .from(table)
          .update(values)
          .eq("id", id)
          .select()
          .single();
        if (err) throw err;
        toast.success(successMessage);
        onSuccess?.(data);
        return data;
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        setError(msg);
        toast.error(errorMessage, msg);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [table, successMessage, errorMessage, onSuccess]
  );

  const remove = useCallback(
    async (id: number | string) => {
      setLoading(true);
      setError(null);
      try {
        const { error: err } = await getSupabase()
          .from(table)
          .delete()
          .eq("id", id);
        if (err) throw err;
        toast.success("Запись удалена");
        onSuccess?.(null);
        return true;
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        setError(msg);
        toast.error("Ошибка удаления", msg);
        return false;
      } finally {
        setLoading(false);
      }
    },
    [table, onSuccess]
  );

  return { insert, update, remove, loading, error };
}