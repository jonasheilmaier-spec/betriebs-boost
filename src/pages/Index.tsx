import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import ProblemSection from "@/components/site/ProblemSection";
import ServicesBento from "@/components/site/ServicesBento";
import EmployeeSection from "@/components/site/EmployeeSection";
import HowItWorks from "@/components/site/HowItWorks";
import TrustSection from "@/components/site/TrustSection";
import PracticeSection from "@/components/site/PracticeSection";
import CostCalculator from "@/components/site/CostCalculator";
import PricingSection from "@/components/site/PricingSection";
import AboutSection from "@/components/site/AboutSection";
import FaqSection from "@/components/site/FaqSection";
import ContactForm from "@/components/site/ContactForm";
import Footer from "@/components/site/Footer";
import MobileCallBar from "@/components/site/MobileCallBar";

const Index = () => (
  <div className="flex min-h-screen flex-col">
    <Header />
    <main className="flex-1">
      <Hero />
      <Marquee />
      <ProblemSection />
      <CostCalculator />
      <ServicesBento />
      <EmployeeSection />
      <HowItWorks />
      <TrustSection />
      <PracticeSection />
      <PricingSection />
      <AboutSection />
      <FaqSection />
      <ContactForm />
    </main>
    <Footer />
    <MobileCallBar />
  </div>
);

export default Index;
