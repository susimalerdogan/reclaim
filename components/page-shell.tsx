import type { ReactNode } from "react";

export function PageShell({ header, children }: { header: ReactNode; children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:m-3 focus:bg-surface focus:p-3"
      >
        Skip to content
      </a>
      {header}
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-5xl px-6">
        {children}
      </main>
    </>
  );
}
