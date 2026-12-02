"use client";

import { Bell } from "lucide-react";
import { useLayoutEffect, useState, type ReactNode } from "react";
import type { CatalogService } from "../lib/service-catalog";
import { parsePrice, validateSubscription, type FormErrors, type SubscriptionDraft } from "../lib/subscription-form";
import { annualCostCents, categories, currency, paymentDate, reminderOptions } from "../lib/subscriptions";
import { ServiceBrand } from "./service-brand";

import { AppSheet, useAppSheet } from "./app-sheet";
import { CalendarPanel, fieldControl as control, OptionList, PickerButton, reminderLabel, SwitchTrack } from "./mobile-fields";

const fields = ["name", "price", "cycle", "date", "category"] as const;

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-extrabold text-ink">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1 text-xs font-semibold text-error">{error}</p>}
    </div>
  );
}

function AnnualCostPreview({ draft }: { draft: SubscriptionDraft }) {
  const cents = parsePrice(draft.price);
  const estimate = cents === null || !draft.cycle ? null : annualCostCents({ cents, cycle: draft.cycle });
  return (
    <section aria-labelledby="annual-preview" className="mt-6 rounded-xl bg-sage/25 p-4">
      <h2 id="annual-preview" className="text-xs font-extrabold text-focus">Your annual commitment</h2>
      <p className="mt-1 break-words font-serif financial-figure text-[40px] leading-none text-forest tabular-nums">{estimate === null ? "—" : currency.format(estimate / 100)}</p>
      <p className="mt-2 text-xs font-semibold text-focus">Estimated recurring cost per year.</p>
    </section>
  );
}

export function SubscriptionForm({ service, draft, update, onChangeService, onSave, minimumDate, duplicate, pending, saveFailed, mode = "add" }: {
  service?: CatalogService;
  draft: SubscriptionDraft;
  update: (draft: SubscriptionDraft) => void;
  onChangeService?: () => void;
  onSave: (cents: number) => void;
  minimumDate: string;
  duplicate: boolean;
  pending: boolean;
  saveFailed: boolean;
  mode?: "add" | "edit";
}) {
  const picker = useAppSheet();
  const [panel, setPanel] = useState<"date" | "category" | "timing">("date");
  function open(field: typeof panel) { setPanel(field); picker.show(); }
  const [attempt, setAttempt] = useState<{ first: (typeof fields)[number] } | null>(null);
  const errors: FormErrors = attempt ? validateSubscription(draft, minimumDate).errors : {};

  useLayoutEffect(() => {
    if (attempt) document.getElementById(`subscription-${attempt.first}`)?.focus();
  }, [attempt]);

  function change<Key extends keyof SubscriptionDraft>(key: Key, value: SubscriptionDraft[Key]) {
    update({ ...draft, [key]: value });
  }

  function invalid(field: keyof SubscriptionDraft) {
    const id = `subscription-${field}`;
    return { id, "aria-invalid": Boolean(errors[field]), "aria-describedby": errors[field] ? `${id}-error` : undefined };
  }

  return (
    <div className="pb-[max(24px,env(safe-area-inset-bottom))] pt-6">
      <hgroup>
        <h1 className="font-serif text-[36px] leading-none tracking-[-.025em]">{mode === "edit" ? "Edit subscription" : "Make it yours."}</h1>
        <p className="mt-2 text-sm text-muted-ink">{mode === "edit" ? "Keep your recurring expenses up to date." : "Tell us a little about your subscription."}</p>
      </hgroup>
      <div className="mt-5 flex items-center gap-3 border-y border-divider py-3">
        <ServiceBrand name={service?.name ?? (draft.name || "Custom service")} serviceId={service?.id ?? null} />
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-extrabold">{service?.name ?? (draft.name || "Custom service")}</p>
          <p className="text-xs text-muted-ink">{draft.category || "Choose a category below"}</p>
        </div>
        {onChangeService && <button type="button" onClick={onChangeService} disabled={pending} className="min-h-11 rounded-lg px-2 text-xs font-extrabold text-focus hover:bg-subtle-surface">Change</button>}
      </div>
      {duplicate && <p role="status" className="mt-3 border-l-2 border-focus pl-3 text-xs font-semibold text-focus">You already track an active subscription for this service. You can still add another.</p>}

      <form noValidate aria-busy={pending} className="mt-5" onSubmit={(event) => {
        event.preventDefault();
        const result = validateSubscription(draft, minimumDate);
        const first = fields.find((field) => result.errors[field]);
        if (first) {
          setAttempt({ first });
          return;
        }
        if (result.cents !== null) onSave(result.cents);
      }}>
        <fieldset disabled={pending} className="space-y-4">
          <legend className="sr-only">Subscription information</legend>
          <Field label="Subscription name" id="subscription-name" error={errors.name}>
            <input {...invalid("name")} required maxLength={100} className={control} value={draft.name}
              onChange={(event) => change("name", event.target.value)} />
          </Field>
          <div className="grid grid-cols-[minmax(0,1fr)_86px] gap-3">
            <Field label="Subscription price" id="subscription-price" error={errors.price}>
              <div className="relative">
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 grid items-center text-sm font-bold text-muted-ink">$</span>
                <input {...invalid("price")} required inputMode="decimal" className={`${control} pl-7`} value={draft.price}
                  onChange={(event) => change("price", event.target.value)} />
              </div>
            </Field>
            <Field label="Currency" id="subscription-currency">
              <input id="subscription-currency" className={`${control} bg-subtle-surface font-semibold`} value="USD" readOnly />
            </Field>
          </div>
          <fieldset aria-describedby={errors.cycle ? "subscription-cycle-error" : undefined}>
            <legend className="mb-1.5 text-sm font-extrabold">Billing cycle</legend>
            <div className="grid grid-cols-2 gap-1 rounded-[10px] border border-control-border bg-surface p-1">
              {(["monthly", "yearly"] as const).map((cycle) => (
                <label key={cycle} className="relative cursor-pointer">
                  <input id={cycle === "monthly" ? "subscription-cycle" : undefined} type="radio" name="billing-cycle" className="peer sr-only"
                    aria-invalid={Boolean(errors.cycle)} checked={draft.cycle === cycle} onChange={() => change("cycle", cycle)} />
                  <span className="grid min-h-11 place-items-center rounded-lg text-sm font-bold capitalize text-focus peer-checked:bg-forest peer-checked:text-on-forest peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">{cycle}</span>
                </label>
              ))}
            </div>
            {errors.cycle && <p id="subscription-cycle-error" className="mt-1 text-xs font-semibold text-error">{errors.cycle}</p>}
          </fieldset>
          <Field label="Next billing date" id="subscription-date" error={errors.date}>
            <PickerButton id="subscription-date" label="Next billing date" calendar value={draft.date ? paymentDate(Date.parse(draft.date), "full") : undefined}
              invalid={Boolean(errors.date)} description={invalid("date")["aria-describedby"]} onClick={() => open("date")} />
          </Field>
          <Field label="Category" id="subscription-category" error={errors.category}>
            <PickerButton id="subscription-category" label="Category" value={draft.category || undefined}
              invalid={Boolean(errors.category)} description={invalid("category")["aria-describedby"]} onClick={() => open("category")} />
          </Field>
          <div className="border-t border-divider pt-2">
            <label className="relative flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus">
              <input type="checkbox" role="switch" className="peer sr-only" checked={draft.reminderEnabled} aria-describedby="reminder-help"
                onChange={(event) => change("reminderEnabled", event.target.checked)} />
              <Bell size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-focus" />
              <span className="flex-1 text-sm font-extrabold">Payment reminder</span>
              <SwitchTrack checked={draft.reminderEnabled} />
            </label>
            <p id="reminder-help" className="pl-7 text-xs text-muted-ink">Reminders appear in Reclaim. No push notifications are sent.</p>
          </div>
          {draft.reminderEnabled && (
            <Field label="Reminder timing" id="subscription-reminder-days">
              <PickerButton id="subscription-reminder-days" label="Reminder timing" value={reminderLabel(draft.reminderDays)} onClick={() => open("timing")} />
            </Field>
          )}
        </fieldset>
        <AnnualCostPreview draft={draft} />
        {saveFailed && <p role="alert" className="mt-3 text-sm font-semibold text-error">Couldn’t save the subscription. Try again.</p>}
        <button type="submit" disabled={pending} className="primary-action mt-4 w-full text-sm">
          {pending ? "Saving…" : mode === "edit" ? "Save changes" : "Add subscription"}
        </button>
      </form>
      <AppSheet dialog={picker.dialog} id="subscription-picker-title"
        title={panel === "date" ? "Next billing date" : panel === "category" ? "Choose a category" : "Reminder timing"}>
        {panel === "date" ? <CalendarPanel key={draft.date} value={draft.date} minimumDate={minimumDate}
          choose={(value) => { change("date", value); picker.dialog.current?.close(); }} />
          : panel === "category" ? <OptionList selected={draft.category} options={categories.map((value) => ({ value, label: value }))}
            choose={(value) => { change("category", value); picker.dialog.current?.close(); }} />
          : <OptionList selected={draft.reminderDays} options={(draft.reminderDays === 2 ? [1, 2, 3, 7] as const : reminderOptions).map((value) => ({ value, label: reminderLabel(value) }))}
            choose={(value) => { change("reminderDays", value); picker.dialog.current?.close(); }} />}
      </AppSheet>
    </div>
  );
}
