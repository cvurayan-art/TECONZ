import { TeconzHero } from "@/components/teconz-hero";
import ServicesExplorer from "@/components/ServicesExplorer";
import ProcessAI from "@/components/ProcessAI";
import WhyTeconz from "@/components/WhyTeconz";
import StudioSection from "@/components/StudioSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <TeconzHero />
      <ServicesExplorer />
      <WhyTeconz />
      <ProcessAI />
      <StudioSection />
      <ContactSection />
    </>
  );
}
