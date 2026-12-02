"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { summarize } from "../lib/subscriptions";
import { Welcome } from "./welcome";
import { BottomNavigation } from "./bottom-navigation";
import { MobileAppShell } from "./mobile-app-shell";
import type { Period } from "./spending-period-control";
import { useSubscriptions } from "./subscription-store";
import { PageShell } from "./page-shell";
import {
  AddSubscriptionButton, FinancialSummary,
  OverviewHeader, SpendingBreakdown, UpcomingPayments,
} from "./overview-parts";

export function Overview() {
  const { today, records, ready, initialized } = useSubscriptions();
  const [period, setPeriod] = useState<Period>("monthly");

  const scroll = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const previous = window.history.state?.reclaimOverview as { period: Period; scroll: number } | undefined;
    if (!previous) return;
    setPeriod(previous.period);
    if (scroll.current) scroll.current.scrollTop = previous.scroll;
  }, []);

  function rememberOverview() {
    window.history.replaceState({
      ...window.history.state,
      reclaimOverview: { period, scroll: scroll.current?.scrollTop ?? 0 },
    }, "");
  }

  const summary = summarize(records, today);
  if (!ready) return <p role="status" className="p-6 text-sm text-muted-ink">Opening Reclaim…</p>;
  if (!initialized) return <Welcome />;

  return (
    <>
      <MobileAppShell scrollRef={scroll} navigation={<BottomNavigation active="Overview" />}>
        <PageShell header={<OverviewHeader />}>
          <div className="pb-4 pt-4">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.14em] text-focus">Overview</p>
                <h1 className="mt-1 font-serif text-[36px] leading-none tracking-[-.025em]">Hello, Alex.</h1>
              </div>
              {records.length > 0 && <AddSubscriptionButton remember={rememberOverview} />}
            </div>
            <div className="grid gap-6">
              <FinancialSummary summary={summary} period={period} onPeriod={setPeriod} />
              {records.length > 0 && <SpendingBreakdown summary={summary} period={period} />}
            </div>
            {records.length > 0 ? <UpcomingPayments upcoming={summary.upcoming} onOpen={rememberOverview} /> : (
              <section className="mt-7 border-y border-divider py-6">
                <h2 className="font-serif text-[30px] leading-tight">A fresh start.</h2>
                <p className="mb-4 mt-2 text-sm text-muted-ink">Add a subscription to see your recurring spending and upcoming payments here.</p>
                <AddSubscriptionButton remember={rememberOverview} first />
              </section>
            )}
          </div>
        </PageShell>
      </MobileAppShell>
    </>
  );
}
