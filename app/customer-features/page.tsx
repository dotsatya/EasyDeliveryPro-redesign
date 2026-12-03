import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import {
  FeatureShowcasePage,
  type FeatureSectionItem,
} from "@/components/features/FeatureShowcasePage";

export const metadata: Metadata = {
  title: "Customer Features — EasyDeliveryPro",
  description:
    "User friendly, convenient ordering process to grow your business. Mobile responsive storefront, subscription plans, and customizable farm subscription boxes.",
};

const CUSTOMER_SECTIONS: FeatureSectionItem[] = [
  {
    id: "convenient-ordering",
    title: "Convenient Ordering Process",
    image: "/images/features/customer-1.jpg",
    imageAlt: "Convenient Ordering Process",
    bullets: [
      "Easy self service ordering process",
      "Give customers a hassle-free ordering experience they expect from any online business - the ability to buy anytime, anywhere",
      "Get automatic order updates",
      "All-in-One solution for customer ordering process",
    ],
  },
  {
    id: "responsive-design",
    title: "Professional Responsive Design",
    image: "/images/features/customer-2.jpg",
    imageAlt: "Professional Responsive Design",
    bullets: [
      "Design according to customers' needs",
      "Mobile friendly and responsive design that automatically adjusts to various devices and screen sizes",
      "Communicative detailed design",
      "Search engine optimized design",
    ],
  },
  {
    id: "subscription-plans",
    title: "Subscription Plans",
    image: "/images/features/customer-3.jpg",
    imageAlt: "Subscription Plans",
    bullets: [
      "Easily set subscription plans and schedule based on product availability and season",
      "Easily generate pick and pack lists for your subscription orders",
      "Customers have the option to choose between automatic or manual recurring order payments based on your business policies",
    ],
  },
  {
    id: "customizable-box",
    title: "Customizable Farm Subscription Box",
    image: "/images/features/customer-4.jpg",
    imageAlt: "Customizable Farm Subscription Box",
    bullets: [
      "Customers have the option to customize the box or they can order the regular box of items",
      "Customers can also select different types of products",
      "Multiple types of boxes are available with different types of items",
    ],
  },
];

export default function CustomerFeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <FeatureShowcasePage
          badge="Customer Experience"
          title="Customer Features"
          subtitle="User friendly, convenient ordering process to grow your business."
          activeRoute="customer"
          sections={CUSTOMER_SECTIONS}
        />
      </main>
      <Footer />
    </div>
  );
}
