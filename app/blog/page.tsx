import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BlogContent } from "@/components/blog/BlogContent";

export const metadata: Metadata = {
  title: "Blog — EasyDeliveryPro",
  description:
    "Our latest blog posts on organic farming, farm produce marketing, post-harvest handling, and subscription box growth.",
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <BlogContent />
      </main>
      <Footer />
    </div>
  );
}
