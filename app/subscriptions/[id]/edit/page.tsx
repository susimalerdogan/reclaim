import { EditSubscription } from "../../../../components/edit-subscription";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <EditSubscription id={(await params).id} />;
}
