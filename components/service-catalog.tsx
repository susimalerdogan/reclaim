"use client";

import { ChevronRight, Plus, Search, X } from "lucide-react";
import { useRef } from "react";
import { serviceCatalog, type CatalogService } from "../lib/service-catalog";
import { categories, type Category } from "../lib/subscriptions";
import { ServiceBrand } from "./service-brand";

export function ServiceCatalog({ query, category, setQuery, setCategory, select, custom }: {
  query: string;
  category: Category | "All";
  setQuery: (query: string) => void;
  setCategory: (category: Category | "All") => void;
  select: (service: CatalogService) => void;
  custom: () => void;
}) {
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const matches = serviceCatalog.filter((service) =>
    (category === "All" || service.category === category) &&
    (service.name.toLowerCase().includes(term) || service.category.toLowerCase().includes(term))
  );
  return (
    <div className="pb-[max(24px,env(safe-area-inset-bottom))] pt-6">
      <hgroup>
        <p className="text-xs font-extrabold uppercase tracking-[.14em] text-focus">Build your overview</p>
        <h1 className="mt-1 font-serif text-[36px] leading-none tracking-[-.025em]">Choose a service.</h1>
        <p className="mt-2 text-sm text-muted-ink">Find the subscription you want to track.</p>
      </hgroup>
      <div role="search" className="mt-5 flex min-w-0 items-center gap-2 rounded-[10px] border border-control-border bg-surface pl-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
        <Search size={17} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted-ink" />
        <input ref={search} type="search" aria-label="Search services" placeholder="Search services" value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-h-11 min-w-0 flex-1 bg-transparent pr-2 text-base placeholder:text-muted-ink focus-visible:outline-none [&::-webkit-search-cancel-button]:appearance-none" />
        {query && (
          <button type="button" aria-label="Clear search" className="icon-control shrink-0"
            onClick={() => { setQuery(""); search.current?.focus(); }}>
            <X size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}
      </div>
      <fieldset className="mt-2 flex min-w-0 gap-1 overflow-x-auto py-1 [scrollbar-width:none]">
        <legend className="sr-only">Service category</legend>
        {(["All", ...categories] as const).map((option) => (
          <label key={option} className="relative shrink-0 cursor-pointer">
            <input className="peer sr-only" type="radio" name="service-category" checked={category === option}
              onChange={() => setCategory(option)} />
            <span className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-transparent px-2.5 text-xs font-bold text-muted-ink peer-checked:border-divider peer-checked:bg-subtle-surface peer-checked:text-forest peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[-2px] peer-focus-visible:outline-focus">
              {option}
            </span>
          </label>
        ))}
      </fieldset>
      <button type="button" onClick={custom}
        className="mt-3 flex w-full cursor-pointer items-center gap-3 rounded-[10px] border border-divider bg-surface px-3 py-2.5 text-left hover:bg-subtle-surface">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-subtle-surface text-focus">
          <Plus size={19} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-muted-ink">Can’t find your service?</span>
          <span className="block text-sm font-extrabold text-forest">Add a custom subscription.</span>
        </span>
        <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-focus" />
      </button>
      <section aria-label="Service catalog" className="mt-5">
        <p role="status" className="pb-2 text-xs font-bold text-muted-ink">{matches.length} {matches.length === 1 ? "service" : "services"}</p>
        {matches.length ? (
          <ul className="divide-y divide-divider border-y border-divider">
            {matches.map((service) => (
              <li key={service.id}>
                <button type="button" onClick={() => select(service)} className="flex min-h-[60px] w-full cursor-pointer items-center gap-3 py-2 text-left hover:bg-subtle-surface/40 focus-visible:outline-offset-[-2px]">
                  <ServiceBrand name={service.name} serviceId={service.id} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-extrabold">{service.name}</span>
                    <span className="block text-xs text-muted-ink">{service.category}</span>
                  </span>
                  <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted-ink" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="border-y border-divider py-5">
            <h2 className="font-serif text-[26px]">No matching services</h2>
            <p className="mt-1 text-sm text-muted-ink">Try another search or add a custom subscription.</p>
          </div>
        )}
      </section>
    </div>
  );
}
