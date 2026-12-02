import { Signal, Wifi } from "lucide-react";
import type { ReactNode } from "react";

export function DeviceStatusBar() {
  return (
    <div className="device-status" aria-hidden="true">
      <span>9:41</span>
      <span className="device-status-icons">
        <Signal size={17} strokeWidth={2.5} />
        <Wifi size={16} strokeWidth={2.5} />
        <span className="device-battery" />
      </span>
    </div>
  );
}

export function DynamicIsland() {
  return <div className="device-island" aria-hidden="true" />;
}

export function HomeIndicator() {
  return <div className="device-home" aria-hidden="true"><span /></div>;
}

export function DeviceMockup({ children }: { children: ReactNode }) {
  return (
    <div className="device-stage">
      <div className="device-frame">
        <div className="device-buttons" aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
        <div className="device-screen">
          <DeviceStatusBar />
          <DynamicIsland />
          {children}
          <HomeIndicator />
        </div>
      </div>
    </div>
  );
}
