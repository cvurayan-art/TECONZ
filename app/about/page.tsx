import type { Metadata } from "next";
import { TeconzAbout } from "@/components/teconz-about";

export const metadata: Metadata = {
  title: "About — TECONZ",
  description:
    "Inside TECONZ: turning blueprint architecture into high-speed web, brand, and AI systems.",
};

export default function AboutPage() {
  return <TeconzAbout />;
}
