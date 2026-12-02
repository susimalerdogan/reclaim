import { ArrowRight, Check } from "lucide-react";
import { useId } from "react";
import { annualCostCents, currency, type Subscription } from "../lib/subscriptions";
import { SectionHeading } from "./section-heading";
import { ServiceBrand } from "./service-brand";
import { SpendingPeriodControl, type Period } from "./spending-period-control";

const percent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 });

export function SavingsHero({ savedCents, reduction, period, onPeriod }: {
  savedCents: number;
  reduction: number;
  period: Period;
  onPeriod: (period: Period) => void;
}) {
  const amount = currency.format(savedCents / (period === "yearly" ? 100 : 1200));
  return (
    <section aria-labelledby="potential-savings" className="mt-6 rounded-2xl bg-forest p-5 text-on-forest">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="potential-savings" className="text-xs font-extrabold tracking-wide text-sage">Potential savings</h2>
        <SpendingPeriodControl label="Savings period" period={period} onPeriod={onPeriod} />
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-2">
        <p key={amount} className="period-value break-words font-serif financial-figure text-[54px] leading-none tracking-[-.035em] tabular-nums">{amount}</p>
        <p className="mt-1 text-xs font-semibold text-sage">{period === "yearly" ? "Annualized estimate" : "Monthly equivalent"}</p>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-2 border-t border-sage/25 pt-3 text-xs">
          <p className="font-semibold text-sage">Potential spending reduction</p>
          <p className="font-extrabold tabular-nums text-[var(--reclaim-lime)]">{percent.format(reduction)}</p>
        </div>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-on-forest/20" aria-hidden="true">
        <div className="h-full origin-left rounded-sm bg-[var(--reclaim-lime)] transition-transform duration-200" style={{ transform: `scaleX(${reduction})` }} />
      </div>
    </section>
  );
}

export function SpendingComparison({ currentCents, remainingCents, remainingShare, period = "monthly" }: {
  currentCents: number;
  remainingCents: number;
  remainingShare: number;
  period?: Period;
}) {
  const divisor = period === "monthly" ? 1200 : 100;
  const interval = period === "monthly" ? "monthly" : "annual";
  const lines = [
    { label: `Current ${interval} spending`, cents: currentCents, share: currentCents > 0 ? 1 : 0, bar: "bg-focus" },
    { label: `Potential ${interval} spending`, cents: remainingCents, share: remainingShare, bar: "bg-sage" },
  ];
  return (
    <section aria-labelledby="spending-comparison" className="mt-7">
      <SectionHeading id="spending-comparison">Your spending, reimagined.</SectionHeading>
      <dl className="mt-3 space-y-3">
        {lines.map(({ label, cents, share, bar }) => (
          <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,auto)] items-baseline gap-x-2 gap-y-1.5">
            <dt className="text-xs font-semibold text-muted-ink">{label}</dt>
            <dd className="break-all text-right text-sm font-extrabold tabular-nums">{currency.format(cents / divisor)}</dd>
            <div aria-hidden="true" className="col-span-2 h-1.5 overflow-hidden rounded-sm bg-subtle-surface">
              <div className={`h-full origin-left rounded-sm transition-transform duration-200 ${bar}`} style={{ transform: `scaleX(${share})` }} />
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function SelectableSubscriptionRow({ record, checked, toggle }: {
  record: Subscription;
  checked: boolean;
  toggle: () => void;
}) {
  const id = useId();
  return (
    <li>
      <label className="group relative grid min-h-[60px] cursor-pointer grid-cols-[40px_minmax(0,1fr)_auto_20px] items-center gap-2.5 py-2 transition-colors hover:bg-subtle-surface/55 active:bg-subtle-surface has-checked:bg-sage/20 has-focus-visible:outline-2 has-focus-visible:outline-offset-[-2px] has-focus-visible:outline-focus">
        <input type="checkbox" checked={checked} onChange={toggle} aria-label={record.name} aria-describedby={`${id}-category ${id}-price`} className="peer sr-only" />
        <ServiceBrand name={record.name} serviceId={record.serviceId} />
        <span className="min-w-0">
          <span className="block break-words text-sm font-extrabold">{record.name}</span>
          <span id={`${id}-category`} className="block break-words text-xs text-muted-ink group-active:text-focus group-has-checked:text-focus">{record.category}</span>
        </span>
        <span id={`${id}-price`} className="break-all text-right text-sm font-extrabold tabular-nums">
          {currency.format(annualCostCents(record) / 1200)}
          <span className="text-xs font-semibold text-muted-ink group-active:text-focus group-has-checked:text-focus" aria-hidden="true">/mo</span>
          <span className="sr-only"> per month</span>
        </span>
        <span aria-hidden="true" className="grid size-5 place-items-center rounded-[5px] border border-control-border bg-surface text-transparent transition-colors duration-150 peer-checked:border-forest peer-checked:bg-forest peer-checked:text-on-forest">
          <Check size={14} strokeWidth={1.8} />
        </span>
      </label>
    </li>
  );
}

export function SavingsSelectionSummary({ count, savedCents, review }: {
  count: number;
  savedCents: number;
  review: () => void;
}) {
  return (
    <section aria-label="Selection summary" className="mt-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <p className="text-xs font-extrabold text-focus">{count} {count === 1 ? "subscription" : "subscriptions"} selected</p>
        <p className="text-right text-xs font-semibold text-muted-ink">
          <span className="block font-serif text-[28px] leading-none text-forest tabular-nums">{currency.format(savedCents / 1200)}</span>
          Potential monthly savings
        </p>
      </div>
      <button type="button" disabled={count === 0} onClick={review} className="primary-action mt-4 w-full gap-2 text-sm disabled:border-divider disabled:bg-subtle-surface disabled:text-muted-ink">
        Review subscriptions <ArrowRight size={17} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <p className="mt-2.5 text-center text-xs text-muted-ink">Selecting a subscription does not cancel it.</p>
    </section>
  );
}
