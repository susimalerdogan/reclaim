import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { MobileAppShell } from "./mobile-app-shell";
import { PageShell } from "./page-shell";

export function SecondaryShell({ title, href, back, children }: {
  title: string;
  href: string;
  back?: () => void;
  children: ReactNode;
}) {
  const arrow = <ArrowLeft size={21} strokeWidth={1.5} aria-hidden="true" />;
  return (
    <MobileAppShell>
      <PageShell header={
        <header className="detail-header sticky top-0 z-[5] border-b border-divider bg-canvas">
          <div className="mx-auto grid min-h-14 max-w-5xl grid-cols-[44px_1fr_44px] items-center gap-2 px-4">
            {back ? <button type="button" aria-label="Go back" className="icon-control" onClick={back}>{arrow}</button>
              : <Link href={href} aria-label="Go back" className="icon-control">{arrow}</Link>}
            <p className="text-center text-sm font-extrabold text-forest">{title}</p>
          </div>
        </header>
      }>
        {children}
      </PageShell>
    </MobileAppShell>
  );
}
