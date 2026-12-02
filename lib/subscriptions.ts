const originalCategories = ["Entertainment", "Productivity", "Creative", "Storage"] as const;
export const categories = [...originalCategories, "Education", "Wellness"] as const;
export const reminderOptions = [1, 3, 7] as const;
export type ReminderDays = (typeof reminderOptions)[number] | 2;

export type Category = (typeof categories)[number];
export type Subscription = {
  id: string;
  name: string;
  cents: number;
  category: Category;
  cycle: "monthly" | "yearly";
  nextPayment: string;
  active: boolean;
  reminderEnabled?: boolean;
  reminderDays?: ReminderDays;
  serviceId?: string | null;
};

export const storageKey = "reclaim.subscriptions.v1";
export const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function localDay(date: Date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

const dayInMs = 86_400_000;
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const relativeDate = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" });

export function paymentDate(date: number, style: "short" | "full" = "short") {
  return (style === "short" ? shortDate : fullDate).format(date);
}

export function paymentDateTime(date: number) {
  return new Date(date).toISOString().slice(0, 10);
}

export function renewalTiming(date: number, today: number) {
  const days = Math.round((date - today) / dayInMs);
  if (days === 0) return "Due today";
  const label = relativeDate.format(days, "day");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function annualCostCents(subscription: Pick<Subscription, "cents" | "cycle">) {
  return subscription.cents * (subscription.cycle === "monthly" ? 12 : 1);
}

export function demoSubscriptions(today: number): Subscription[] {
  const services = [
    ["netflix", "Netflix", 1549, "Entertainment", 2],
    ["spotify", "Spotify", 1199, "Entertainment", 4],
    ["figma", "Figma", 1500, "Productivity", 6],
    ["notion", "Notion", 1000, "Productivity", 12],
    ["adobe", "Adobe", 2299, "Creative", 17],
    ["icloud", "iCloud", 299, "Storage", 23],
  ] as const;
  return services.map(([id, name, cents, category, offset]) => ({
    id, name, cents, category, cycle: "monthly", active: true,
    nextPayment: new Date(today + offset * dayInMs).toISOString().slice(0, 10),
    ...(id === "netflix" || id === "spotify" ? { reminderEnabled: true, reminderDays: id === "netflix" ? 3 : 7 } as const : {}),
  }));
}

export function readSubscriptions(raw: string): Subscription[] | undefined {
  const data: unknown = JSON.parse(raw);
  if (!Array.isArray(data)) return;
  const ids = new Set<string>();
  for (const row of data) {
    if (!row || typeof row.id !== "string" || ids.has(row.id) ||
        typeof row.name !== "string" || !row.name.trim() ||
        !Number.isSafeInteger(row.cents) || row.cents < 0 ||
        !categories.includes(row.category) || typeof row.active !== "boolean" ||
        (row.reminderEnabled !== undefined && typeof row.reminderEnabled !== "boolean") ||
        (row.reminderDays !== undefined && ![...reminderOptions, 2].includes(row.reminderDays)) ||
        (row.serviceId !== undefined && row.serviceId !== null && typeof row.serviceId !== "string") ||
        !["monthly", "yearly"].includes(row.cycle) ||
        typeof row.nextPayment !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(row.nextPayment)) return;
    const date = new Date(row.nextPayment);
    if (!Number.isFinite(date.valueOf()) || date.toISOString().slice(0, 10) !== row.nextPayment) return;
    ids.add(row.id);
  }
  return data;
}

export function nextRenewal(subscription: Subscription, today: number) {
  const anchor = new Date(subscription.nextPayment);
  if (anchor.valueOf() >= today) return anchor.valueOf();
  const now = new Date(today);
  const interval = subscription.cycle === "monthly" ? 1 : 12;
  const monthsElapsed = (now.getUTCFullYear() - anchor.getUTCFullYear()) * 12 +
    now.getUTCMonth() - anchor.getUTCMonth();
  const shift = Math.floor(monthsElapsed / interval) * interval;
  function dateAt(offset: number) {
    const year = anchor.getUTCFullYear();
    const month = anchor.getUTCMonth() + offset;
    const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    return Date.UTC(year, month, Math.min(lastDay, anchor.getUTCDate()));
  }
  const candidate = dateAt(shift);
  return candidate < today ? dateAt(shift + interval) : candidate;
}

export function summarize(records: Subscription[], today: number) {
  const active = records.filter((record) => record.active);
  const visibleCategories = categories.filter((category) => originalCategories.some((original) => original === category) || active.some((record) => record.category === category));
  const breakdown = visibleCategories.map((category) => ({
    category,
    annualCents: active.filter((record) => record.category === category)
      .reduce((sum, record) => sum + annualCostCents(record), 0),
  }));
  const annualCents = breakdown.reduce((sum, entry) => sum + entry.annualCents, 0);
  const upcoming = active.map((record) => ({ ...record, renewal: nextRenewal(record, today) }))
    .filter((record) => record.renewal < today + 7 * dayInMs)
    .sort((a, b) => a.renewal - b.renewal);
  return { activeCount: active.length, breakdown, annualCents, upcoming };
}
