"use client";

import { Layers, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { addSubscriptionPath, beginAddSubscription } from "../lib/add-flow-navigation";
import { rememberDetailOrigin } from "../lib/detail-navigation";
import { currency, nextRenewal, summarize } from "../lib/subscriptions";
import { useAppSheet } from "./app-sheet";
import { BottomNavigation } from "./bottom-navigation";
import { MobileAppShell } from "./mobile-app-shell";
import { PageShell } from "./page-shell";
import { defaultFilters, SubscriptionFilterSheet, type SubscriptionFilters } from "./subscription-filters";
import { SubscriptionRow } from "./subscription-row";
import { useSubscriptions } from "./subscription-store";

const statuses = ["All", "Active", "Cancelled"] as const;

type CatalogPosition = {
  query: string;
  status: (typeof statuses)[number];
  filters: SubscriptionFilters;
  scroll: number;
};

export function Subscriptions() {
  const { records, today } = useSubscriptions();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");
  const [filters, setFilters] = useState(defaultFilters);
  const [draft, setDraft] = useState(defaultFilters);
  const filterSheet = useAppSheet();
  const search = useRef<HTMLInputElement>(null);
  const scroll = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const previous = window.history.state?.reclaimCatalog as CatalogPosition | undefined;
    if (!previous) return;
    setQuery(previous.query);
    setStatus(previous.status);
    setFilters(previous.filters);
    const frame = requestAnimationFrame(() => {
      if (scroll.current) scroll.current.scrollTop = previous.scroll;
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function rememberCatalog() {
    const position: CatalogPosition = { query, status, filters, scroll: scroll.current?.scrollTop ?? 0 };
    window.history.replaceState({ ...window.history.state, reclaimCatalog: position }, "");
  }

  function openDetail(id: string) {
    rememberCatalog();
    rememberDetailOrigin(id, "subscriptions");
  }

  function openAdd() {
    rememberCatalog();
    beginAddSubscription("subscriptions");
  }
  const { activeCount, annualCents } = summarize(records, today);
  const hasExtraFilters = filters.category !== "All" || filters.sort !== "date";

  const term = query.trim().toLowerCase();
  const results = records
    .filter((record) => (
      (status === "All" || record.active === (status === "Active")) &&
      (filters.category === "All" || record.category === filters.category) &&
      (record.name.toLowerCase().includes(term) || record.category.toLowerCase().includes(term))
    ))
    .map((record) => ({ record, renewal: record.active ? nextRenewal(record, today) : null }))
    .sort((a, b) => {
      const byName = a.record.name.localeCompare(b.record.name, "en-US");
      if (filters.sort === "name") return byName;
      if (filters.sort === "price") return b.record.cents - a.record.cents || byName;
      return (a.renewal ?? Infinity) - (b.renewal ?? Infinity) || byName;
    });

  function resetSearch() {
    setQuery("");
    setStatus("All");
    setFilters(defaultFilters);
  }

  const noCancelled = status === "Cancelled" && records.every((record) => record.active);
  const showReset = records.length > 0 && (term !== "" || filters.category !== "All" || (status !== "All" && !noCancelled));
  return (
    <>
      <MobileAppShell scrollRef={scroll} navigation={<BottomNavigation active="Subscriptions" />}>
        <PageShell header={null}>
          <div className="pb-6 pt-6">
            <header className="flex items-end justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.14em] text-focus">Your subscriptions</p>
                <h1 className="mt-1 font-serif text-[36px] leading-none tracking-[-.025em]">Subscriptions</h1>
              </div>
              <Link href={addSubscriptionPath("subscriptions")} aria-label="Add subscription" onNavigate={openAdd}
                className="primary-action size-11 shrink-0 rounded-full p-0 active:bg-focus">
                <Plus size={22} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </header>

            <section aria-labelledby="commitment" className="mt-6 border-y border-divider py-3">
              <h2 id="commitment" className="text-xs font-extrabold tracking-wide text-focus">Monthly commitment</h2>
              <div className="mt-1.5 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                <p className="font-serif financial-figure text-[50px] leading-none tracking-[-.035em] text-forest tabular-nums">{currency.format(annualCents / 1200)}</p>
                <p className="pb-1 text-xs font-semibold text-muted-ink"><strong className="font-extrabold text-ink">{activeCount}</strong> active {activeCount === 1 ? "subscription" : "subscriptions"}</p>
              </div>
            </section>

            <section aria-label="Subscription list" className="mt-5">
              <div role="search" className="flex gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-[10px] border border-control-border bg-surface pl-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
                  <Search size={17} strokeWidth={1.6} className="shrink-0 text-muted-ink" aria-hidden="true" />
                  <input ref={search} type="search" aria-label="Search subscriptions" placeholder="Search subscriptions" value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="min-h-11 min-w-0 flex-1 bg-transparent pr-2 text-base placeholder:text-muted-ink focus-visible:outline-none [&::-webkit-search-cancel-button]:appearance-none" />
                  {query && (
                    <button type="button" aria-label="Clear search" className="icon-control shrink-0"
                      onClick={() => { setQuery(""); search.current?.focus(); }}>
                      <X size={16} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  )}
                </div>
                <button type="button" aria-label={hasExtraFilters ? "Filter and sort, options applied" : "Filter and sort"} aria-haspopup="dialog"
                  onClick={() => { setDraft(filters); filterSheet.show(); }}
                  className={`relative grid size-12 shrink-0 cursor-pointer place-items-center rounded-[10px] border ${hasExtraFilters ? "border-focus bg-forest text-on-forest active:bg-focus" : "border-control-border bg-surface text-forest hover:bg-subtle-surface active:bg-subtle-surface"}`}>
                  <SlidersHorizontal size={19} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <fieldset className="mt-2 flex gap-1 border-b border-divider">
                <legend className="sr-only">Subscription status</legend>
                {statuses.map((option) => (
                  <label key={option} className="relative cursor-pointer">
                    <input type="radio" name="status" checked={status === option} onChange={() => setStatus(option)} className="peer sr-only" />
                    <span className="flex min-h-11 min-w-11 items-center justify-center border-b-2 border-transparent px-2.5 text-xs font-bold text-muted-ink peer-checked:border-focus peer-checked:text-forest peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[-3px] peer-focus-visible:outline-focus hover:text-forest">
                      {option}
                    </span>
                  </label>
                ))}
              </fieldset>

              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5 text-xs font-bold text-muted-ink">
                <p role="status">{results.length} {results.length === 1 ? "subscription" : "subscriptions"}</p>
                {filters.category !== "All" && <p className="text-focus">{filters.category}</p>}
              </div>

              {results.length ? (
                <ul className="divide-y divide-divider border-y border-divider">
                  {results.map(({ record, renewal }) => (
                    <SubscriptionRow key={record.id} subscription={record} renewal={renewal} open={() => openDetail(record.id)} />
                  ))}
                </ul>
              ) : (
                <div className="border-y border-divider py-6">
                  {term ? <Search size={21} strokeWidth={1.5} className="text-focus" aria-hidden="true" /> : <Layers size={21} strokeWidth={1.5} className="text-focus" aria-hidden="true" />}
                  <h2 className="mt-2 font-serif text-[26px] leading-tight">
                    {!records.length ? "No subscriptions yet" : noCancelled ? "No cancelled subscriptions" : "No matching subscriptions"}
                  </h2>
                  <p className="mt-1 text-sm text-muted-ink">
                    {!records.length ? "Add a subscription to track its cost and renewal." : noCancelled ? "Cancelled subscriptions will appear here." : "Try another search or clear your filters."}
                  </p>
                  {!records.length && <Link href={addSubscriptionPath("subscriptions")} className="primary-action mt-3" onNavigate={openAdd}>Add subscription</Link>}
                  {showReset && <button type="button" className="min-h-11 cursor-pointer text-sm font-extrabold text-focus underline underline-offset-4" onClick={resetSearch}>Clear search and filters</button>}
                </div>
              )}
            </section>
          </div>
        </PageShell>
      </MobileAppShell>
      <SubscriptionFilterSheet dialog={filterSheet.dialog} draft={draft} onDraft={setDraft} apply={setFilters} />
    </>
  );
}
