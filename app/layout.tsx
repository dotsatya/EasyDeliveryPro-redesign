import type { Metadata } from "next";
import { SupportChatWidget } from "@/components/chat/SupportChatWidget";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "EasyDeliveryPro — All-in-One Farm & Subscription Box Software",
  description:
    "Automate and scale your farm, dairy, or local food subscription box business. 0% gross sales commission, smart delivery routes, web hosting included, and a risk-free trial.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background pb-20 text-foreground selection:bg-emerald-200 selection:text-emerald-950 md:pb-0">
        {children}
        <SupportChatWidget />
        <MobileBottomNav />
      </body>
    </html>
  );
}
