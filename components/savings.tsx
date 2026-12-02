"use client";

import { Layers } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { calculateSavings } from "../lib/savings";
import { BottomNavigation } from "./bottom-navigation";
import { MobileAppShell } from "./mobile-app-shell";
import { PageShell } from "./page-shell";
import { SavingsHero, SavingsSelectionSummary, SelectableSubscriptionRow, SpendingComparison } from "./savings-parts";
import { useSavingsSession } from "./savings-session";
import { SectionHeading } from "./section-heading";
import type { Period } from "./spending-period-control";
import { useSubscriptions } from "./subscription-store";

export function Savings() {
  const { records } = useSubscriptions();
  const { selected, toggle } = useSavingsSession();
  const [period, setPeriod] = useState<Period>("yearly");
  const router = useRouter();
  const { active, selectedCount, currentCents, savedCents, remainingCents, reduction, remainingShare } = calculateSavings(records, selected);

  return (
    <>
      <MobileAppShell navigation={<BottomNavigation active="Savings" />}>
        <PageShell header={null}>
          <div className="pb-6 pt-6">
            <header>
              <p className="text-xs font-extrabold uppercase tracking-[.14em] text-focus">Make room for more</p>
              <h1 className="mt-1 font-serif text-[36px] leading-none tracking-[-.025em]">Savings</h1>
              <p className="mt-2 text-sm text-muted-ink">Small changes. More possibilities.</p>
            </header>
            <SavingsHero savedCents={savedCents} reduction={reduction} period={period} onPeriod={setPeriod} />
            <SpendingComparison currentCents={currentCents} remainingCents={remainingCents} remainingShare={remainingShare} period={period} />
            <section aria-labelledby="savings-selection" className="mt-7">
              <SectionHeading id="savings-selection">What could you let go?</SectionHeading>
              <p className="mt-1 text-sm text-muted-ink">Select subscriptions to explore potential savings.</p>
              {active.length ? (
                <ul className="mt-3 divide-y divide-divider border-y border-divider">
                  {active.map((record) => (
                    <SelectableSubscriptionRow key={record.id} record={record} checked={selected.has(record.id)} toggle={() => toggle(record.id)} />
                  ))}
                </ul>
              ) : (
                <div className="mt-3 flex items-center gap-2 border-y border-divider py-4 text-sm text-muted-ink">
                  <Layers size={19} strokeWidth={1.5} className="shrink-0 text-focus" aria-hidden="true" />
                  No active subscriptions to include.
                </div>
              )}
            </section>
            <SavingsSelectionSummary count={selectedCount} savedCents={savedCents} review={() => router.push("/savings/result")} />
          </div>
        </PageShell>
      </MobileAppShell>
    </>
  );
}
