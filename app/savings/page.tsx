import type { Metadata } from "next";
import { Savings } from "../../components/savings";

export const metadata: Metadata = { title: "Savings · Reclaim" };

export default function Page() {
  return <Savings />;
}
