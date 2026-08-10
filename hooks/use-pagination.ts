"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { toast } from "@/lib/toast-store";
import type { Paginated } from "@/types";

interface PaginationOptions<F> {
  table: string;
  select?: string;
  pageSize?: number;
  errorMessage?: string;
  initialFilters?: F;
  // Кастомная функция построения запроса. Принимает builder и возвращает builder.
  buildQuery?: (query: any, filters: F) => any;
}

export function usePagination<T, F extends object = Record<string, unknown>>({
  table,
  select = "*",
  pageSize = 9,
  initialFilters,
  buildQuery,
  errorMessage = "Ошибка загрузки данных",
}: PaginationOptions<F>) {
  const [data, setData] = useState<Paginated<T> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(pageSize);
  const [filters, setFiltersState] = useState<F>(
    (initialFilters ?? {}) as F
  );

  const requestIdRef = useRef(0);

  const load = useCallback(
    async (p: number, s: number, f: F) => {
      const reqId = ++requestIdRef.current;
      setLoading(true);
      setError(null);

      const from = (p - 1) * s;
      const to = from + s - 1;

      try {
        const supabase = getSupabase();
        let query: any = supabase
          .from(table)
          .select(select, { count: "exact" })
          .range(from, to);

        if (buildQuery) {
          query = buildQuery(query, f);
        }

        const { data: rows, error: err, count } = await query;

        if (reqId !== requestIdRef.current) return;

        if (err) {
          setError(err.message);
          toast.error(errorMessage, err.message);
          return;
        }

        const total = count ?? 0;
        const totalPages = Math.max(1, Math.ceil(total / s));
        setData({
          count: total,
          total_pages: totalPages,
          current_page: p,
          page_size: s,
          items_on_page: Array.isArray(rows) ? rows.length : 0,
          next: p < totalPages ? `?page=${p + 1}` : null,
          previous: p > 1 ? `?page=${p - 1}` : null,
          results: (rows as T[]) ?? [],
        });
      } catch (e) {
        if (reqId !== requestIdRef.current) return;
        setError(e instanceof Error ? e.message : String(e));
        toast.error(errorMessage);
      } finally {
        if (reqId === requestIdRef.current) setLoading(false);
      }
    },
    [table, select, errorMessage, buildQuery]
  );

  useEffect(() => {
    load(page, size, filters);
  }, [page, size, load, filters]);

  const refresh = useCallback(() => {
    load(page, size, filters);
  }, [load, page, size, filters]);

  const setFilters = useCallback((f: F) => {
    setFiltersState(f);
    setPage(1);
  }, []);

  return {
    data,
    loading,
    error,
    page,
    setPage,
    pageSize: size,
    setPageSize: (s: number) => {
      setSize(s);
      setPage(1);
    },
    refresh,
    filters,
    setFilters,
  };
}