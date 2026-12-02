import type { Metadata } from "next";
import { AddSubscriptionFlow } from "../../../components/add-subscription-flow";

export const metadata: Metadata = { title: "Add subscription · Reclaim" };

export default function Page() {
  return <AddSubscriptionFlow />;
}
