import { ArrowLeft, X } from "lucide-react";

export function FlowHeader({ step, back, close, busy }: {
  step: 1 | 2;
  back: () => void;
  close: () => void;
  busy: boolean;
}) {
  return (
    <header className="flow-header sticky top-0 z-[5] border-b border-divider bg-canvas">
      <div className="mx-auto grid max-w-5xl grid-cols-[44px_1fr_44px] items-center gap-3 px-4 pb-2 pt-1">
        <button type="button" aria-label="Go back" onClick={back} disabled={busy} className="icon-control">
          <ArrowLeft size={21} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <div className="mx-auto w-full max-w-28 text-center">
          <p className="text-xs font-extrabold text-forest">Step {step} of 2</p>
          <div className="mt-1.5 grid grid-cols-2 gap-1" aria-hidden="true">
            <span className="h-[3px] rounded-sm bg-focus" />
            <span className={`h-[3px] rounded-sm ${step === 2 ? "bg-focus" : "bg-divider"}`} />
          </div>
        </div>
        <button type="button" aria-label="Close add subscription" onClick={close} disabled={busy} className="icon-control">
          <X size={21} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
