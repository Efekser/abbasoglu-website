import Hero from "@/components/home/Hero";
import ServicesSection from "@/components/home/ServicesSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import FeaturedProjectsSection from "@/components/home/FeaturedProjectsSection";
import CtaSection from "@/components/home/CtaSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <WhyUsSection />
      <FeaturedProjectsSection />
      <CtaSection />
    </main>
  );
}