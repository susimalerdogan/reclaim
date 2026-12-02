import type { Metadata } from "next";
import { SubscriptionDetail } from "../../../components/subscription-detail";

export const metadata: Metadata = { title: "Subscription details · Reclaim" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SubscriptionDetail id={id} />;
}
