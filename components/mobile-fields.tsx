"use client";

import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { paymentDate, paymentDateTime } from "../lib/subscriptions";
import { AppSheet } from "./app-sheet";

export const fieldControl = "min-h-11 w-full min-w-0 rounded-[10px] border border-control-border bg-surface px-3 text-base text-ink placeholder:text-muted-ink aria-invalid:border-error";
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const dayMs = 86_400_000;

export function PickerButton({ id, label, value, calendar, invalid, description, onClick }: {
  id: string; label: string; value?: string; calendar?: boolean; invalid?: boolean; description?: string; onClick: () => void;
}) {
  const Icon = calendar ? CalendarDays : ChevronDown;
  return (
    <button type="button" id={id} aria-label={value ? `${label}: ${value}` : label} aria-haspopup="dialog"
      aria-invalid={invalid} aria-describedby={description} onClick={onClick}
      className={`${fieldControl} flex cursor-pointer items-center justify-between gap-2 text-left hover:bg-canvas`}>
      <span className={value ? "" : "text-muted-ink"}>{value ?? (calendar ? "Choose a date" : "Choose an option")}</span>
      <Icon size={18} strokeWidth={1.5} className="shrink-0 text-focus" aria-hidden="true" />
    </button>
  );
}

export function SwitchTrack({ checked }: { checked: boolean }) {
  return (
    <span aria-hidden="true" className={`relative h-6 w-10 shrink-0 rounded-full border transition-colors duration-150 ${checked ? "border-forest bg-forest" : "border-control-border bg-subtle-surface"}`}>
      <span className={`absolute left-[3px] top-[3px] size-4 rounded-full transition-transform duration-150 ${checked ? "translate-x-4 bg-on-forest" : "bg-muted-ink"}`} />
    </span>
  );
}

export function OptionList<Value extends string | number>({ options, selected, choose }: {
  options: readonly { value: Value; label: string }[];
  selected: Value;
  choose: (value: Value) => void;
}) {
  return (
    <ul className="mt-3 divide-y divide-divider border-y border-divider">
      {options.map(({ value, label }) => (
        <li key={value}>
          <button type="button" aria-pressed={selected === value} onClick={() => choose(value)}
            className="flex min-h-12 w-full items-center justify-between gap-2 rounded-md px-2.5 text-left text-sm font-bold hover:bg-subtle-surface aria-pressed:bg-sage/25 aria-pressed:text-forest">
            {label}{selected === value && <Check size={18} strokeWidth={1.7} aria-hidden="true" />}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function TimingSheet({ dialog, id, title, selection, options, choose }: {
  dialog: RefObject<HTMLDialogElement | null>; id: string; title: string;
  selection: number; options: readonly number[]; choose: (value: number) => void;
}) {
  return (
    <AppSheet dialog={dialog} id={id} title={title}>
      <OptionList selected={selection} options={options.map((value) => ({ value, label: reminderLabel(value) }))} choose={choose} />
    </AppSheet>
  );
}

export function reminderLabel(days: number) {
  return `${days} ${days === 1 ? "day" : "days"} before`;
}

function startOfMonth(day: number) {
  const date = new Date(day);
  date.setUTCDate(1);
  return date.valueOf();
}

function shiftMonth(day: number, shift: number) {
  const date = new Date(day);
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + shift);
  return date.valueOf();
}

export function CalendarPanel({ value, minimumDate, choose }: {
  value: string; minimumDate: string; choose: (value: string) => void;
}) {
  const minimum = Date.parse(minimumDate);
  const maximum = Date.parse("9999-12-31");
  const current = Math.max(Date.parse(value) || minimum, minimum);
  const [month, setMonth] = useState(() => startOfMonth(current));
  const [focused, setFocused] = useState(current);
  const grid = useRef<HTMLDivElement>(null);
  const monthDate = new Date(month);
  const nextMonth = shiftMonth(month, 1);
  const cells = Array.from({ length: 42 }, (_, index) => month + (index - monthDate.getUTCDay()) * dayMs);

  function moveMonth(direction: number) {
    const next = shiftMonth(month, direction);
    setMonth(next);
    setFocused(Math.max(next, minimum));
  }

  function moveDay(event: KeyboardEvent<HTMLButtonElement>, day: number) {
    const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let target: number;
    if (event.key in offsets) target = day + offsets[event.key] * dayMs;
    else if (event.key === "Home") target = day - new Date(day).getUTCDay() * dayMs;
    else if (event.key === "End") target = day + (6 - new Date(day).getUTCDay()) * dayMs;
    else if (event.key === "PageUp" || event.key === "PageDown") {
      const next = shiftMonth(day, event.key === "PageUp" ? -1 : 1);
      const lastDay = shiftMonth(next, 1) - dayMs;
      target = Math.min(next + (new Date(day).getUTCDate() - 1) * dayMs, lastDay);
    } else return;
    event.preventDefault();
    target = Math.min(maximum, Math.max(target, minimum));
    setMonth(startOfMonth(target));
    setFocused(target);
    requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>(`[data-day="${target}"]`)?.focus());
  }

  return (
    <div className="mt-2" ref={grid}>
      <p className="sr-only">Use the arrow keys to move between dates. Page Up and Page Down change the month.</p>
      <div className="flex items-center justify-between gap-2">
        <button className="icon-control disabled:opacity-40" type="button" aria-label="Previous month" disabled={month <= startOfMonth(minimum)} onClick={() => moveMonth(-1)}><ChevronLeft size={20} strokeWidth={1.5} aria-hidden="true" /></button>
        <p aria-live="polite" className="text-center text-sm font-extrabold text-forest">{monthLabel.format(month)}</p>
        <button className="icon-control disabled:opacity-40" type="button" aria-label="Next month" disabled={nextMonth > maximum} onClick={() => moveMonth(1)}><ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" /></button>
      </div>
      <div className="-mx-5 mt-1 grid grid-cols-7 text-center">
        {weekdays.map((label) => <span key={label} className="py-2 text-xs font-bold text-muted-ink" aria-hidden="true">{label}</span>)}
        {cells.map((day) => {
          if (day < month || day >= nextMonth) return <span key={day} aria-hidden="true" />;
          const selected = Date.parse(value) === day;
          return (
            <button key={day} type="button" data-day={day} disabled={day < minimum} tabIndex={day === focused ? 0 : -1}
              aria-label={paymentDate(day, "full")} aria-current={day === minimum ? "date" : undefined} aria-pressed={selected}
              onClick={() => choose(paymentDateTime(day))} onKeyDown={(event) => moveDay(event, day)}
              className="min-h-11 rounded-lg text-sm font-bold text-forest hover:bg-subtle-surface focus-visible:outline-offset-[-3px] disabled:text-muted-ink disabled:opacity-60 aria-pressed:bg-forest aria-pressed:text-on-forest">
              {new Date(day).getUTCDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
