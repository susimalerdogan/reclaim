"use client";

import { ArrowDownToLine } from "lucide-react";
import { useState } from "react";
import packageInfo from "../package.json";
import { paymentDateTime, reminderOptions } from "../lib/subscriptions";
import { useAppSheet } from "./app-sheet";
import { useToast } from "./app-toast";
import { ConfirmationSheet } from "./confirmation-sheet";
import { useSavingsSession } from "./savings-session";
import { PickerButton, reminderLabel, SwitchTrack, TimingSheet } from "./mobile-fields";
import { SecondaryShell } from "./secondary-shell";
import { useSubscriptions, type Preferences } from "./subscription-store";

export function Settings() {
  const { records, today, preferences, updatePreferences, replaceWorkspace } = useSubscriptions();
  const notify = useToast();
  const { clear } = useSavingsSession();
  const sheet = useAppSheet();
  const timing = useAppSheet();
  const [demo, setDemo] = useState(false);

  function save(update: (previous: Preferences) => Preferences) {
    if (!updatePreferences(update)) notify("Couldn’t save your preferences.");
  }
  function exportData() {
    const blob = new Blob([JSON.stringify({ version: 1, currency: "USD", subscriptions: records }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `reclaim-${paymentDateTime(today)}.json`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const heading = "font-serif text-[28px] leading-tight";
  const action = "flex min-h-11 w-full items-center justify-between gap-3 py-2 text-left text-sm font-extrabold hover:bg-subtle-surface/45";
  return (
    <>
      <SecondaryShell title="Reclaim" href="/">
        <div className="pb-8 pt-7">
          <h1 className="font-serif text-[38px] leading-none">Settings</h1>
          <section className="mt-7" aria-labelledby="preferences">
            <h2 className={heading} id="preferences">Preferences</h2>
            <div className="mt-2 divide-y divide-divider border-y border-divider">
              <div className="flex min-h-11 items-center justify-between gap-2 text-sm">
                <p className="font-bold">Display currency</p><p className="text-muted-ink">USD</p>
              </div>
              <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 py-1.5">
                <label className="text-sm font-bold" htmlFor="default-reminder">Default reminder timing</label>
                <div className="min-w-[142px] flex-1">
                  <PickerButton id="default-reminder" label="Default reminder timing" value={reminderLabel(preferences.defaultDays)} onClick={timing.show} />
                </div>
              </div>
              <label className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-md py-2 text-sm font-bold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus">
                In-app reminders
                <input type="checkbox" role="switch" className="peer sr-only" checked={preferences.reminders}
                  onChange={(event) => save((previous) => ({ ...previous, reminders: event.target.checked }))} />
                <SwitchTrack checked={preferences.reminders} />
              </label>
            </div>
          </section>
          <section className="mt-7" aria-labelledby="data-management">
            <h2 className={heading} id="data-management">Data management</h2>
            <div className="mt-2 divide-y divide-divider border-y border-divider">
              <button type="button" className={`${action} text-focus`} onClick={exportData}>Export subscription data <ArrowDownToLine size={17} strokeWidth={1.5} aria-hidden="true" /></button>
              <button type="button" className={action} onClick={() => { setDemo(true); sheet.show(); }}>Reset demo data</button>
              <button type="button" className={`${action} text-error`} onClick={() => { setDemo(false); sheet.show(); }}>Clear all subscription data</button>
            </div>
          </section>
          <section className="mt-7" aria-labelledby="about-reclaim">
            <h2 className={heading} id="about-reclaim">About Reclaim</h2>
            <p className="mt-2 text-sm text-muted-ink">Reclaim helps you track recurring expenses and explore potential savings. Your subscription data and preferences stay in this browser. You can export your records before clearing them.</p>
            <p className="mt-3 text-xs font-extrabold text-focus">Version {packageInfo.version}</p>
          </section>
        </div>
      </SecondaryShell>
      <TimingSheet dialog={timing.dialog} id="settings-timing" title="Default reminder timing" selection={preferences.defaultDays} options={reminderOptions}
        choose={(value) => {
          const days = reminderOptions.find((option) => option === value);
          if (days) save((prior) => ({ ...prior, defaultDays: days }));
          timing.dialog.current?.close();
        }} />
      <ConfirmationSheet dialog={sheet.dialog} id="reset-workspace" title={demo ? "Reset demo data?" : "Clear all subscription data?"}
        description={demo ? "Replace your current subscriptions with the six demo subscriptions. Export your records first if you want a copy." : "Remove every tracked subscription from this browser. This won’t cancel any services."}
        confirmLabel={demo ? "Reset demo data" : "Clear all data"} keepLabel="Keep my data"
        confirm={async () => {
          const ok = await replaceWorkspace(demo);
          if (ok) {
            clear();
            updatePreferences((previous) => ({ ...previous, read: [] }));
            notify(demo ? "Demo data restored." : "Subscription data cleared.");
          }
          return ok;
        }} />
    </>
  );
}
