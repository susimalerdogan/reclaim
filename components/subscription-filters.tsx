"use client";

import { Check } from "lucide-react";
import { type RefObject } from "react";
import { categories, type Category } from "../lib/subscriptions";
import { AppSheet } from "./app-sheet";

const sortOptions = [
  { value: "date", label: "Next payment" },
  { value: "price", label: "Highest price" },
  { value: "name", label: "Service name" },
] as const;

export type SubscriptionFilters = {
  category: Category | "All";
  sort: (typeof sortOptions)[number]["value"];
};

export const defaultFilters: SubscriptionFilters = { category: "All", sort: "date" };

export function SubscriptionFilterSheet({ dialog, draft, onDraft, apply }: {
  dialog: RefObject<HTMLDialogElement | null>;
  draft: SubscriptionFilters;
  onDraft: (filters: SubscriptionFilters) => void;
  apply: (filters: SubscriptionFilters) => void;
}) {
  const choiceClass = "flex min-h-11 cursor-pointer items-center justify-between gap-1 rounded-lg border border-divider px-2.5 text-xs font-bold has-checked:border-focus has-checked:bg-subtle-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus";
  return (
    <AppSheet dialog={dialog} id="filter-title" title="Filter & sort">
      <form onSubmit={(event) => {
        event.preventDefault();
        apply(draft);
        dialog.current?.close();
      }} className="mt-4 space-y-4">
        <fieldset>
          <legend className="mb-2 text-xs font-extrabold text-focus">Category</legend>
          <div className="grid grid-cols-2 gap-2">
            {(["All", ...categories] as const).map((category) => (
              <label key={category} className={choiceClass}>
                <input type="radio" name="category" className="peer sr-only" checked={draft.category === category}
                  onChange={() => onDraft({ ...draft, category })} />
                {category === "All" ? "All categories" : category}
                <Check size={14} strokeWidth={1.8} className="invisible shrink-0 text-focus peer-checked:visible" aria-hidden="true" />
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-xs font-extrabold text-focus">Sort by</legend>
          <div className="grid grid-cols-3 gap-2">
            {sortOptions.map(({ value, label }) => (
              <label key={value} className={`${choiceClass} justify-center text-center`}>
                <input type="radio" name="sort" className="sr-only" checked={draft.sort === value}
                  onChange={() => onDraft({ ...draft, sort: value })} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => onDraft(defaultFilters)} className="min-h-11 rounded-lg px-3 text-xs font-extrabold text-focus hover:bg-subtle-surface">Reset</button>
          <button type="submit" className="primary-action grow">Apply filters</button>
        </div>
      </form>
    </AppSheet>
  );
}
