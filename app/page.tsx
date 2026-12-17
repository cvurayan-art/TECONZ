import { TeconzHero } from "@/components/home/Hero/Hero";
import ServicesExplorer from "@/components/home/ServicesExplorer/ServicesExplorer";
import ProcessAI from "@/components/home/ProcessAI/ProcessAI";
import WhyTeconz from "@/components/home/WhyTeconz/WhyTeconz";
import StudioSection from "@/components/home/StudioSection/StudioSection";
import ContactSection from "@/components/home/ContactSection/ContactSection";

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
