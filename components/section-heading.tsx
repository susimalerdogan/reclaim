import type { ReactNode } from "react";

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="font-serif text-[1.75rem] leading-tight">
      {children}
    </h2>
  );
}
