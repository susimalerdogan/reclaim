export type AddOrigin = "overview" | "subscriptions";

let pendingOrigin: AddOrigin | undefined;

export function addSubscriptionPath(from: AddOrigin) {
  return `/subscriptions/add?from=${from}`;
}

export function beginAddSubscription(from: AddOrigin) {
  pendingOrigin = from;
}

export function consumeAddOrigin(from: AddOrigin) {
  if (pendingOrigin !== from) return false;
  pendingOrigin = undefined;
  return true;
}
