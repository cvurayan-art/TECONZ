import type { Metadata } from "next";
import { TeconzWork } from "@/components/work/Portfolio/TeconzWork";

export const metadata: Metadata = {
  title: "Work — TECONZ",
  description:
    "Explore interactive TECONZ project folders across Web & Commerce, Marketing & Creative, and Software & AI.",
};

export default function WorkPage() {
  return <TeconzWork />;
}
