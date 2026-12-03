"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Carrot,
  Check,
  CreditCard,
  Flower2,
  Leaf,
  Mail,
  MapPin,
  Milk,
  Package,
  ShieldCheck,
  Sprout,
  Users,
  Utensils,
} from "pulsoicon-react";
import SpotlightCard from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const INDUSTRIES = [
  {
    id: "produce",
    icon: Carrot,
    image: "/images/industries/produce.jpg",
    imageAlt: "Produce Delivery services",
    label: "Produce Delivery",
    shortDesc: "Manage customers, seasonal boxes & farm orders",
    headline: "Seasonal harvest boxes without spreadsheet chaos",
    summary:
      "Our software is designed to help you manage your customers and orders more efficiently and effectively, so you can focus on running your business.",
    highlights: [
      "Customizable & pre-set CSA box templates",
      "Automated seasonal crop availability sync",
      "Barn-ready pick, pack & harvest lists",
    ],
    stat: "Up to 300% first-year subscription growth",
  },
  {
    id: "dairy",
    icon: Milk,
    image: "/images/industries/dairy.jpg",
    imageAlt: "Dairy Business",
    label: "Dairy Business",
    shortDesc: "Standing milkman routes & bottle add-ons",
    headline: "Glass-bottle routes & standing milkman orders",
    summary:
      "EasyDeliveryPro is the perfect software solution for busy dairy farmers who are looking to increase their revenue and manage dairy deliveries with ease.",
    highlights: [
      "Daily, weekly, or bi-weekly standing orders",
      "Zip-code & neighborhood delivery day rules",
      "Account funds & auto-charge billing",
    ],
    stat: "Automated recurring Stripe & PayPal billing",
  },
  {
    id: "flower",
    icon: Flower2,
    image: "/images/industries/flower.jpg",
    imageAlt: "Flower Delivery Services",
    label: "Flower Delivery",
    shortDesc: "Bouquet subscriptions, weddings & local drops",
    headline: "Manage floral deliveries with ease and efficiency",
    summary:
      "EasyDeliveryPro is just what you need to take your business to the next level as you can manage your deliveries with ease and efficiency.",
    highlights: [
      "Recurring bouquet & seasonal stem subscriptions",
      "Reliable scheduling for weddings & local drops",
      "Automated customer reminders & route dispatch",
    ],
    stat: "0% commission on every floral subscription",
  },
  {
    id: "meals",
    icon: Utensils,
    image: "/images/industries/meal.jpg",
    imageAlt: "Meal Delivery Services",
    label: "Meal Delivery",
    shortDesc: "Rotating weekly menus & cutoff automation",
    headline: "Fresh prepared meals on autopilot",
    summary:
      "EasyDeliveryPro helps streamline meal delivery business operations so you can focus on what's important - running your business!",
    highlights: [
      "Menu rotation & order cutoff automation",
      "Kitchen prep & portion summary reports",
      "Abandoned cart & renewal email flows",
    ],
    stat: "User-friendly setup for any team size",
  },
];

const FEATURES = [
  {
    icon: Users,
    title: "Customer Management",
    description:
      "Instantly access and edit customers profile, view history and manage account funds.",
    tag: "CRM",
  },
  {
    icon: Calendar,
    title: "Order Management",
    description:
      "View order history, edit orders, view/edit recurring subscriptions, etc.",
    tag: "Orders",
  },
  {
    icon: MapPin,
    title: "Route Management",
    description:
      "Create/edit multiple delivery routes and pickup points for customer orders.",
    tag: "Logistics",
  },
  {
    icon: Package,
    title: "Product Management",
    description:
      "Manage products with various options, incl. optional items in subscription boxes",
    tag: "Catalog",
  },
  {
    icon: CreditCard,
    title: "Billing Management",
    description:
      "Choose from a variety of major Payment Gateways including PayPal, Stripe, etc.",
    tag: "Payments",
  },
  {
    icon: BarChart3,
    title: "Reporting & Data Management",
    description:
      "Access a multi-purpose reporting system to generate any kind of report.",
    tag: "Analytics",
  },
  {
    icon: Sprout,
    title: "Inventory Management",
    description: "Inventory automatically updates with every order.",
    tag: "Inventory",
  },
  {
    icon: Mail,
    title: "Communication Management",
    description:
      "Setup various automated email notifications to engage your customers and increase sales.",
    tag: "Engagement",
  },
  {
    icon: ShieldCheck,
    title: "Robust Security",
    description:
      "All data is stored on a highly secure server with SSL certificate and daily backups are stored.",
    tag: "Security",
  },
];

export function IndustriesAndFeatures() {
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRIES[0].id);
  const currentIndustry =
    INDUSTRIES.find((item) => item.id === selectedIndustry) ?? INDUSTRIES[0];
  const CurrentIcon = currentIndustry.icon;

  return (
    <>
      {/* Industries Section */}
      <section id="industries" className="border-b border-border/70 bg-secondary/45 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left md:mx-auto md:text-center">
            <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
              <Sprout className="mr-1 size-3.5" />
              Industries We Serve
            </Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Built for{" "}
              <span className="font-serif font-normal italic text-emerald-800">
                local food &amp; delivery
              </span>{" "}
              businesses
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground sm:mt-3 sm:text-lg">
              EasyDeliveryPro software can be used for produce farms, dairies, florists,
              meal delivery, and poultry producers.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Left: 4 Industry Selector Cards with Images */}
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {INDUSTRIES.map((ind) => {
                const active = ind.id === selectedIndustry;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => setSelectedIndustry(ind.id)}
                    aria-pressed={active}
                    className={`group flex w-full cursor-pointer items-center gap-4 rounded-2xl border p-3.5 text-left transition-all ${
                      active
                        ? "border-emerald-700 bg-card shadow-md ring-2 ring-emerald-700/20"
                        : "border-border bg-card/75 hover:border-emerald-700/40 hover:bg-card"
                    }`}
                  >
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-border/60 bg-secondary">
                      <Image
                        src={ind.image}
                        alt={ind.imageAlt}
                        fill
                        sizes="80px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-foreground sm:text-base">
                          {ind.label}
                        </h3>
                        <ArrowRight
                          className={`size-4 shrink-0 transition-transform ${
                            active
                              ? "translate-x-0.5 text-emerald-700"
                              : "text-muted-foreground/50 group-hover:translate-x-0.5"
                          }`}
                        />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {ind.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Feature Breakdown Detail Card (text & checklist only, balanced height) */}
            <div className="hidden md:block lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndustry.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="flex h-full flex-col justify-between gap-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                          <CurrentIcon className="size-3.5" />
                          {currentIndustry.label}
                        </span>
                        <span className="font-mono text-xs font-medium text-muted-foreground">
                          {currentIndustry.stat}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        {currentIndustry.headline}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {currentIndustry.summary}
                      </p>

                      <div className="mt-6 space-y-3 rounded-xl border border-border bg-secondary/45 p-5">
                        {currentIndustry.highlights.map((item) => (
                          <div key={item} className="flex items-start gap-3">
                            <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white">
                              <Check className="size-3" />
                            </div>
                            <span className="text-sm font-medium leading-snug text-foreground">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                      <Link
                        href="/industries"
                        className="text-xs font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-700 sm:text-sm"
                      >
                        View All Industries
                      </Link>
                      <Button
                        render={<a href="#demo" />}
                        size="default"
                        className="rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90"
                      >
                        <span>See {currentIndustry.label} Demo</span>
                        <ArrowRight className="size-4" />
                      </Button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Features Section */}
      <section id="features" className="border-b border-border/70 bg-background py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end md:gap-4">
            <div className="max-w-2xl">
              <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
                <Leaf className="mr-1 size-3.5" />
                Key Features
              </Badge>
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                Key Features
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground sm:text-base">
              Our administration panel gives you all the tools using which you can run
              your business efficiently and scale exponentially.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <SpotlightCard
                  key={feat.title}
                  theme="light"
                  spotlightColor="rgba(21, 128, 61, 0.14)"
                  className="flex h-full flex-col justify-between rounded-xl p-3.5 transition-transform duration-200 hover:-translate-y-0.5 sm:rounded-2xl sm:p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800 ring-1 ring-emerald-900/10">
                        <Icon className="size-4" />
                      </div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {feat.tag}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-sm font-bold text-foreground sm:text-base">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm sm:leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Customer vs Admin quick highlight */}
          <div className="mt-5 grid gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-border bg-secondary/40 p-3.5 sm:gap-3.5 sm:rounded-2xl sm:p-5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground sm:size-10 sm:rounded-xl">
                <Users className="size-4 sm:size-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground sm:text-base">
                  Customer Portal Included
                </h3>
                <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm sm:leading-relaxed">
                  Self-serve signups, box swaps, delivery hold/skip dates, account fund
                  top-ups, and direct Farmer Chat — all mobile-friendly.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-border bg-secondary/40 p-3.5 sm:gap-3.5 sm:rounded-2xl sm:p-5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground sm:size-10 sm:rounded-xl">
                <ShieldCheck className="size-4 sm:size-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground sm:text-base">
                  Managed Web Hosting &amp; Security
                </h3>
                <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm sm:leading-relaxed">
                  Fast, secure hosting, SSL, automated backups, and white-glove onboarding
                  are included with every plan — no IT team required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
