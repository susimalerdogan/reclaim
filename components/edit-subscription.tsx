"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { consumeEdit, detailPath } from "../lib/detail-navigation";
import { identifyService } from "../lib/service-catalog";
import type { SubscriptionDraft } from "../lib/subscription-form";
import { nextRenewal, paymentDateTime, type Subscription } from "../lib/subscriptions";
import { useAppSheet } from "./app-sheet";
import { useToast } from "./app-toast";
import { ConfirmationSheet } from "./confirmation-sheet";
import { SecondaryShell } from "./secondary-shell";
import { SubscriptionForm } from "./subscription-form";
import { useSubscriptions } from "./subscription-store";

export function EditSubscription({ id }: { id: string }) {
  const { ready, records } = useSubscriptions();
  const record = records.find((item) => item.id === id);
  return record && ready ? <Editor key={id} record={record} /> : (
    <SecondaryShell title="Edit subscription" href="/subscriptions">
      <h1 className="pt-8 font-serif text-[36px]">{ready ? "Subscription unavailable" : "Loading subscription"}</h1>
      {ready && <Link className="primary-action mt-4" href="/subscriptions">Back to Subscriptions</Link>}
    </SecondaryShell>
  );
}

function Editor({ record }: { record: Subscription }) {
  const { today, editSubscription } = useSubscriptions();
  const router = useRouter();
  const notify = useToast();
  const discard = useAppSheet();
  const href = detailPath(record.id);
  const [initial] = useState<SubscriptionDraft>(() => ({
    name: record.name, price: (record.cents / 100).toFixed(2), cycle: record.cycle,
    date: paymentDateTime(nextRenewal(record, today)), category: record.category,
    reminderEnabled: Boolean(record.reminderEnabled), reminderDays: record.reminderDays ?? 2,
  }));
  const [draft, setDraft] = useState(initial);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  useEffect(() => {
    if (consumeEdit(record.id)) window.history.replaceState({ ...window.history.state, reclaimEdit: record.id }, "");
  }, [record.id]);
  function leave() {
    if (window.history.state?.reclaimEdit === record.id) router.back();
    else router.replace(href);
  }
  return (
    <>
      <SecondaryShell title="Subscription details" href={href} back={() => {
        if (busy.current) return;
        if (JSON.stringify(draft) !== JSON.stringify(initial)) discard.show();
        else leave();
      }}>
        <SubscriptionForm mode="edit" service={identifyService(record.name, record.serviceId)} draft={draft}
          update={setDraft} minimumDate={paymentDateTime(today)} duplicate={false} pending={pending} saveFailed={failed}
          onSave={async (cents) => {
            if (busy.current || !draft.cycle || !draft.category) return;
            busy.current = true;
            setPending(true);
            setFailed(false);
            const saved = await editSubscription(record.id, {
              name: draft.name.trim(), cents, cycle: draft.cycle, nextPayment: draft.date === initial.date && draft.cycle === initial.cycle ? record.nextPayment : draft.date,
              category: draft.category, reminderEnabled: draft.reminderEnabled, reminderDays: draft.reminderDays,
            });
            if (saved) { notify("Subscription updated."); leave(); }
            else { setFailed(true); setPending(false); busy.current = false; }
          }} />
      </SecondaryShell>
      <ConfirmationSheet dialog={discard.dialog} id="discard-edit" title="Discard changes?" description="Your edits haven’t been saved."
        confirmLabel="Discard changes" confirm={() => { leave(); return true; }} />
    </>
  );
}
