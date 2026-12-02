import { CancellationGuide } from "../../../../components/cancellation-guide";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <CancellationGuide id={(await params).id} />;
}
