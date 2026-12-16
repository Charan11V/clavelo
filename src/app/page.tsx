import { AudienceSection } from "@/components/AudienceSection";
import { BookingSection } from "@/components/BookingSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { CtaSection } from "@/components/CtaSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PositioningSection } from "@/components/PositioningSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ServicesSection } from "@/components/ServicesSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { WhyClaveloSection } from "@/components/WhyClaveloSection";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="absolute left-4 top-4 z-[60] -translate-y-24 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink shadow focus:translate-y-0 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-cobalt"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <PositioningSection />
        <ComparisonSection />
        <ProcessSection />
        <ServicesSection />
        <AudienceSection />
        <WhyClaveloSection />
        <UseCasesSection />
        <CtaSection />
        <BookingSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
