import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import {
  FeatureShowcasePage,
  type FeatureSectionItem,
} from "@/components/features/FeatureShowcasePage";

export const metadata: Metadata = {
  title: "Admin Features — EasyDeliveryPro",
  description:
    "Administration & customer management day-to-day tools for farms, CSAs, dairies, and subscription box businesses.",
};

const ADMIN_SECTIONS: FeatureSectionItem[] = [
  {
    id: "customer-management",
    title: "Customer Management",
    image: "/images/features/admin-ui-1.jpg",
    imageAlt: "Customer Management",
    bullets: [
      "Instantly access and edit customers profile, view history and manage account funds",
      "Edit individual customers' orders, view balance",
      "Track and control customer details, communications, billing management",
    ],
  },
  {
    id: "order-management",
    title: "Order Management",
    image: "/images/features/admin-ui-2.jpg",
    imageAlt: "Order Management",
    bullets: [
      "Search orders easily with different filtering options from a huge stack of orders",
      "View customer order history",
      "Add/edit/view orders, recurring orders, subscriptions, etc.",
      "Different types of bulk action available on orders",
      "Generate invoices, packing slips and shipping label, pick list",
      "Change order status, send invoice or order notification",
    ],
  },
  {
    id: "billing-management",
    title: "Billing Management",
    image: "/images/features/admin-ui-3.jpg",
    imageAlt: "Billing Management",
    bullets: [
      "Choose from a variety of major payment gateways including PayPal, Stripe, etc.",
      "Flexible billing options like daily, weekly, monthly, etc. are available for your customers",
      "Graphical representation of full billing report with different filtering options",
    ],
  },
  {
    id: "route-management",
    title: "Route Management",
    image: "/images/features/admin-ui-4.jpg",
    imageAlt: "Route Management",
    bullets: [
      "Multiple delivery route option available like home delivery, pickup points, etc",
      "Create/edit multiple delivery routes and pickup points",
      "You can associate delivery day (Monday, Tuesday, etc.) with one or multiple routes",
    ],
  },
  {
    id: "automated-communication",
    title: "Automated Communication",
    image: "/images/features/admin-ui-5.jpg",
    imageAlt: "Automated Communication",
    bullets: [
      "Setup various automated email notifications to engage your customers and increase sales",
      "Welcome, thank you emails after registration, order and delivery",
      "Order and delivery reminder emails",
      "Newsletter, discount and seasonal offer emails",
      "Automatically send abandoned cart emails",
    ],
  },
  {
    id: "product-management",
    title: "Product Management",
    image: "/images/features/admin-ui-6.jpg",
    imageAlt: "Product Management",
    bullets: [
      "Create multiple categories and products",
      "Full control of product information",
      "Different fee options for different routes or areas",
      "Control featured products and sale items",
      "Inventory automatically updates with every order",
      "Produce inventory reports and mass update inventories",
      "You can change farm box items as per availability",
      "Multiple tax slab options for products",
    ],
  },
];

export default function AdminFeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <FeatureShowcasePage
          badge="Administration Panel"
          title="Admin Features"
          subtitle="Administration & customer management day-to-day tools"
          activeRoute="admin"
          sections={ADMIN_SECTIONS}
        />
      </main>
      <Footer />
    </div>
  );
}
