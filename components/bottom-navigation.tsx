import { ChartNoAxesColumnIncreasing, Layers, LayoutGrid } from "lucide-react";
import Link from "next/link";

const destinations = [
  { label: "Overview", Icon: LayoutGrid, href: "/" },
  { label: "Subscriptions", Icon: Layers, href: "/subscriptions" },
  { label: "Savings", Icon: ChartNoAxesColumnIncreasing, href: "/savings" },
] as const;

export function BottomNavigation({ active }: { active: (typeof destinations)[number]["label"] }) {
  const itemClass = "flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg text-xs font-bold hover:bg-subtle-surface focus-visible:outline-offset-[-2px]";
  return (
    <nav aria-label="Primary" className="app-bottom-navigation border-t border-divider bg-canvas">
      <div className="mx-auto grid max-w-md grid-cols-3 px-4 py-1">
        {destinations.map(({ label, Icon, href }) => {
          const selected = label === active;
          const content = (
            <>
              <span className={selected ? "grid h-6 w-10 place-items-center rounded-md bg-[var(--reclaim-lime)]" : "grid h-6 place-items-center"}>
                <Icon size={selected ? 17 : 19} strokeWidth={selected ? 1.65 : 1.5} aria-hidden="true" />
              </span>
              {label}
            </>
          );
          const className = `${itemClass} ${selected ? "text-forest" : "text-muted-ink"}`;
          if (selected) {
            return <a key={label} href="#top" aria-current="page" className={className}>{content}</a>;
          }
          return <Link key={label} href={href} className={className}>{content}</Link>;
        })}
      </div>
    </nav>
  );
}
