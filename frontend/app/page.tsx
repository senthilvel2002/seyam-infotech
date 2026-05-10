import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FeaturesSection from "@/components/FeaturesSection";
import IndustriesSection from "@/components/IndustriesSection";
import ModulesSection from "@/components/ModulesSection";
import AISection from "@/components/AISection";
import PricingSection from "@/components/PricingSection";
import FounderSection from "@/components/FounderSection";
import DemoForm from "@/components/DemoForm";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <IndustriesSection />
      <ModulesSection />
      <AISection />
      <PricingSection />
      <FounderSection />
      <DemoForm />
      <FAQSection />
      <Footer />
    </main>
  );
}
