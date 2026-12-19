import { TeconzHero } from "@/components/home/Hero/Hero";
import ServicesExplorer from "@/components/home/ServicesExplorer/ServicesExplorer";
import TeconzProcess from "@/components/TeconzProcess";
import WhyTeconz from "@/components/home/WhyTeconz/WhyTeconz";
import StudioSection from "@/components/home/StudioSection/StudioSection";
import ContactSection from "@/components/home/ContactSection/ContactSection";

export default function Home() {
  return (
    <>
      <TeconzHero />
      <ServicesExplorer />
      <WhyTeconz />
      <section id="process" className="w-full bg-[#f6f9ff]">
        <TeconzProcess />
      </section>
      <StudioSection />
      <ContactSection />
    </>
  );
}