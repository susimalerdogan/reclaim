import { identifyService, type CatalogService } from "./service-catalog";
import { categories, type Category, type Subscription } from "./subscriptions";

export type SubscriptionDraft = {
  name: string;
  price: string;
  cycle: Subscription["cycle"] | "";
  date: string;
  category: Category | "";
  reminderEnabled: boolean;
  reminderDays: 1 | 2 | 3 | 7;
};

export type FormErrors = Partial<Record<keyof SubscriptionDraft, string>>;

export function blankDraft(service?: CatalogService, defaultDays: 1 | 3 | 7 = 3): SubscriptionDraft {
  return {
    name: service?.name ?? "", category: service?.category ?? "", price: "",
    cycle: "", date: "", reminderEnabled: false, reminderDays: defaultDays,
  };
}

export function parsePrice(price: string) {
  const value = price.trim();
  if (!/^(?:\d+(?:[.,]\d{0,2})?|[.,]\d{1,2})$/.test(value)) return null;
  const [dollars, fraction = ""] = value.split(/[.,]/);
  const cents = Number(dollars) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents * 12) ? cents : null;
}

export function validateSubscription(draft: SubscriptionDraft, minimumDate: string) {
  const errors: FormErrors = {};
  if (!draft.name.trim()) errors.name = "Enter a subscription name.";
  const cents = parsePrice(draft.price);
  if (!draft.price.trim()) errors.price = "Enter a price, including 0 for a free subscription.";
  else if (cents === null) errors.price = "Enter a valid price with up to two decimal places.";
  if (draft.cycle !== "monthly" && draft.cycle !== "yearly") errors.cycle = "Choose a billing cycle.";
  if (!draft.date) errors.date = "Choose the next billing date.";
  else {
    const date = new Date(draft.date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.date) || !Number.isFinite(date.valueOf()) || date.toISOString().slice(0, 10) !== draft.date) {
      errors.date = "Enter a valid billing date.";
    } else if (draft.date < minimumDate) {
      errors.date = "Choose today or a future date.";
    }
  }
  if (!draft.category || !categories.includes(draft.category)) errors.category = "Choose a category.";
  return { cents, errors };
}

export function hasActiveDuplicate(
  records: readonly Subscription[],
  candidate: Pick<Subscription, "name" | "serviceId">,
) {
  const name = candidate.name.trim().toLowerCase();
  if (!name) return false;
  const service = identifyService(candidate.name, candidate.serviceId);
  return records.some((record) => record.active && (
    record.name.trim().toLowerCase() === name ||
    (service !== undefined && identifyService(record.name, record.serviceId)?.id === service.id)
  ));
}
