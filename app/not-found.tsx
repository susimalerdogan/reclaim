import Link from "next/link";
import { SecondaryShell } from "../components/secondary-shell";

export default function NotFound() {
  return (
    <SecondaryShell title="Reclaim" href="/">
      <section className="pb-8 pt-10">
        <h1 className="font-serif text-[36px] leading-tight">Page unavailable</h1>
        <p className="mt-2 text-sm text-muted-ink">This page may have moved. Return to Overview to continue.</p>
        <Link href="/" className="primary-action mt-5">Back to Overview</Link>
      </section>
    </SecondaryShell>
  );
}
