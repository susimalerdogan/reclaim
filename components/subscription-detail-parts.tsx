import Link from "next/link";
import { startGuide } from "../lib/detail-navigation";
import { ArrowLeft, Bell, CalendarDays, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { annualCostCents, currency, paymentDate, paymentDateTime, renewalTiming, type Subscription } from "../lib/subscriptions";
import { SwitchTrack } from "./mobile-fields";
import { ServiceBrand } from "./service-brand";

export function DetailHeader({ back }: { back: () => void }) {
  return (
    <header className="detail-header sticky top-0 z-[5] border-b border-divider bg-canvas">
      <div className="mx-auto grid min-h-14 max-w-5xl grid-cols-[44px_1fr_44px] items-center gap-2 px-4">
        <button type="button" aria-label="Go back" onClick={back} className="icon-control">
          <ArrowLeft size={22} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <p className="text-center text-sm font-extrabold text-forest">Subscription details</p>
      </div>
    </header>
  );
}

export function SubscriptionIdentity({ record }: { record: Subscription }) {
  return (
    <section aria-labelledby="service-name" className="flex flex-col items-center py-6 text-center">
      <ServiceBrand name={record.name} serviceId={record.serviceId} size="large" />
      <h1 id="service-name" className="mt-2 max-w-full break-words font-serif text-[36px] leading-none tracking-[-.025em]">{record.name}</h1>
      <p className={`mt-2 flex items-center gap-1.5 text-xs font-bold ${record.active ? "text-focus" : "text-muted-ink"}`}>
        <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
        {record.active ? "Active" : "Cancelled"}
      </p>
      <p className="mt-3 max-w-full break-all font-serif financial-figure text-[56px] leading-none tracking-[-.035em] text-forest tabular-nums">
        {currency.format(record.cents / 100)}
      </p>
      <p className="mt-1 text-xs font-semibold text-muted-ink">{record.active ? "Billed" : "Previously billed"} {record.cycle}</p>
    </section>
  );
}

export function RenewalSummary({ record, renewal, today }: { record: Subscription; renewal: number | null; today: number }) {
  return (
    <section aria-labelledby="next-payment" className="rounded-2xl bg-forest p-4 text-on-forest">
      <div className="flex items-center gap-2 text-sage">
        <CalendarDays size={17} strokeWidth={1.5} aria-hidden="true" />
        <h2 id="next-payment" className="text-xs font-extrabold tracking-wide">Next payment</h2>
      </div>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        {renewal === null ? (
          <p className="font-serif text-[27px] leading-tight">No upcoming payment</p>
        ) : (
          <>
            <time dateTime={paymentDateTime(renewal)} className="font-serif text-[27px] leading-tight">{paymentDate(renewal, "full")}</time>
            <p className="text-xs font-bold text-sage">{renewalTiming(renewal, today)}</p>
          </>
        )}
      </div>
      <dl className="mt-2.5 flex flex-wrap items-baseline justify-between gap-1 border-t border-sage/25 pt-2.5">
        <dt className="text-xs font-bold text-sage">Annual commitment</dt>
        <dd className="financial-figure max-w-full font-serif text-[24px] tabular-nums">{currency.format(record.active ? annualCostCents(record) / 100 : 0)}</dd>
      </dl>
    </section>
  );
}

export function InformationRow({ label, icon: Icon, children }: { label: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="grid min-h-10 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2 text-xs">
      <dt className="flex items-center gap-2 font-semibold text-muted-ink">
        <Icon className="shrink-0 text-focus" size={16} strokeWidth={1.5} aria-hidden="true" />
        {label}
      </dt>
      <dd className="text-right font-extrabold">{children}</dd>
    </div>
  );
}

export function ReminderToggle({ enabled, active, ready, days, toggle, failed }: {
  enabled: boolean; active: boolean; ready: boolean; days: number; toggle: () => void; failed: boolean;
}) {
  const timing = `${days} ${days === 1 ? "day" : "days"} before renewal`;
  return (
    <div className="border-y border-divider py-2">
      <div className="flex items-center gap-2.5">
        <Bell size={19} strokeWidth={1.5} className="shrink-0 text-focus" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <h2 id="reminder-label" className="text-sm font-extrabold">Payment reminder</h2>
          <p id="reminder-description" className="mt-0.5 text-xs text-muted-ink">
            {active ? (enabled ? `Saved for ${timing}.` : `Save a preference for ${timing}.`) : "Unavailable for cancelled subscriptions."}
          </p>
        </div>
        <button type="button" role="switch" aria-checked={enabled} aria-labelledby="reminder-label" aria-describedby="reminder-description"
          disabled={!active || !ready} onClick={toggle}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg disabled:cursor-default">
          <SwitchTrack checked={enabled} />
        </button>
      </div>
      {active && <p className="pl-[29px] text-xs text-muted-ink">Reminders appear in Reclaim. No push notifications are sent.</p>}
      {failed && <p role="alert" className="mt-2 text-xs font-bold text-error">Couldn’t save this preference. Try again.</p>}
    </div>
  );
}

export function SubscriptionActions({ id, href, active, remove, rememberEdit }: { id: string; href: string; active: boolean; remove: () => void; rememberEdit: () => void }) {
  return (
    <section aria-label="Manage subscription" className="mt-5 grid gap-2">
      <Link href={`${href}/edit`} onNavigate={rememberEdit} className="primary-action text-sm">Edit subscription</Link>
      {active && <Link href={`${href}/cancel`} onNavigate={() => startGuide(id)} className="grid min-h-11 place-items-center rounded-[10px] border border-focus px-3 text-sm font-extrabold text-focus hover:bg-subtle-surface">How to cancel</Link>}
      <button type="button" className="min-h-11 cursor-pointer justify-self-center rounded-lg px-3 text-sm font-extrabold text-error hover:bg-subtle-surface" onClick={remove}>Remove from Reclaim</button>
    </section>
  );
}
