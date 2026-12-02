"use client";

import { ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { MobileAppShell } from "./mobile-app-shell";
import { useSubscriptions } from "./subscription-store";

export function Welcome() {
  const { initialize } = useSubscriptions();
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  async function start(demo: boolean) {
    if (busy.current) return;
    busy.current = true;
    setFailed(false);
    setPending(true);
    if (!await initialize(demo)) {
      setFailed(true);
      setPending(false);
      busy.current = false;
    }
  }
  return (
    <MobileAppShell>
      <main className="welcome-screen relative isolate mx-auto flex min-h-full max-w-md flex-col justify-between gap-10 overflow-hidden px-6 pb-[max(28px,env(safe-area-inset-bottom))] pt-8 text-on-forest">
        <div aria-hidden="true" className="ledger-art -z-10">
          {Array.from({ length: 10 }, (_, index) => <i key={index} style={{ "--index": index } as React.CSSProperties} />)}
        </div>
        <div className="flex items-center gap-3 text-sage">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <p className="font-serif text-[32px]">Reclaim.</p>
        </div>
        <div>
          <h1 className="max-w-[11ch] font-serif text-[clamp(3.25rem,15cqi,4.5rem)] leading-[.9] tracking-[-.035em]">Make room for what matters.</h1>
          <p className="mt-5 max-w-[30ch] text-sm leading-relaxed text-sage">Understand your subscriptions. Take control of recurring expenses. Spend with intention.</p>
        </div>
        <div className="grid gap-3">
          {failed && <p role="alert" className="text-sm text-on-forest">Couldn’t open your workspace. Try again.</p>}
          <button disabled={pending} type="button" onClick={() => start(false)} className="btn min-h-12 justify-between rounded-[10px] border-transparent bg-[var(--reclaim-lime)] px-4 text-sm font-extrabold text-forest shadow-none hover:bg-sage">Get started <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" /></button>
          <button disabled={pending} type="button" onClick={() => start(true)} className="min-h-12 rounded-[10px] border border-sage/70 px-4 text-sm font-extrabold text-on-forest hover:bg-on-forest/10">Explore demo</button>
        </div>
      </main>
    </MobileAppShell>
  );
}
