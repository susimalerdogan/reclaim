import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { detailPath } from "../lib/detail-navigation";
import { currency, paymentDate, paymentDateTime, type Subscription } from "../lib/subscriptions";
import { ServiceBrand } from "./service-brand";

export function SubscriptionRow({ subscription, renewal, open }: {
  subscription: Subscription;
  renewal: number | null;
  open: () => void;
}) {
  return (
    <li>
      <Link href={detailPath(subscription.id)} onNavigate={open}
        className="grid min-h-[60px] w-full cursor-pointer grid-cols-[40px_minmax(0,1fr)_auto_14px] items-center gap-2.5 py-2 text-left hover:bg-subtle-surface/50 active:bg-subtle-surface focus-visible:outline-offset-[-2px]">
        <ServiceBrand name={subscription.name} serviceId={subscription.serviceId} />
        <span className="min-w-0">
          <span className="block break-words text-sm font-extrabold">{subscription.name}</span>
          <span className="block break-words text-xs text-muted-ink">{subscription.category}</span>
        </span>
        <span className="text-right">
          <span className="block break-all text-sm font-extrabold tabular-nums">
            {currency.format(subscription.cents / 100)}
            <span className="text-xs font-semibold text-muted-ink" aria-hidden="true">/{subscription.cycle === "monthly" ? "mo" : "yr"}</span>
            <span className="sr-only">{subscription.cycle === "monthly" ? " per month" : " per year"}</span>
          </span>
          {renewal !== null ? (
            <time dateTime={paymentDateTime(renewal)} className="block text-xs text-muted-ink">{paymentDate(renewal)}</time>
          ) : <span className="block text-xs text-muted-ink">Cancelled</span>}
        </span>
        <ChevronRight size={15} strokeWidth={1.5} className="text-muted-ink" aria-hidden="true" />
      </Link>
    </li>
  );
}
