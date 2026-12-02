import { annualCostCents, type Subscription } from "./subscriptions";

export function calculateSavings(records: Subscription[], selectedIds: ReadonlySet<string>) {
  const active = records.filter(({ active }) => active);
  let currentCents = 0;
  let savedCents = 0;
  let selectedCount = 0;
  for (const record of active) {
    const annualCents = annualCostCents(record);
    currentCents += annualCents;
    if (selectedIds.has(record.id)) {
      savedCents += annualCents;
      selectedCount += 1;
    }
  }
  const remainingCents = currentCents - savedCents;
  return {
    active,
    selectedCount,
    currentCents,
    savedCents,
    remainingCents,
    reduction: currentCents > 0 ? savedCents / currentCents : 0,
    remainingShare: currentCents > 0 ? remainingCents / currentCents : 0,
  };
}
