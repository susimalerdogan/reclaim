"use client";

import { ArrowUpRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cancellationGuides } from "../lib/cancellation";
import { useEffect } from "react";
import { consumeGuide, detailPath } from "../lib/detail-navigation";
import { identifyService } from "../lib/service-catalog";
import { useAppSheet } from "./app-sheet";
import { useToast } from "./app-toast";
import { ConfirmationSheet } from "./confirmation-sheet";
import { SecondaryShell } from "./secondary-shell";
import { ServiceBrand } from "./service-brand";
import { useSubscriptions } from "./subscription-store";

export function CancellationGuide({ id }: { id: string }) {
  const { ready, records, cancelSubscription } = useSubscriptions();
  const fromSavings = useSearchParams().get("from") === "savings";
  const router = useRouter();
  const back = fromSavings ? "/savings/result" : detailPath(id);
  useEffect(() => {
    if (consumeGuide(id)) window.history.replaceState({ ...window.history.state, reclaimGuide: id }, "");
  }, [id]);
  function leave() {
    if (window.history.state?.reclaimGuide === id) router.back();
    else router.replace(back);
  }
  const sheet = useAppSheet();
  const notify = useToast();
  const record = records.find((item) => item.id === id);
  const service = record && identifyService(record.name, record.serviceId);
  const guide = service && Object.hasOwn(cancellationGuides, service.id) ? cancellationGuides[service.id] : undefined;
  return (
    <>
      <SecondaryShell title="Cancellation guide" href={back} back={leave}>
        <div className="pb-8 pt-7">
          {record && <ServiceBrand name={record.name} serviceId={record.serviceId} size="large" />}
          <h1 className="mt-3 font-serif text-[38px] leading-none">How to cancel</h1>
          {record ? (
            <>
              <p className="mt-2 text-sm font-extrabold text-focus">{record.name}</p>
              <p className="mt-5 text-sm leading-relaxed text-muted-ink">Complete cancellation with the company that bills you. Reclaim can record your cancellation after you’ve confirmed it with that provider.</p>
              <section aria-label="Where to cancel" className="mt-6 border-y border-divider py-4">
                <h2 className="font-serif text-[26px]">If the service bills you</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">{guide?.text ?? "Check your receipt or statement for the billing provider. Open that provider’s account or billing settings and look for its subscription management or support options."}</p>
                {guide && <a className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-focus underline underline-offset-4" href={guide.href} target="_blank" rel="noreferrer">Open official cancellation instructions <ArrowUpRight size={16} aria-hidden="true" /></a>}
              </section>
              <section aria-label="App store billing" className="border-b border-divider py-4">
                <h2 className="font-serif text-[26px]">If an app store bills you</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">Open subscriptions in the store account shown on your receipt.</p>
                <div className="mt-1 flex flex-wrap gap-x-5">
                  <a className="inline-flex min-h-11 items-center text-sm font-extrabold text-focus underline underline-offset-4" href="https://support.apple.com/en-us/118428" target="_blank" rel="noreferrer">Apple Support <ArrowUpRight className="ml-1" size={14} aria-hidden="true" /></a>
                  <a className="inline-flex min-h-11 items-center text-sm font-extrabold text-focus underline underline-offset-4" href="https://support.google.com/googleplay/answer/7018481?hl=en" target="_blank" rel="noreferrer">Google Play Help <ArrowUpRight className="ml-1" size={14} aria-hidden="true" /></a>
                </div>
              </section>
              {record.active ? <button type="button" className="primary-action mt-6 w-full text-sm" onClick={sheet.show}>I’ve cancelled this subscription</button>
                : <p className="mt-5 text-sm font-extrabold text-focus">Recorded as cancelled in Reclaim.</p>}
            </>
          ) : <p className="mt-3 text-sm leading-relaxed text-muted-ink">{ready ? "This subscription is unavailable." : "Loading subscription…"}</p>}
          <button type="button" onClick={leave} className="mt-2 inline-flex min-h-11 items-center text-sm font-extrabold text-focus underline underline-offset-4">Back to {fromSavings ? "results" : "subscription details"}</button>
        </div>
      </SecondaryShell>
      <ConfirmationSheet dialog={sheet.dialog} id="confirm-cancel" title="Mark as cancelled?"
        description="Confirm only after cancelling with your billing provider. Reclaim will keep the record and exclude it from active spending."
        confirmLabel="Mark as cancelled" keepLabel="Keep active"
        confirm={async () => { const ok = await cancelSubscription(id); if (ok) notify("Marked as cancelled."); return ok; }} />
    </>
  );
}
