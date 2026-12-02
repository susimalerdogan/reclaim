"use client";

import { CalendarDays, CircleDollarSign, CircleDot, Layers, Repeat2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { detailOrigin, detailPath, startEdit } from "../lib/detail-navigation";
import { nextRenewal, paymentDate, paymentDateTime } from "../lib/subscriptions";
import { useAppSheet } from "./app-sheet";
import { ConfirmationSheet } from "./confirmation-sheet";
import { ServiceBrand } from "./service-brand";
import { useToast } from "./app-toast";
import { MobileAppShell } from "./mobile-app-shell";
import { PageShell } from "./page-shell";
import { SectionHeading } from "./section-heading";
import {
  DetailHeader, InformationRow, ReminderToggle, RenewalSummary,
  SubscriptionActions, SubscriptionIdentity,
} from "./subscription-detail-parts";
import { useSubscriptions } from "./subscription-store";

export function SubscriptionDetail({ id }: { id: string }) {
  const { records, today, ready, preferences, setReminder, removeSubscription } = useSubscriptions();
  const router = useRouter();
  const { dialog, show } = useAppSheet();
  const notify = useToast();
  const [reminderFailed, setReminderFailed] = useState(false);
  const record = records.find((item) => item.id === id);
  const renewal = record?.active ? nextRenewal(record, today) : null;
  const enabled = Boolean(record?.active && record.reminderEnabled);

  useEffect(() => {
    const source = detailOrigin(id);
    if (source) {
      window.history.replaceState({ ...window.history.state, reclaimDetail: { id, source } }, "");
    }
  }, [id]);

  function back() {
    if (window.history.state?.reclaimDetail?.id === id || detailOrigin(id)) router.back();
    else router.replace("/subscriptions");
  }

  return (
    <>
      <MobileAppShell>
        <PageShell header={<DetailHeader back={back} />}>
          {record ? (
            <div className="pb-[max(24px,env(safe-area-inset-bottom))]">
              <SubscriptionIdentity record={record} />
              <RenewalSummary record={record} renewal={renewal} today={today} />
              <section aria-labelledby="information" className="mt-6">
                <SectionHeading id="information">Subscription information</SectionHeading>
                <dl className="mt-1 divide-y divide-divider">
                  <InformationRow label="Category" icon={Layers}>{record.category}</InformationRow>
                  <InformationRow label="Billing cycle" icon={Repeat2}><span className="capitalize">{record.cycle}</span></InformationRow>
                  <InformationRow label="Next billing date" icon={CalendarDays}>
                    {renewal === null ? "None" : <time dateTime={paymentDateTime(renewal)}>{paymentDate(renewal, "full")}</time>}
                  </InformationRow>
                  <InformationRow label="Currency" icon={CircleDollarSign}>USD</InformationRow>
                  <InformationRow label="Status" icon={CircleDot}>{record.active ? "Active" : "Cancelled"}</InformationRow>
                </dl>
              </section>
              <ReminderToggle active={record.active} ready={ready} days={record.reminderDays ?? (record.reminderEnabled ? 2 : preferences.defaultDays)} enabled={enabled} failed={reminderFailed}
                toggle={async () => setReminderFailed(!await setReminder(id, !enabled))} />
              <SubscriptionActions id={id} active={record.active} href={detailPath(id)} remove={show} rememberEdit={() => startEdit(id)} />
            </div>
          ) : (
            <section className="py-10">
              <Layers size={24} strokeWidth={1.5} aria-hidden="true" className="text-focus" />
              <h1 className="mt-3 font-serif text-[36px] leading-none">{ready ? "Subscription unavailable" : "Loading subscription"}</h1>
              {ready && (
                <>
                  <p className="mt-3 text-sm text-muted-ink">This subscription may have been removed from Reclaim.</p>
                  <button type="button" onClick={back} className="primary-action mt-5">Return</button>
                </>
              )}
            </section>
          )}
        </PageShell>
      </MobileAppShell>
      <ConfirmationSheet dialog={dialog} id="remove-subscription" title="Remove subscription?"
        description="This removes the subscription from Reclaim. It does not cancel your subscription with the service provider."
        confirmLabel="Remove subscription" keepLabel="Keep subscription" confirm={async () => {
          const removed = await removeSubscription(id);
          if (removed) { notify("Subscription removed."); router.replace("/subscriptions"); }
          return removed;
        }}>
        {record && <div className="mt-4 flex items-center gap-3 text-sm font-extrabold"><ServiceBrand name={record.name} serviceId={record.serviceId} />{record.name}</div>}
      </ConfirmationSheet>
    </>
  );
}
