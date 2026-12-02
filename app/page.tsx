import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { IndustriesAndFeatures } from "@/components/landing/IndustriesAndFeatures";
import { ComparisonAndPricing } from "@/components/landing/ComparisonAndPricing";
import { TestimonialsAndFaq } from "@/components/landing/TestimonialsAndFaq";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <IndustriesAndFeatures />
        <ComparisonAndPricing />
        <TestimonialsAndFaq />
      </main>
      <Footer />
    </div>
  );
}
