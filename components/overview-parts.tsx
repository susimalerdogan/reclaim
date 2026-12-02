"use client";

import { ArrowDownLeft, Bell, CalendarDays, CirclePlus, Layers, Settings2 } from "lucide-react";
import Link from "next/link";
import { addSubscriptionPath, beginAddSubscription } from "../lib/add-flow-navigation";
import { detailPath, rememberDetailOrigin } from "../lib/detail-navigation";
import { type CSSProperties } from "react";
import { currency, paymentDate, paymentDateTime, summarize } from "../lib/subscriptions";
import { SpendingPeriodControl, type Period } from "./spending-period-control";
import { ServiceBrand } from "./service-brand";
import { SectionHeading } from "./section-heading";

export function OverviewHeader() {
  return (
    <header className="border-b border-divider">
      <div className="mx-auto flex min-h-[58px] max-w-5xl items-center justify-between px-6">
        <div className="flex items-center gap-3 text-forest">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="font-serif text-[29px] leading-none">Reclaim</span>
        </div>
        <div className="-mr-2 flex gap-1">
          <Link href="/notifications" className="icon-control" aria-label="Notifications">
            <Bell size={21} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <Link href="/settings" className="icon-control" aria-label="Settings">
            <Settings2 size={21} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function AddSubscriptionButton({ remember, first = false }: { remember: () => void; first?: boolean }) {
  return (
    <Link href={addSubscriptionPath("overview")} className="primary-action shrink-0 gap-1.5"
      onNavigate={() => { remember(); beginAddSubscription("overview"); }}>
      <CirclePlus size={15} strokeWidth={1.6} aria-hidden="true" />
      {first ? "Add your first subscription" : <span>Add <span className="hidden @min-[360px]:inline">subscription</span><span className="sr-only @min-[360px]:hidden">subscription</span></span>}
    </Link>
  );
}

type Summary = ReturnType<typeof summarize>;

export function FinancialSummary({ summary, period, onPeriod }: {
  summary: Summary;
  period: Period;
  onPeriod: (period: Period) => void;
}) {
  const amount = summary.annualCents / (period === "monthly" ? 1200 : 100);
  const upcoming = summary.upcoming.reduce((sum, payment) => sum + payment.cents, 0);
  return (
    <section aria-labelledby="spending" className="relative isolate overflow-hidden rounded-2xl bg-forest px-5 pb-3.5 pt-3.5 text-on-forest">
      <div className="ledger-art -z-10" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => <i key={index} style={{ "--index": index } as CSSProperties} />)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <h2 id="spending" className="text-xs font-bold tracking-wide text-sage">Subscription spending</h2>
        <SpendingPeriodControl period={period} onPeriod={onPeriod} />
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-1.5">
        <p key={period} className="period-value financial-figure font-serif text-[clamp(3rem,13cqi,3.5rem)] leading-none tracking-[-.035em] tabular-nums">{currency.format(amount)}</p>
        <p className="mt-1 text-xs text-sage">{period === "monthly" ? "Monthly equivalent" : "Annual equivalent"}</p>
      </div>
      <dl className="mt-3 grid grid-cols-2 border-t border-sage/25 pt-2.5">
        <div className="flex flex-col gap-1">
          <dt className="flex items-center gap-1.5 text-xs text-sage"><Layers size={14} strokeWidth={1.5} aria-hidden="true" /> Active subscriptions</dt>
          <dd className="font-serif text-[26px] leading-none">{summary.activeCount}</dd>
        </div>
        <div className="flex flex-col gap-1 border-l border-sage/25 pl-3 ">
          <dt className="flex items-center gap-1.5 text-xs text-sage"><CalendarDays size={14} strokeWidth={1.5} aria-hidden="true" /> Due in 7 days</dt>
          <dd className="financial-figure font-serif text-[26px]">{currency.format(upcoming / 100)}</dd>
        </div>
      </dl>
    </section>
  );
}

export function SpendingBreakdown({ summary, period }: { summary: Summary; period: Period }) {
  return (
    <section aria-labelledby="breakdown" className="min-w-0">
      <SectionHeading id="breakdown">Spending breakdown</SectionHeading>
      {summary.annualCents > 0 ? (
        <>
          <div className="mt-3 flex h-2.5 gap-0.5 overflow-hidden rounded-sm" aria-hidden="true">
            {summary.breakdown.filter(({ annualCents }) => annualCents > 0).map(({ category, annualCents }) => (
              <span key={category} className="min-w-0" style={{
                flexGrow: annualCents,
                backgroundColor: `var(--chart-${category.toLowerCase()})`,
              }} />
            ))}
          </div>
          <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 @min-[370px]:grid-cols-2">
            {summary.breakdown.map(({ category, annualCents }) => (
              <li key={category} className="flex min-w-0 items-center gap-1.5 text-xs">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-[2px]" style={{ backgroundColor: `var(--chart-${category.toLowerCase()})` }} />
                <span className="text-muted-ink">{category}</span>
                <span className="ml-auto min-w-0 break-all text-right font-extrabold tabular-nums">{currency.format(annualCents / (period === "monthly" ? 1200 : 100))}</span>
              </li>
            ))}
          </ul>
        </>
      ) : <p className="mt-3 text-sm text-muted-ink">Add a paid subscription to see spending by category.</p>}
    </section>
  );
}

export function UpcomingPayments({ upcoming, onOpen }: { upcoming: Summary["upcoming"]; onOpen: () => void }) {
  return (
    <section aria-labelledby="upcoming" className="mt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <SectionHeading id="upcoming">Upcoming payments</SectionHeading>
        <span className="text-xs font-semibold text-muted-ink">Next 7 days</span>
      </div>
      {upcoming.length ? (
        <ul className="mt-2 divide-y divide-divider border-y border-divider">
          {upcoming.map((payment) => (
            <li key={payment.id}>
              <Link href={detailPath(payment.id)} onNavigate={() => { onOpen(); rememberDetailOrigin(payment.id, "overview"); }}
                className="flex min-h-[52px] items-center gap-3 py-2 hover:bg-subtle-surface/50 focus-visible:outline-offset-[-2px]">
                <ServiceBrand name={payment.name} serviceId={payment.serviceId} />
                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm font-extrabold">{payment.name}</p>
                  <p className="text-xs capitalize text-muted-ink">{payment.cycle}</p>
                </div>
                <div className="max-w-[48%] shrink-0 break-all text-right">
                  <p className="text-sm font-extrabold tabular-nums">{currency.format(payment.cents / 100)}</p>
                  <time className="block text-xs text-muted-ink" dateTime={paymentDateTime(payment.renewal)}>{paymentDate(payment.renewal)}</time>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-ink">
          <ArrowDownLeft size={18} aria-hidden="true" /> No payments due in the next 7 days.
        </p>
      )}
    </section>
  );
}
