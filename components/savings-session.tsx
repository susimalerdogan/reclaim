"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useSubscriptions } from "./subscription-store";

const key = "reclaim.savings-selection.v1";
const emptySelection = new Set<string>();
const SavingsContext = createContext<{
  selected: ReadonlySet<string>;
  toggle: (id: string) => void;
  clear: () => void;
} | null>(null);

export function SavingsSession({ children }: { children: ReactNode }) {
  const { records, ready } = useSubscriptions();
  const [stored, setStored] = useState<Set<string> | null>(null);

  useEffect(() => {
    try {
      const values: unknown = JSON.parse(window.sessionStorage.getItem(key) ?? "[]");
      setStored(new Set(Array.isArray(values) ? values.filter((value): value is string => typeof value === "string") : []));
    } catch {
      setStored(new Set());
    }
  }, []);

  useEffect(() => {
    if (!ready || !stored) return;
    const activeIds = new Set(records.filter((record) => record.active).map((record) => record.id));
    const valid = new Set(Array.from(stored).filter((id) => activeIds.has(id)));
    if (valid.size !== stored.size) setStored(valid);
    try {
      window.sessionStorage.setItem(key, JSON.stringify(Array.from(valid)));
    } catch {
      // Keep the selection in memory when session storage is unavailable.
    }
  }, [ready, records, stored]);

  function toggle(id: string) {
    setStored((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return <SavingsContext.Provider value={{ selected: stored ?? emptySelection, toggle, clear: () => setStored(new Set()) }}>{children}</SavingsContext.Provider>;
}

export function useSavingsSession() {
  const session = useContext(SavingsContext);
  if (!session) throw new Error("SavingsSession is required.");
  return session;
}
