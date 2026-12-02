"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { addSubscriptionPath, consumeAddOrigin } from "../lib/add-flow-navigation";
import { findService } from "../lib/service-catalog";
import { blankDraft, hasActiveDuplicate, type SubscriptionDraft } from "../lib/subscription-form";
import { paymentDateTime, type Category } from "../lib/subscriptions";
import { FlowHeader } from "./add-flow-header";
import { AppSheet, useAppSheet } from "./app-sheet";
import { useToast } from "./app-toast";
import { MobileAppShell } from "./mobile-app-shell";
import { PageShell } from "./page-shell";
import { ServiceCatalog } from "./service-catalog";
import { SubscriptionForm } from "./subscription-form";
import { useSubscriptions } from "./subscription-store";

export function AddSubscriptionFlow() {
  const params = useSearchParams();
  const router = useRouter();
  const from = params.get("from") === "overview" ? "overview" : "subscriptions";
  const chosen = params.get("service");
  const service = chosen ? findService(chosen) : undefined;
  const selection = chosen === "custom" ? chosen : service?.id;

  const { records, today, preferences, addSubscription } = useSubscriptions();
  const notify = useToast();
  const discard = useAppSheet();
  const scroll = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [drafts, setDrafts] = useState<Record<string, SubscriptionDraft>>({});
  const saving = useRef(false);
  const [pending, setPending] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const draft = selection ? drafts[selection] ?? blankDraft(service, preferences.defaultDays) : blankDraft(undefined, preferences.defaultDays);
  const dirty = Object.entries(drafts).some(([key, value]) =>
    JSON.stringify(value) !== JSON.stringify(blankDraft(findService(key), preferences.defaultDays))
  );

  useEffect(() => {
    if (consumeAddOrigin(from)) {
      window.history.replaceState({ ...window.history.state, reclaimAddFlow: from }, "");
    }
  }, [from]);

  useLayoutEffect(() => {
    if (scroll.current) scroll.current.scrollTop = 0;
  }, [selection]);

  function choose(id?: string) {
    const path = addSubscriptionPath(from) + (id ? `&service=${encodeURIComponent(id)}` : "");
    window.history.replaceState({ reclaimAddFlow: window.history.state?.reclaimAddFlow }, "", path);
    setSaveFailed(false);
    requestAnimationFrame(() => {
      const heading = scroll.current?.querySelector("h1");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    });
  }

  function exit() {
    if (window.history.state?.reclaimAddFlow === from) router.back();
    else router.replace(from === "overview" ? "/" : "/subscriptions");
  }

  function requestExit() {
    if (saving.current) return;
    if (dirty) discard.show();
    else exit();
  }

  const duplicate = hasActiveDuplicate(records, { name: draft.name, serviceId: service?.id });

  async function save(cents: number) {
    if (saving.current || !draft.cycle || !draft.category) return;
    saving.current = true;
    setPending(true);
    setSaveFailed(false);
    const saved = await addSubscription({
      name: draft.name.trim(),
      cents,
      cycle: draft.cycle,
      category: draft.category,
      nextPayment: draft.date,
      active: true,
      serviceId: service?.id ?? null,
      reminderEnabled: draft.reminderEnabled,
      reminderDays: draft.reminderDays,
    });
    if (saved) {
      notify("Subscription added.");
      exit();
    } else {
      saving.current = false;
      setPending(false);
      setSaveFailed(true);
    }
  }

  return (
    <>
      <MobileAppShell scrollRef={scroll}>
        <PageShell header={<FlowHeader step={selection ? 2 : 1} busy={pending} close={requestExit}
          back={() => selection ? choose() : requestExit()} />}>
          {selection ? (
            <SubscriptionForm key={selection} service={service} draft={draft}
              update={(value) => setDrafts((previous) => ({ ...previous, [selection]: value }))}
              onChangeService={() => choose()} onSave={save}
              minimumDate={paymentDateTime(today)}
              duplicate={duplicate} pending={pending} saveFailed={saveFailed} />
          ) : (
            <ServiceCatalog query={query} setQuery={setQuery} category={category} setCategory={setCategory}
              select={(item) => choose(item.id)} custom={() => choose("custom")} />
          )}
        </PageShell>
      </MobileAppShell>
      <AppSheet dialog={discard.dialog} id="discard-changes" title="Discard changes?">
        <p className="mt-2 text-sm text-muted-ink">Your new subscription hasn’t been saved.</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => discard.dialog.current?.close()} className="primary-action">Keep editing</button>
          <button type="button" onClick={() => { discard.dialog.current?.close(); exit(); }}
            className="min-h-11 rounded-[10px] border border-error px-2 text-xs font-extrabold text-error hover:bg-subtle-surface">
            Discard changes
          </button>
        </div>
      </AppSheet>
    </>
  );
}
