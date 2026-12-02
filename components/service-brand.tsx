import { Layers } from "lucide-react";
import Image from "next/image";
import { identifyService } from "../lib/service-catalog";

const brands: Record<string, string> = {
  netflix: "bg-[#191919]",
  spotify: "bg-[#191919]",
  figma: "bg-surface",
  notion: "bg-surface",
  adobe: "bg-[#FAE8E4]",
  icloud: "bg-[#E3EDF7]",
  "disney-plus": "bg-[#101B38]",
};

export function ServiceBrand({ name, serviceId, size = "small" }: { name: string; serviceId?: string | null; size?: "small" | "large" }) {
  const service = identifyService(name, serviceId);
  const brand = service ? brands[service.id] ?? "bg-surface" : "bg-subtle-surface text-focus";
  const large = size === "large";
  const wideMark = service?.id === "amazon-prime" || service?.id === "disney-plus";
  const iconSize = large ? (wideMark ? 48 : 36) : (wideMark ? 32 : 22);
  return (
    <span className={`grid shrink-0 place-items-center ${large ? "size-16 rounded-2xl" : "size-10 rounded-lg"} ${brand}`}>
      {service ? (
        <Image src={service.logo} alt="" width={iconSize} height={iconSize}
          className="object-contain" unoptimized />
      ) : <Layers size={large ? 29 : 20} strokeWidth={1.5} aria-hidden="true" />}
    </span>
  );
}
