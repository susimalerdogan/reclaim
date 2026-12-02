export type DetailSource = "overview" | "subscriptions" | "notifications";

let origin: { id: string; source: DetailSource } | undefined;

export function detailPath(id: string) {
  return `/subscriptions/${encodeURIComponent(id)}`;
}

export function rememberDetailOrigin(id: string, source: DetailSource) {
  origin = { id, source };
}

export function detailOrigin(id: string) {
  return origin?.id === id ? origin.source : undefined;
}


let pendingEdit: string | undefined;
export function startEdit(id: string) { pendingEdit = id; }
export function consumeEdit(id: string) {
  if (pendingEdit !== id) return false;
  pendingEdit = undefined;
  return true;
}

let pendingGuide: string | undefined;
export function startGuide(id: string) { pendingGuide = id; }
export function consumeGuide(id: string) {
  if (pendingGuide !== id) return false;
  pendingGuide = undefined;
  return true;
}
