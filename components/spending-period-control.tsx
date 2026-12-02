export type Period = "monthly" | "yearly";

export function SpendingPeriodControl({ period, onPeriod, label = "Spending period" }: {
  period: Period;
  onPeriod: (period: Period) => void;
  label?: string;
}) {
  return (
    <fieldset className="flex gap-0.5 rounded-[10px] bg-on-forest/10 p-0.5">
      <legend className="sr-only">{label}</legend>
      {(["monthly", "yearly"] as const).map((option) => (
        <label key={option} className="relative cursor-pointer">
          <input type="radio" name="period" value={option} checked={period === option}
            onChange={() => onPeriod(option)} className="peer sr-only" />
          <span className="flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 text-[11px] font-bold capitalize peer-checked:bg-[var(--reclaim-lime)] peer-checked:text-forest peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sage">
            {option}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
