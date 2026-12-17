import type { Metadata } from "next";
import { TeconzServices } from "@/components/services/TeconzServices/TeconzServices";

export const metadata: Metadata = {
  title: "Services — TECONZ",
  description:
    "Web & Commerce, Marketing & Creative, and Software & AI systems engineered by TECONZ.",
};

export default function ServicesPage() {
  return <TeconzServices />;
}
