"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Beef,
  Check,
  CreditCard,
  Leaf,
  Mail,
  MapPin,
  Milk,
  Package,
  ShieldCheck,
  Sprout,
  Truck,
  Users,
} from "pulsoicon-react";
import SpotlightCard from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const INDUSTRIES = [
  {
    id: "csa",
    icon: Sprout,
    label: "CSA & Organic Farms",
    shortDesc: "Seasonal harvest boxes & member swaps",
    headline: "Seasonal harvest boxes without spreadsheet chaos",
    summary:
      "Let members customize weekly or bi-weekly boxes based on live field availability, swap items before cutoff, and skip weeks when traveling.",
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
    label: "Dairy & Creameries",
    shortDesc: "Standing milkman routes & bottle add-ons",
    headline: "Glass-bottle routes & standing milkman orders",
    summary:
      "Run recurring doorstep dairy deliveries with neighborhood route days, standing order schedules, and effortless add-ons like butter, eggs, and cheese.",
    highlights: [
      "Daily, weekly, or bi-weekly standing orders",
      "Zip-code & neighborhood delivery day rules",
      "Account funds & auto-charge billing",
    ],
    stat: "Automated recurring Stripe & PayPal billing",
  },
  {
    id: "meals",
    icon: Package,
    label: "Meal Delivery",
    shortDesc: "Rotating weekly menus & cutoff automation",
    headline: "Fresh prepared meals on autopilot",
    summary:
      "Manage rotating weekly menus, order cutoffs, dietary tags, and thermal bag drop-offs with automated customer reminders and cart recovery.",
    highlights: [
      "Menu rotation & order cutoff automation",
      "Kitchen prep & portion summary reports",
      "Abandoned cart & renewal email flows",
    ],
    stat: "0% commission on every recurring meal plan",
  },
  {
    id: "butcher",
    icon: Beef,
    label: "Butcher & Seafood",
    shortDesc: "Meat shares, cuts & cold-chain drops",
    headline: "Variable-weight cuts & cold-chain logistics",
    summary:
      "Handle grass-fed meat shares, wild-caught seafood boxes, and recurring protein subscriptions with clear invoicing and multiple tax slabs.",
    highlights: [
      "Subscription meat & seafood share boxes",
      "Automated customer invoicing & labels",
      "Mass inventory updates in seconds",
    ],
    stat: "Multi-slab tax rules & batch label printing",
  },
];

const FEATURES = [
  {
    icon: Package,
    title: "Customizable & Pre-Set Boxes",
    description:
      "Offer fixed harvest boxes or let subscribers swap items within limits. Seasonal availability updates automatically across your storefront.",
    tag: "Box Builder",
  },
  {
    icon: MapPin,
    title: "Smart Route & Pickup Mapping",
    description:
      "Assign delivery days to specific zip codes, configure multiple home-drop routes, and manage community pickup hubs effortlessly.",
    tag: "Logistics",
  },
  {
    icon: Truck,
    title: "Real-Time Inventory & Pick/Pack",
    description:
      "Inventory updates automatically with every order. Generate accurate pick-and-pack lists, invoices, and shipping labels in one click.",
    tag: "Fulfillment",
  },
  {
    icon: CreditCard,
    title: "Flexible Recurring Billing",
    description:
      "Connect Stripe or PayPal for daily, weekly, or monthly billing cycles, prepaid account funds, and zero percentage fees on your gross sales.",
    tag: "Payments",
  },
  {
    icon: Mail,
    title: "Automated Customer Engagement",
    description:
      "Send welcome sequences, delivery reminders, abandoned cart nudges, newsletters, and direct updates with built-in Farmer Chat.",
    tag: "Retention",
  },
  {
    icon: BarChart3,
    title: "Reporting, Taxes & Referrals",
    description:
      "Track order history, member retention, multi-slab tax rules, referral rewards, and coupon performance from one clean admin console.",
    tag: "Analytics",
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
      <section id="industries" className="border-b border-border/70 bg-secondary/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
              <Sprout className="mr-1 size-3.5" />
              Industries We Serve
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Built for{" "}
              <span className="font-serif font-normal italic text-emerald-800">
                local food producers
              </span>{" "}
              who deliver direct
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              Whether you pack 40 CSA boxes on Friday morning or run 12 refrigerated
              routes a week, EasyDeliveryPro adapts to your harvest workflow.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Left: 4 Clearly Visible Industry Selector Cards */}
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {INDUSTRIES.map((ind) => {
                const Icon = ind.icon;
                const active = ind.id === selectedIndustry;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => setSelectedIndustry(ind.id)}
                    aria-pressed={active}
                    className={`group flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-emerald-700 bg-card shadow-md ring-2 ring-emerald-700/20"
                        : "border-border bg-card/75 hover:border-emerald-700/40 hover:bg-card"
                    }`}
                  >
                    <div
                      className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : "bg-emerald-50 text-emerald-800 group-hover:bg-emerald-100"
                      }`}
                    >
                      <Icon className="size-5" />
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

            {/* Right: Feature Breakdown Detail Card */}
            <div className="lg:col-span-7">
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
                      <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                        Includes managed hosting, route setup &amp; 14-day free trial
                      </p>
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
      <section id="features" className="border-b border-border/70 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
                <Leaf className="mr-1 size-3.5" />
                Everything Included
              </Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Storefront, subscriptions, and route dispatch in one place
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground sm:text-base">
              Stop stitching together five disconnected plugins. Both your customer
              portal and admin barn console run on one unified platform.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <SpotlightCard
                  key={feat.title}
                  theme="light"
                  spotlightColor="rgba(21, 128, 61, 0.14)"
                  className="flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 ring-1 ring-emerald-900/10">
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {feat.tag}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-foreground">{feat.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feat.description}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Customer vs Admin quick highlight */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="flex items-start gap-4 rounded-2xl border border-border bg-secondary/40 p-6">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Users className="size-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Customer Portal Included
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Self-serve signups, box swaps, delivery hold/skip dates, account fund
                  top-ups, and direct Farmer Chat — all mobile-friendly.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-border bg-secondary/40 p-6">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <ShieldCheck className="size-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Managed Web Hosting &amp; Security
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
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
