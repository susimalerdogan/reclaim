"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { detailPath, startGuide } from "../lib/detail-navigation";
import { calculateSavings } from "../lib/savings";
import { annualCostCents, currency } from "../lib/subscriptions";
import { SpendingComparison } from "./savings-parts";
import { useSavingsSession } from "./savings-session";
import { SecondaryShell } from "./secondary-shell";
import { ServiceBrand } from "./service-brand";
import { useSubscriptions } from "./subscription-store";

export function SavingsResult() {
  const { records } = useSubscriptions();
  const { selected } = useSavingsSession();
  const result = calculateSavings(records, selected);
  const [review, setReview] = useState(false);
  return (
    <SecondaryShell title="Savings result" href="/savings">
      <div className="pb-8 pt-7">
        <div className="rounded-2xl bg-sage/40 px-5 py-6 text-forest">
          <p className="text-xs font-extrabold uppercase tracking-[.14em] text-focus">Your savings scenario</p>
          <h1 className="mt-2 max-w-[16ch] text-balance font-serif text-[38px] leading-[1.02]">More room for what matters.</h1>
          <div className="mt-5 border-t border-focus/25 pt-4">
            <p className="text-xs font-bold text-focus">Potential annual savings</p>
            <p className="mt-1 break-words font-serif financial-figure text-[54px] leading-none tabular-nums">{currency.format(result.savedCents / 100)}</p>
            <p className="mt-2 text-sm font-semibold text-focus">{currency.format(result.savedCents / 1200)} per month equivalent</p>
          </div>
        </div>
        <SpendingComparison {...result} period="yearly" />
        <section className="mt-7" aria-labelledby="selected-subscriptions">
          <h2 id="selected-subscriptions" className="font-serif text-[28px]">Selected subscriptions</h2>
          {result.selectedCount > 0 && <button type="button" className="primary-action mt-3 w-full text-sm" aria-expanded={review} aria-controls="cancellation-options" onClick={() => setReview(!review)}>{review ? "Hide cancellation options" : "Review cancellation options"}</button>}
          {result.selectedCount ? (
            <ul id="cancellation-options" className="mt-2 divide-y divide-divider border-y border-divider">
              {result.active.filter((record) => selected.has(record.id)).map((record) => (
                <li key={record.id} className="py-2">
                  <div className="flex min-h-11 items-center gap-2">
                    <ServiceBrand name={record.name} serviceId={record.serviceId} />
                    <p className="min-w-0 flex-1 break-words text-sm font-extrabold">{record.name}</p>
                    <p className="max-w-[46%] shrink-0 break-all text-right text-xs font-bold">{currency.format(annualCostCents(record) / 100)}<span className="block text-muted-ink">potential / year</span></p>
                  </div>
                  {review && <Link className="ml-12 inline-flex min-h-11 items-center gap-1 text-xs font-extrabold text-focus underline underline-offset-4" href={`${detailPath(record.id)}/cancel?from=savings`} onNavigate={() => startGuide(record.id)}>
                    How to cancel {record.name} <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>}
                </li>
              ))}
            </ul>
          ) : <p className="mt-2 text-sm text-muted-ink">Select active subscriptions in Savings to build an estimate.</p>}

        </section>
        <Link href="/savings" className="mt-2 inline-flex min-h-11 items-center text-sm font-extrabold text-focus underline underline-offset-4">Back to Savings</Link>
      </div>
    </SecondaryShell>
  );
}
