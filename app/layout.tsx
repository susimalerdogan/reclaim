import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { ToastProvider } from "../components/app-toast";
import { DeviceMockup } from "../components/device-mockup";
import { SavingsSession } from "../components/savings-session";
import { SubscriptionStore } from "../components/subscription-store";
import { localDay } from "../lib/subscriptions";
import "./globals.css";
import "./device.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Reclaim",
  description: "A clearer view of your recurring subscriptions.",
};

export const viewport: Viewport = { viewportFit: "cover" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  await connection();
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${manrope.variable}`}>
      <body className="min-h-dvh bg-canvas font-sans text-ink antialiased">
        <SubscriptionStore initialToday={localDay(new Date())}>
          <SavingsSession>
            <DeviceMockup><ToastProvider>{children}</ToastProvider></DeviceMockup>
          </SavingsSession>
        </SubscriptionStore>
      </body>
    </html>
  );
}
