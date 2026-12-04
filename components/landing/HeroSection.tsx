"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Check,
  MapPin,
  Package,
  ShieldCheck,
  Sprout,
  Truck,
} from "pulsoicon-react";
import BlurText from "@/components/BlurText";
import CountUp from "@/components/CountUp";
import DotGrid from "@/components/DotGrid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type PreviewTab = "box" | "routes" | "pack";

const PREVIEW_TABS: { id: PreviewTab; label: string; icon: typeof Package }[] =
  [
    { id: "box", label: "Box Builder", icon: Package },
    { id: "routes", label: "Route Map", icon: MapPin },
    { id: "pack", label: "Pick & Pack", icon: Truck },
  ];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("box");

  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-background pt-7 pb-10 sm:pt-14 sm:pb-18">
      <div className="pointer-events-none absolute inset-0 opacity-45 ">
        <DotGrid
          dotSize={3}
          gap={26}
          baseColor="#b8d4c5"
          activeColor="#15803d"
          proximity={110}
          shockRadius={180}
          shockStrength={3}
          returnDuration={1.4}
        />
        {/* <DotGrid
          dotSize={3}
          gap={26}
          baseColor="#b8d4c5"
          activeColor="#b8d4c5"
          proximity={0}
          shockRadius={0}
          shockStrength={0}
          returnDuration={1.4}
        /> */}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-800/15 bg-emerald-50/95 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-xs"
            >
              <Sprout className="size-3.5 text-emerald-700" />
              <span>
                0% Gross Sales Commission &bull; Keep 100% of Your Harvest
              </span>
            </motion.div>

            <div
              role="heading"
              aria-level={1}
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[3.25rem] lg:leading-[1.08]"
            >
              <BlurText
                text="All-in-One Farm Subscription Box Software"
                delay={55}
                animateBy="words"
                direction="top"
                className="inline-flex flex-wrap"
              />
            </div>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg">
              Automate recurring CSA boxes, map local delivery routes, and
              generate instant pick-and-pack lists. Built for farms, dairies,
              and local food producers ready to scale up to{" "}
              <span className="font-semibold text-foreground">
                300% in year one
              </span>
              .
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-3">
              <Button
                render={<a href="#demo" />}
                size="lg"
                className="h-11 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 sm:h-12 sm:px-7 sm:text-base"
              >
                <span>Request Free Trial</span>
                <ArrowRight className="size-4" />
              </Button>
              <Button
                render={<a href="#demo" />}
                variant="outline"
                size="lg"
                className="h-11 rounded-full border-border bg-card/90 px-5 text-sm font-semibold text-foreground hover:bg-secondary sm:h-12 sm:px-6 sm:text-base"
              >
                <Calendar className="size-4 text-emerald-700" />
                <span>Schedule Live Demo</span>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-emerald-700" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-emerald-700" />
                Web hosting included
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-emerald-700" />
                Stripe &amp; PayPal ready
              </span>
            </div>
          </div>

          {/* Right Column — Interactive EDP Operations Console */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="hidden lg:col-span-6 lg:block"
          >
            <div className="rounded-2xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur-md sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-emerald-500" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    EDP Operations Console
                  </span>
                </div>
                <div
                  role="tablist"
                  aria-label="Operations Console Views"
                  className="flex w-full gap-1 rounded-full bg-secondary p-1 sm:w-auto"
                >
                  {PREVIEW_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all sm:flex-initial sm:px-3 sm:text-xs ${
                          active
                            ? "bg-primary text-primary-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Icon className="size-3.5 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 min-h-[268px]">
                <AnimatePresence mode="wait">
                  {activeTab === "box" && (
                    <motion.div
                      key="box"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">
                            Weekly Harvest Box &bull; Customizable
                          </p>
                          <h3 className="text-lg font-bold text-foreground">
                            Family Organic CSA Box (#408)
                          </h3>
                        </div>
                        <Badge className="bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
                          Auto-Renews Thursdays
                        </Badge>
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {[
                          {
                            name: "Heirloom Tomatoes",
                            qty: "2 lbs",
                            tag: "In Season",
                          },
                          {
                            name: "Pasture-Raised Eggs",
                            qty: "1 doz",
                            tag: "Add-On",
                          },
                          {
                            name: "Raw Jersey Milk",
                            qty: "1/2 gal",
                            tag: "Recurring",
                          },
                          {
                            name: "Sourdough Boule",
                            qty: "1 loaf",
                            tag: "Swapped",
                          },
                        ].map((item) => (
                          <div
                            key={item.name}
                            className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-3.5 py-2.5"
                          >
                            <div>
                              <p className="text-sm font-semibold text-foreground">
                                {item.name}
                              </p>
                              <p className="font-mono text-xs text-muted-foreground">
                                {item.qty}
                              </p>
                            </div>
                            <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-emerald-900">
                              {item.tag}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-emerald-950 px-4 py-3 text-emerald-50">
                        <span className="text-xs font-medium text-emerald-200">
                          Real-time inventory synced across 142 active boxes
                        </span>
                        <span className="font-mono text-sm font-bold">
                          $54.00 / wk
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "routes" && (
                    <motion.div
                      key="routes"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">
                            Friday Delivery Dispatch
                          </p>
                          <h3 className="text-lg font-bold text-foreground">
                            3 Active Routes &bull; 86 Stops
                          </h3>
                        </div>
                        <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100">
                          2 Pickup Hubs
                        </Badge>
                      </div>
                      <div className="space-y-2.5">
                        {[
                          {
                            route: "Route A — North Valley Home Drops",
                            stops: "38 stops",
                            window: "7:30 AM – 11:30 AM",
                            status: "Dispatched",
                          },
                          {
                            route: "Route B — Farmers Market Pickup Hub",
                            stops: "29 orders",
                            window: "8:00 AM – 1:00 PM",
                            status: "Ready",
                          },
                          {
                            route: "Route C — Downtown Coop & Restaurants",
                            stops: "19 stops",
                            window: "9:00 AM – 12:30 PM",
                            status: "Packing",
                          },
                        ].map((r) => (
                          <div
                            key={r.route}
                            className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background/70 px-3.5 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-foreground">
                                {r.route}
                              </p>
                              <p className="font-mono text-xs text-muted-foreground">
                                {r.stops} &bull; {r.window}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-900">
                              {r.status}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-emerald-950 px-4 py-3 text-emerald-50">
                        <span className="text-xs font-medium text-emerald-200">
                          Zip-code delivery days &amp; SMS alerts automated
                        </span>
                        <span className="font-mono text-sm font-bold">
                          86 / 86 Verified
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "pack" && (
                    <motion.div
                      key="pack"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">
                            Automated Barn Sheet
                          </p>
                          <h3 className="text-lg font-bold text-foreground">
                            Morning Pick &amp; Pack Summary
                          </h3>
                        </div>
                        <Badge className="bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
                          PDF &amp; Labels Ready
                        </Badge>
                      </div>
                      <div className="divide-y divide-border rounded-xl border border-border bg-background/70">
                        {[
                          {
                            sku: "ORG-TOM-2LB",
                            item: "Heirloom Tomatoes (2 lb)",
                            total: "184 lbs",
                          },
                          {
                            sku: "EGG-PAS-12",
                            item: "Pasture-Raised Eggs (Dozen)",
                            total: "96 doz",
                          },
                          {
                            sku: "MLK-JER-HG",
                            item: "Raw Jersey Milk (Half Gal)",
                            total: "64 btls",
                          },
                          {
                            sku: "GRE-MIX-8OZ",
                            item: "Spring Salad Mix (8 oz)",
                            total: "112 bags",
                          },
                        ].map((row) => (
                          <div
                            key={row.sku}
                            className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                                {row.sku}
                              </span>
                              <span className="truncate font-medium text-foreground">
                                {row.item}
                              </span>
                            </div>
                            <span className="shrink-0 font-mono font-bold text-emerald-800">
                              {row.total}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-emerald-950 px-4 py-3 text-emerald-50">
                        <span className="text-xs font-medium text-emerald-200">
                          Batch invoices &amp; crate labels generated in 1 click
                        </span>
                        <span className="font-mono text-sm font-bold">
                          456 Units
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-7 grid grid-cols-2 gap-4 border-t border-border/80 pt-6 sm:mt-10 sm:grid-cols-4 sm:gap-8 sm:pt-8">
          {[
            { value: 300, suffix: "%", label: "First-Year Scaling Potential" },
            { value: 0, suffix: "%", label: "Gross Sales Commission" },
            { value: 50, suffix: "%", label: "Avg. 6-Month Order Growth" },
            { value: 100, suffix: "%", label: "Web Hosting Included" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <div className="font-mono text-2xl font-extrabold tracking-tight text-primary sm:text-4xl">
                <CountUp to={stat.value} duration={1.4} />
                <span>{stat.suffix}</span>
              </div>
              <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
