"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { demoSubscriptions, localDay, readSubscriptions, storageKey, type Subscription } from "../lib/subscriptions";

export type Preferences = { reminders: boolean; defaultDays: 1 | 3 | 7; read: string[] };
const preferencesKey = "reclaim.preferences.v1";
const defaults: Preferences = { reminders: true, defaultDays: 3, read: [] };

function readPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(preferencesKey) ?? "{}");
    return {
      reminders: saved.reminders !== false,
      defaultDays: saved.defaultDays === 1 || saved.defaultDays === 7 ? saved.defaultDays : 3,
      read: Array.isArray(saved.read) ? saved.read.filter((id: unknown) => typeof id === "string") : [],
    };
  } catch { return defaults; }
}

type Snapshot = { today: number; records: Subscription[]; ready: boolean; initialized: boolean };
const SubscriptionContext = createContext<(Snapshot & { setReminder: (id: string, enabled: boolean) => Promise<boolean>; addSubscription: (record: Omit<Subscription, "id">) => Promise<boolean>;
  editSubscription: (id: string, fields: Partial<Subscription>) => Promise<boolean>;
  removeSubscription: (id: string) => Promise<boolean>;
  cancelSubscription: (id: string) => Promise<boolean>;
  initialize: (demo: boolean) => Promise<boolean>;
  replaceWorkspace: (demo: boolean) => Promise<boolean>;
  preferences: Preferences;
  updatePreferences: (update: (previous: Preferences) => Preferences) => boolean }) | null>(null);

export function SubscriptionStore({ initialToday, children }: { initialToday: number; children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<Snapshot>(() => ({
    today: initialToday,
    ready: false,
    records: [],
    initialized: false,
  }));

  const [preferences, setPreferences] = useState(defaults);

  useEffect(() => {
    function refresh() {
      const today = localDay(new Date());
      setPreferences(readPreferences());
      try {
        const raw = window.localStorage.getItem(storageKey);
        setSnapshot({ today, ready: true, initialized: raw !== null, records: raw === null ? [] : readSubscriptions(raw) ?? [] });
      } catch {
        setSnapshot({ today, ready: true, initialized: false, records: [] });
      }
    }
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  async function updateRecords(update: (records: Subscription[], exists: boolean) => Subscription[] | undefined) {
    function commit() {
      const raw = window.localStorage.getItem(storageKey);
      const records = raw === null ? snapshot.records : readSubscriptions(raw);
      if (!records) return false;
      const updated = update(records, raw !== null);
      if (!updated) return false;
      if (updated !== records || raw === null) window.localStorage.setItem(storageKey, JSON.stringify(updated));
      setSnapshot({ today: localDay(new Date()), ready: true, initialized: true, records: updated });
      return true;
    }

    try {
      return navigator.locks ? await navigator.locks.request(storageKey, commit) : commit();
    } catch {
      return false;
    }
  }

  function setReminder(id: string, enabled: boolean) {
    return updateRecords((records) => {
      if (!records.some((record) => record.id === id && record.active)) return;
      return records.map((record) => record.id === id ? { ...record, reminderEnabled: enabled, reminderDays: record.reminderDays ?? (record.reminderEnabled ? 2 : preferences.defaultDays) } : record);
    });
  }

  function addSubscription(record: Omit<Subscription, "id">) {
    return updateRecords((records) => [...records, { ...record, id: crypto.randomUUID() }]);
  }

  function editSubscription(id: string, fields: Partial<Subscription>) {
    return updateRecords((records) => records.some((item) => item.id === id)
      ? records.map((item) => item.id === id ? { ...item, ...fields, id } : item) : undefined);
  }

  function removeSubscription(id: string) {
    return updateRecords((records) => records.some((item) => item.id === id)
      ? records.filter((item) => item.id !== id) : undefined);
  }

  function cancelSubscription(id: string) {
    return updateRecords((records) => records.some((item) => item.id === id && item.active)
      ? records.map((item) => item.id === id ? { ...item, active: false } : item) : undefined);
  }

  function workspace(demo: boolean) {
    return demo ? demoSubscriptions(localDay(new Date())) : [];
  }

  function updatePreferences(update: (previous: Preferences) => Preferences) {
    const updated = update(readPreferences());
    try {
      localStorage.setItem(preferencesKey, JSON.stringify(updated));
      setPreferences(updated);
      return true;
    } catch { return false; }
  }

  return (
    <SubscriptionContext.Provider value={{
      ...snapshot, preferences, updatePreferences, setReminder, addSubscription, editSubscription,
      removeSubscription, cancelSubscription,
      initialize: (demo) => updateRecords((records, exists) => exists ? records : workspace(demo)),
      replaceWorkspace: (demo) => updateRecords(() => workspace(demo)),
    }}>{children}</SubscriptionContext.Provider>
  );
}

export function useSubscriptions() {
  const snapshot = useContext(SubscriptionContext);
  if (!snapshot) throw new Error("SubscriptionStore is required.");
  return snapshot;
}
