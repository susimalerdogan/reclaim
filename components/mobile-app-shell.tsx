"use client";

import { usePathname } from "next/navigation";
import type { ReactNode, Ref } from "react";

export function MobileAppShell({ children, navigation, scrollRef }: {
  children: ReactNode;
  navigation?: ReactNode;
  scrollRef?: Ref<HTMLDivElement>;
}) {
  const pathname = usePathname();
  return (
    <div className="mobile-app-shell">
      <div ref={scrollRef} className="mobile-app-scroll">
        <div id="top" key={pathname} className="screen-enter">{children}</div>
      </div>
      {navigation}
    </div>
  );
}
