'use client';
import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'vforge_completed_v1';

export function useProgress() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as string[];
        setCompleted(new Set(parsed));
      } catch (_e) {
        // JSON inválido ignorado
      }
    }
    setHydrated(true);
  }, []);

  const toggle = useCallback((id: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setCompleted(new Set());
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const isCompleted = useCallback(
    (id: string) => completed.has(id),
    [completed]
  );

  return { completed, toggle, reset, isCompleted, hydrated };
}
