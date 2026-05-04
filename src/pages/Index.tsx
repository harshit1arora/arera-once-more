import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogoTickerSection from "@/components/LogoTickerSection";
import QuickStartSection from "@/components/QuickStartSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import DashboardSection from "@/components/DashboardSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <LogoTickerSection />
    <QuickStartSection />
    <DashboardSection />
    <HowItWorksSection />
    <PricingSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
