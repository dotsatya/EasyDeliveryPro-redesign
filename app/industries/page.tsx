import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { IndustriesPageContent } from "@/components/industries/IndustriesPageContent";

export const metadata: Metadata = {
  title: "Industries We Serve — EasyDeliveryPro",
  description:
    "EasyDeliveryPro software serves Produce, Dairy, Flower, Meal, and Poultry delivery businesses. Request your risk-free trial with no credit card required.",
};

export default function IndustriesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <IndustriesPageContent />
      </main>
      <Footer />
    </div>
  );
}
