import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { PricingSection } from "@/components/landing/ComparisonAndPricing";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Pricing — EasyDeliveryPro",
  description:
    "Transparent monthly and annual pricing for farms, CSAs, dairies, and local food delivery businesses. Web hosting included, 0% gross sales commission, and no credit card required.",
};

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
}
