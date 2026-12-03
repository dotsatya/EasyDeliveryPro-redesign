import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { WebStoriesContent } from "@/components/webstories/WebStoriesContent";

export const metadata: Metadata = {
  title: "Latest Web Stories — EasyDeliveryPro",
  description:
    "Stay updated with us about the latest farm news, organic agriculture insights, and farm subscription growth strategies.",
};

export default function WebStoriesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <WebStoriesContent />
      </main>
      <Footer />
    </div>
  );
}
