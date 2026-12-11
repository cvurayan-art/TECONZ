import type { Metadata } from "next";
import { TeconzContact } from "@/components/teconz-contact";

export const metadata: Metadata = {
  title: "Contact — TECONZ",
  description:
    "Send a note to TECONZ for websites, creative growth campaigns, and custom AI solutions.",
};

export default function ContactPage() {
  return <TeconzContact />;
}
