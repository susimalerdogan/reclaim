"use client";

import { usePathname } from "next/navigation";
import { Check } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const ToastContext = createContext<(message: string) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [message, setMessage] = useState("");
  const route = useRef({ path: pathname, travelled: false });
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (route.current.path === pathname) return;
    if (route.current.travelled) setMessage("");
    route.current = { path: pathname, travelled: true };
  }, [pathname]);

  useEffect(() => {
    if (!message) return;
    const dismiss = () => setMessage("");
    window.addEventListener("pointerdown", dismiss);
    window.addEventListener("keydown", dismiss);
    return () => {
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismiss);
    };
  }, [message]);

  function notify(text: string) {
    route.current = { path: pathname, travelled: false };
    clearTimeout(timer.current);
    setMessage(text);
    timer.current = setTimeout(() => setMessage(""), 3000);
  }

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div role="status" aria-atomic="true" className="app-toast pointer-events-none z-20 grid justify-items-center px-4">
        {message && (
          <div className="toast-enter flex items-center gap-1.5 rounded-[10px] bg-forest px-2.5 py-2 text-center text-xs font-bold leading-tight text-on-forest shadow-md">
            <Check aria-hidden="true" className="shrink-0" size={15} strokeWidth={1.5} />
            {message}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
