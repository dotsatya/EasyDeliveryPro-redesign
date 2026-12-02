"use client";

import {
  BarChart3,
  Check,
  CreditCard,
  Leaf,
  Mail,
  MapPin,
  Package,
  ShieldCheck,
  Sprout,
  Truck,
  Users,
} from "pulsoicon-react";
import SpotlightCard from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const INDUSTRIES = [
  {
    id: "csa",
    label: "CSA & Organic Farms",
    headline: "Seasonal harvest boxes without spreadsheet chaos",
    summary:
      "Let members customize weekly or bi-weekly boxes based on live field availability, swap items before cutoff, and skip weeks when traveling.",
    highlights: [
      "Customizable & pre-set CSA box templates",
      "Automated seasonal crop availability sync",
      "Barn-ready pick, pack & harvest lists",
    ],
  },
  {
    id: "dairy",
    label: "Dairy & Creameries",
    headline: "Glass-bottle routes & standing milkman orders",
    summary:
      "Run recurring doorstep dairy deliveries with neighborhood route days, bottle deposit tracking, and effortless add-ons like butter, eggs, and cheese.",
    highlights: [
      "Daily, weekly, or bi-weekly standing orders",
      "Zip-code & neighborhood delivery day rules",
      "Account funds & auto-charge billing",
    ],
  },
  {
    id: "meals",
    label: "Meal Delivery",
    headline: "Fresh prepared meals on autopilot",
    summary:
      "Manage rotating weekly menus, order cutoffs, dietary tags, and thermal bag drop-offs with automated customer reminders.",
    highlights: [
      "Menu rotation & order cutoff automation",
      "Kitchen prep & portion summary reports",
      "Abandoned cart & renewal email flows",
    ],
  },
  {
    id: "butcher",
    label: "Butcher & Seafood",
    headline: "Variable-weight cuts & cold-chain logistics",
    summary:
      "Handle grass-fed meat shares, wild-caught seafood boxes, and recurring protein subscriptions with clear invoicing and multiple tax slabs.",
    highlights: [
      "Subscription meat & seafood share boxes",
      "Automated customer invoicing & labels",
      "Mass inventory updates in seconds",
    ],
  },
  {
    id: "bakery",
    label: "Artisan Bakeries",
    headline: "Morning bake schedules matched to pre-orders",
    summary:
      "Know exact loaf counts before the ovens heat up. Offer bread subscriptions, pastry add-ons, and local café pickup points.",
    highlights: [
      "Bake-to-order production quantities",
      "Pickup hub & farmers market routing",
      "Referral & coupon campaigns built in",
    ],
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

          <div className="mt-10">
            <Tabs defaultValue="csa" className="w-full">
              <TabsList className="mx-auto flex h-auto w-full max-w-3xl flex-wrap justify-center gap-1.5 rounded-2xl border border-border bg-card p-1.5 shadow-xs">
                {INDUSTRIES.map((ind) => (
                  <TabsTrigger
                    key={ind.id}
                    value={ind.id}
                    className="rounded-xl px-4 py-2 text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground sm:text-sm"
                  >
                    {ind.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {INDUSTRIES.map((ind) => (
                <TabsContent key={ind.id} value={ind.id} className="mt-8">
                  <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
                    <div className="grid items-center gap-8 md:grid-cols-12">
                      <div className="md:col-span-7">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                          {ind.label}
                        </span>
                        <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                          {ind.headline}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {ind.summary}
                        </p>
                      </div>
                      <div className="space-y-3 rounded-xl border border-border bg-secondary/55 p-5 md:col-span-5">
                        {ind.highlights.map((item) => (
                          <div key={item} className="flex items-start gap-2.5">
                            <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white">
                              <Check className="size-3" />
                            </div>
                            <span className="text-sm font-medium text-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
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
