"use client";

import { useRef, useState, type ReactNode, type RefObject } from "react";
import { AppSheet } from "./app-sheet";

export function ConfirmationSheet({ dialog, id, title, description, confirmLabel, keepLabel = "Keep editing", confirm, children }: {
  dialog: RefObject<HTMLDialogElement | null>;
  id: string;
  title: string;
  description: string;
  confirmLabel: string;
  keepLabel?: string;
  confirm: () => Promise<boolean> | boolean;
  children?: ReactNode;
}) {
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <AppSheet dialog={dialog} id={id} title={title}>
      <p className="mt-2 text-sm text-muted-ink">{description}</p>
      {children}
      {failed && <p role="alert" className="mt-3 text-sm text-error">Couldn’t save the change. Try again.</p>}
      <div className="mt-5 grid gap-2">
        <button disabled={pending} type="button" className="min-h-11 rounded-[10px] bg-error px-3 text-sm font-extrabold text-white hover:brightness-90"
          onClick={async () => {
            if (busy.current) return;
            busy.current = true;
            setPending(true);
            try {
              const ok = await confirm();
              setFailed(!ok);
              if (ok) dialog.current?.close();
            } catch {
              setFailed(true);
            } finally {
              busy.current = false;
              setPending(false);
            }
          }}>{pending ? "Saving…" : confirmLabel}</button>
        <button disabled={pending} type="button" className="min-h-11 rounded-[10px] border border-control-border px-3 text-sm font-extrabold text-focus hover:bg-subtle-surface"
          onClick={() => { setFailed(false); dialog.current?.close(); }}>{keepLabel}</button>
      </div>
    </AppSheet>
  );
}
