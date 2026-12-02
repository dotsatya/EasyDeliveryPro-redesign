import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EasyDeliveryPro — All-in-One Farm & Subscription Box Software",
  description:
    "Automate and scale your farm, dairy, or local food subscription box business. 0% gross sales commission, smart delivery routes, automated pick-and-pack lists, and 14-day free trial.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-emerald-200 selection:text-emerald-950">
        {children}
      </body>
    </html>
  );
}
