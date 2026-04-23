import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesPreview from "@/components/ServicesPreview";
import InstagramReels from "@/components/InstagramReels";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesPreview />
      <InstagramReels />
      <BeforeAfterSection />
      <TestimonialsSection />
      <CTABanner />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
