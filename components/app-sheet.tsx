"use client";

import { X } from "lucide-react";
import { useRef, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { HomeIndicator } from "./device-mockup";

export function useAppSheet() {
  const dialog = useRef<HTMLDialogElement>(null);
  return { dialog, show: () => { if (dialog.current && !dialog.current.open) dialog.current.showModal(); } };
}

export function AppSheet({ dialog, id, title, children }: {
  dialog: RefObject<HTMLDialogElement | null>;
  id: string;
  title: string;
  children: ReactNode;
}) {
  function keepFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a[href], button, input, select, textarea, [tabindex]"))
      .filter((element) => element.tabIndex >= 0 && !element.matches(":disabled") && element.getClientRects().length > 0);
    const first = items[0];
    const last = items.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <dialog ref={dialog} aria-labelledby={id} onKeyDown={keepFocus} className="app-sheet rounded-t-3xl bg-surface text-ink backdrop:bg-forest/45">
      <div className="app-sheet-content">
        <div className="flex items-center justify-between gap-3">
          <h2 id={id} className="font-serif text-[28px]">{title}</h2>
          <form method="dialog">
            <button className="icon-control" aria-label="Close"><X size={22} strokeWidth={1.5} aria-hidden="true" /></button>
          </form>
        </div>
        {children}
      </div>
      <HomeIndicator />
    </dialog>
  );
}
