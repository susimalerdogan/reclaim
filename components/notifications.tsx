"use client";

import { Bell, ChevronRight } from "lucide-react";
import Link from "next/link";
import { detailPath, rememberDetailOrigin } from "../lib/detail-navigation";
import { currency, nextRenewal, paymentDate, paymentDateTime, renewalTiming } from "../lib/subscriptions";
import { useToast } from "./app-toast";
import { SecondaryShell } from "./secondary-shell";
import { ServiceBrand } from "./service-brand";
import { useSubscriptions } from "./subscription-store";

export function Notifications() {
  const { records, today, preferences, updatePreferences } = useSubscriptions();
  const notify = useToast();
  const reminders = preferences.reminders ? records.flatMap((record) => {
    if (!record.active || !record.reminderEnabled) return [];
    const renewal = nextRenewal(record, today);
    const days = record.reminderDays ?? 2;
    return renewal - today <= days * 86_400_000
      ? [{ record, renewal, key: `${record.id}:${paymentDateTime(renewal)}` }] : [];
  }).sort((a, b) => a.renewal - b.renewal) : [];
  const read = new Set(preferences.read);
  function mark(keys: string[]) {
    if (!updatePreferences((prior) => ({ ...prior, read: [...new Set([...prior.read, ...keys])] }))) {
      notify("Couldn’t save read status.");
    }
  }
  return (
    <SecondaryShell title="Reclaim" href="/">
      <div className="pb-8 pt-7">
        <p className="text-xs font-extrabold uppercase tracking-[.14em] text-focus">Renewal reminders</p>
        <h1 className="mt-1 font-serif text-[38px] leading-none">Notifications</h1>
        <div className="mt-5 flex items-center justify-between gap-2 border-b border-divider pb-1">
          <p className="text-xs font-extrabold text-focus">{reminders.filter(({ key }) => !read.has(key)).length} unread</p>
          <button type="button" disabled={reminders.every(({ key }) => read.has(key))} onClick={() => mark(reminders.map(({ key }) => key))}
            className="min-h-11 rounded-lg px-2 text-xs font-extrabold text-focus hover:bg-subtle-surface disabled:text-muted-ink">Mark all as read</button>
        </div>
        {reminders.length ? (
          <ul className="divide-y divide-divider">
            {reminders.map(({ key, record, renewal }) => (
              <li key={key}>
                <Link href={detailPath(record.id)} onNavigate={() => { mark([key]); rememberDetailOrigin(record.id, "notifications"); }}
                  className="flex min-h-[66px] items-center gap-3 py-2.5 hover:bg-subtle-surface/40">
                  <ServiceBrand name={record.name} serviceId={record.serviceId} />
                  <span className="min-w-0 flex-1">
                    <span className="block break-words text-sm font-extrabold">{record.name} renews</span>
                    <span className="block text-xs text-muted-ink">{renewalTiming(renewal, today)} · {paymentDate(renewal)} · {currency.format(record.cents / 100)}</span>
                  </span>
                  {!read.has(key) && <span className="size-2 shrink-0 rounded-full bg-focus"><span className="sr-only">Unread</span></span>}
                  <ChevronRight size={16} strokeWidth={1.5} className="shrink-0 text-muted-ink" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-7">
            <Bell size={23} strokeWidth={1.5} aria-hidden="true" className="text-focus" />
            <h2 className="mt-2 font-serif text-[28px]">{preferences.reminders ? "You’re all caught up." : "In-app reminders are off."}</h2>
            <p className="text-sm text-muted-ink">{preferences.reminders ? "Renewals appear here when they enter your saved reminder window." : "You can turn them on in Settings."}</p>
          </div>
        )}
        <p className="mt-4 text-xs text-muted-ink">Reminders appear in Reclaim. No push notifications are sent.</p>
      </div>
    </SecondaryShell>
  );
}
