"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  CircleAlert,
  DollarSign,
  Mail,
  MessageSquare,
  Package,
  Percent,
  Repeat,
  Star,
  Tag,
  Users,
  Wallet,
  X,
} from "pulsoicon-react";
import { PageHero } from "@/components/layout/PageHero";
import SpotlightCard from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type CellTone = "positive" | "partial" | "negative";

interface ComparisonCell {
  tone: CellTone;
  label: string;
}

const COMPARISON_ROWS: {
  feature: string;
  edp: ComparisonCell;
  generic: ComparisonCell;
  legacy: ComparisonCell;
}[] = [
  {
    feature: "Gross sales percentage fee",
    edp: { tone: "positive", label: "0% — Keep 100%" },
    generic: { tone: "partial", label: "2% – 5% + app fees" },
    legacy: { tone: "partial", label: "3% – 8% per order" },
  },
  {
    feature: "Customizable CSA / farm box builder",
    edp: { tone: "positive", label: "Included" },
    generic: { tone: "negative", label: "Not included" },
    legacy: { tone: "positive", label: "Included" },
  },
  {
    feature: "Zip-code & pickup hub route mapping",
    edp: { tone: "positive", label: "Included" },
    generic: { tone: "negative", label: "Not included" },
    legacy: { tone: "partial", label: "Limited" },
  },
  {
    feature: "Automated pick & pack barn lists",
    edp: { tone: "positive", label: "Included" },
    generic: { tone: "negative", label: "Not included" },
    legacy: { tone: "positive", label: "Included" },
  },
  {
    feature: "Managed hosting & white-glove setup",
    edp: { tone: "positive", label: "Included" },
    generic: { tone: "negative", label: "Self-managed" },
    legacy: { tone: "partial", label: "Extra cost" },
  },
  {
    feature: "Automated emails, referrals & Farmer Chat",
    edp: { tone: "positive", label: "Included" },
    generic: { tone: "partial", label: "Paid add-ons" },
    legacy: { tone: "negative", label: "Not included" },
  },
];

const ALL_PLAN_FEATURES = [
  "Member Signup",
  "Product Management",
  "Customer Management",
  "Inventory Management",
  "Robust Security",
  "Multiple Payment Methods",
  "Learn Center, Support Tickets",
  "Recurring Subscriptions",
  "Account Funds",
  "Subscriptions",
  "Delivery Routes & Pickup Points",
  "Extensive Reporting",
  "Multiple Tax Slab Options",
  "Farmer Chat",
  "Customizable Farm Subscription Box",
  "Automated Customer Engagement",
  "Referral System",
  "Coupon Management",
  "Premium Buyer Support",
];

const PLANS = [
  {
    name: "BASIC",
    tagline: "Essential storefront, member signup & inventory tools.",
    monthly: 99,
    annual: 949,
    annualSavings: 239,
    setupFee: 399,
    popular: false,
    includedCount: 7,
  },
  {
    name: "PLUS",
    tagline: "Adds recurring subscriptions, routes, reporting & Farmer Chat.",
    monthly: 179,
    annual: 1799,
    annualSavings: 349,
    setupFee: 549,
    popular: false,
    includedCount: 14,
  },
  {
    name: "PRO",
    tagline:
      "Full suite with customizable CSA boxes, referrals & premium support.",
    monthly: 249,
    annual: 2749,
    annualSavings: 239,
    setupFee: 699,
    popular: true,
    includedCount: 19,
  },
];

const ADD_ONS = [
  {
    icon: Package,
    title: "Customizable Farm box",
    price: "$59/mo",
    description:
      "You can offer fixed-selection box items, or allow your customers to customize their product box.",
  },
  {
    icon: Repeat,
    title: "Subscriptions",
    price: "$59/mo",
    description:
      "Custom box subscriptions are a way to give your customers as much choice as possible.",
  },
  {
    icon: Users,
    title: "Referral System",
    price: "$29/mo",
    description:
      "You can offer incentivizes to your customers to recommend your products to others.",
  },
  {
    icon: Tag,
    title: "Coupon Management",
    price: "$29/mo",
    description:
      "You can provide exciting discounts on your products to your new and prospective customers.",
  },
  {
    icon: MessageSquare,
    title: "Customer Chat",
    price: "$39/mo",
    description:
      "Integrate a chat system in your website where your customers can be able to chat with farmers directly.",
  },
  {
    icon: Mail,
    title: "Automated Customer Engagement",
    price: "$39/mo",
    description:
      "Setup various automated email notifications to engage your customers and increase sales.",
  },
  {
    icon: Percent,
    title: "Multiple Tax Slab Options",
    price: "$29/mo",
    description:
      "Integrate multiple tax slab options in your website as per your needs.",
  },
  {
    icon: Wallet,
    title: "Account Funds",
    price: "$39/mo",
    description:
      "Accept cash/checks and credit user account funds for purchases.",
  },
];

function StatusPill({ cell }: { cell: ComparisonCell }) {
  if (cell.tone === "positive") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/90 px-2.5 py-1 text-xs font-semibold text-emerald-900">
        <Check className="size-3.5 shrink-0 text-emerald-700" />
        <span>{cell.label}</span>
      </span>
    );
  }
  if (cell.tone === "partial") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/85 px-2.5 py-1 text-xs font-semibold text-amber-900">
        <CircleAlert className="size-3.5 shrink-0 text-amber-700" />
        <span>{cell.label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600">
      <X className="size-3.5 shrink-0 text-zinc-500" />
      <span>{cell.label}</span>
    </span>
  );
}

export function ComparisonSection() {
  return (
    <section
      id="compare"
      className="border-b border-border/70 bg-secondary/45 py-6 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-left md:mx-auto md:text-center">
          <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
            Why EasyDeliveryPro
          </Badge>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Compare Farm Management Software
          </h2>
          <p className="mt-2.5 text-sm text-muted-foreground sm:mt-3 sm:text-base">
            Generic eCommerce wasn&apos;t built for perishable harvests, and
            legacy CSA tools take a cut of every box you sell.
          </p>
        </div>

        {/* Mobile Card View */}
        <div className="mt-6 space-y-3 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.feature}
              className="rounded-xl border border-border bg-card p-3.5 shadow-xs"
            >
              <p className="text-sm font-bold text-foreground">{row.feature}</p>
              <div className="mt-3 space-y-2 border-t border-border pt-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-emerald-900">
                    EasyDeliveryPro
                  </span>
                  <StatusPill cell={row.edp} />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">
                    Generic Ecommerce
                  </span>
                  <StatusPill cell={row.generic} />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">
                    Legacy CSA Tools
                  </span>
                  <StatusPill cell={row.legacy} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Table View */}
        <div className="mt-10 hidden overflow-x-auto rounded-2xl border border-border bg-card shadow-sm md:block">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-secondary/50 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3 lg:px-6 lg:py-4">Capability</th>
                <th className="bg-emerald-900/5 px-4 py-3 text-emerald-900 lg:px-6 lg:py-4">
                  EasyDeliveryPro
                </th>
                <th className="px-4 py-3 lg:px-6 lg:py-4">Generic Ecommerce</th>
                <th className="px-4 py-3 lg:px-6 lg:py-4">Legacy CSA Tools</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs lg:text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-secondary/25">
                  <td className="px-4 py-3 font-medium text-foreground lg:px-6 lg:py-4">
                    {row.feature}
                  </td>
                  <td className="bg-emerald-900/5 px-4 py-3 lg:px-6 lg:py-4">
                    <StatusPill cell={row.edp} />
                  </td>
                  <td className="px-4 py-3 lg:px-6 lg:py-4">
                    <StatusPill cell={row.generic} />
                  </td>
                  <td className="px-4 py-3 lg:px-6 lg:py-4">
                    <StatusPill cell={row.legacy} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            render={<Link href="/pricing" />}
            size="lg"
            className="rounded-full bg-primary px-6 text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            <span>View Pricing Plans</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [weeklyBoxes, setWeeklyBoxes] = useState(150);
  const [avgBoxPrice, setAvgBoxPrice] = useState(55);
  const [competitorFeeRate, setCompetitorFeeRate] = useState(4);

  const annualGrossSales = weeklyBoxes * avgBoxPrice * 52;
  const competitorAnnualFees = Math.round(
    (annualGrossSales * competitorFeeRate) / 100,
  );

  return (
    <>
      <PageHero
        breadcrumbLabel="Pricing"
        title="Zero markups. Zero sales commissions."
        subtitle={
          <>
            Every plan includes{" "}
            <span className="font-serif italic text-emerald-800">
              web hosting &amp; product management
            </span>
            , with a risk-free trial and no credit card required.
          </>
        }
      >
        <div className="inline-flex items-center rounded-full border border-border bg-secondary p-1">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
              billing === "monthly"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Monthly Billing
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
              billing === "annual"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span>Yearly Billing</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                billing === "annual"
                  ? "bg-emerald-400 text-emerald-950"
                  : "bg-emerald-500/20 text-emerald-800"
              }`}
            >
              Upto 20% Off
            </span>
          </button>
        </div>
      </PageHero>

      <section
        id="pricing"
        className="border-b border-border/70 bg-secondary/40 py-6 sm:py-10 lg:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {PLANS.map((plan) => (
              <SpotlightCard
                key={plan.name}
                theme="light"
                spotlightColor="rgba(21, 128, 61, 0.16)"
                className={`relative flex h-full flex-col justify-between rounded-xl p-3.5 sm:rounded-2xl sm:p-7 ${
                  plan.popular
                    ? "bg-emerald-950/[0.025] shadow-lg ring-2 ring-emerald-700 md:col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <div>
                  <div className="flex min-h-7 items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-foreground sm:text-xl">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <Badge className="bg-emerald-700 text-white hover:bg-emerald-700">
                        <Star className="mr-1 size-3 fill-current" />
                        Most Popular
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1.5 min-h-[36px] text-xs text-muted-foreground sm:mt-2 sm:min-h-[40px] sm:text-sm">
                    {plan.tagline}
                  </p>

                  <div className="mt-4 flex items-baseline gap-1.5 sm:mt-5">
                    <span className="font-mono text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                      ${billing === "monthly" ? plan.monthly : plan.annual}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                      /{billing === "monthly" ? "month" : "year"}
                    </span>
                  </div>

                  <div className="mt-1.5 min-h-[40px] space-y-1 font-mono text-[11px] text-muted-foreground sm:mt-2 sm:min-h-[46px] sm:space-y-1.5 sm:text-xs">
                    {billing === "annual" && (
                      <div>
                        <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                          ${plan.annualSavings} Savings
                        </span>
                      </div>
                    )}
                    <p>(with a one time ${plan.setupFee} setup fee)</p>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-border pt-4 sm:mt-6 sm:space-y-2.5 sm:pt-6">
                    {ALL_PLAN_FEATURES.map((feat, idx) => {
                      const included = idx < plan.includedCount;
                      return (
                        <li
                          key={feat}
                          className={`flex items-start gap-2 text-xs sm:gap-2.5 sm:text-sm ${
                            included
                              ? "text-foreground"
                              : "text-muted-foreground/45 line-through"
                          }`}
                        >
                          {included ? (
                            <Check className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                          ) : (
                            <X className="mt-0.5 size-4 shrink-0 text-muted-foreground/40" />
                          )}
                          <span>{feat}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-8 space-y-3">
                  <Button
                    render={<Link href="/#demo" />}
                    size="lg"
                    variant={plan.popular ? "default" : "outline"}
                    className={`h-auto w-full flex-col gap-0.5 rounded-full py-2.5 font-semibold ${
                      plan.popular
                        ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
                        : "border-border bg-background hover:bg-secondary"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                      <span>Request Free Trial</span>
                      <ArrowRight className="size-4" />
                    </span>
                    <span
                      className={`text-[10px] font-medium ${
                        plan.popular
                          ? "text-emerald-200"
                          : "text-muted-foreground"
                      }`}
                    >
                      (No Credit Card Required)
                    </span>
                  </Button>
                  <p className="text-center font-mono text-xs font-medium text-emerald-800">
                    (Web Hosting Included)
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Available Add-ons */}
          <div className="mt-16">
            <div className="max-w-2xl text-left md:mx-auto md:text-center">
              <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
                Modular Upgrades
              </Badge>
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Available Add-ons
              </h2>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Enhance your BASIC or PLUS plan with individual capabilities as
                your delivery operation grows.
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {ADD_ONS.map((addon) => {
                const Icon = addon.icon;
                return (
                  <SpotlightCard
                    key={addon.title}
                    theme="light"
                    spotlightColor="rgba(21, 128, 61, 0.12)"
                    className="flex h-full flex-col justify-between rounded-xl p-3.5 sm:rounded-2xl sm:p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800 ring-1 ring-emerald-900/10 sm:size-9 sm:rounded-xl">
                          <Icon className="size-4" />
                        </div>
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-900 sm:text-xs">
                          {addon.price}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-sm font-bold text-foreground sm:mt-3.5 sm:text-base">
                        {addon.title}
                      </h3>
                      <p className="mt-1 text-xs leading-snug text-muted-foreground sm:mt-1.5 sm:text-sm sm:leading-relaxed">
                        {addon.description}
                      </p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>

          {/* Interactive 0% Commission Savings Calculator */}
          <div className="mt-8 rounded-xl border border-emerald-900/15 bg-secondary/60 p-3.5 shadow-xs sm:mt-12 sm:rounded-3xl sm:p-8 lg:p-10">
            <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
                  <Calculator className="size-3.5 text-emerald-700" />
                  <span>0% Commission Savings Calculator</span>
                </div>
                <h3 className="mt-2.5 text-lg font-extrabold tracking-tight text-foreground sm:mt-3 sm:text-2xl">
                  See how much harvest revenue you keep
                </h3>
                <p className="mt-1.5 text-xs leading-snug text-muted-foreground sm:text-sm">
                  Most CSA &amp; marketplace platforms take 3%&ndash;5% of every
                  order. Adjust your weekly volume to see your annual savings
                  with EasyDeliveryPro.
                </p>

                <div className="mt-4 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-5">
                  <div className="rounded-xl border border-border bg-card p-3.5 sm:rounded-2xl sm:p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                      <label htmlFor="weekly-boxes-range">
                        Weekly Active Boxes
                      </label>
                      <span className="font-mono text-sm font-bold text-foreground">
                        {weeklyBoxes} boxes/wk
                      </span>
                    </div>
                    <input
                      id="weekly-boxes-range"
                      type="range"
                      min={20}
                      max={800}
                      step={10}
                      value={weeklyBoxes}
                      onChange={(e) => setWeeklyBoxes(Number(e.target.value))}
                      className="mt-3 h-2 w-full cursor-pointer accent-emerald-700"
                    />
                    <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted-foreground">
                      <span>20</span>
                      <span>400</span>
                      <span>800</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-3.5 sm:rounded-2xl sm:p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                      <label htmlFor="box-price-range">Average Box Price</label>
                      <span className="font-mono text-sm font-bold text-foreground">
                        ${avgBoxPrice}/box
                      </span>
                    </div>
                    <input
                      id="box-price-range"
                      type="range"
                      min={20}
                      max={150}
                      step={5}
                      value={avgBoxPrice}
                      onChange={(e) => setAvgBoxPrice(Number(e.target.value))}
                      className="mt-3 h-2 w-full cursor-pointer accent-emerald-700"
                    />
                    <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted-foreground">
                      <span>$20</span>
                      <span>$85</span>
                      <span>$150</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Typical marketplace fee:
                  </span>
                  {[3, 4, 5].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setCompetitorFeeRate(rate)}
                      className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                        competitorFeeRate === rate
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {rate}% fee
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-900/15 bg-primary p-4 text-primary-foreground shadow-md sm:rounded-2xl sm:p-6 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    Annual Revenue Impact
                  </span>
                  <DollarSign className="size-4 text-emerald-300" />
                </div>

                <div className="mt-3 space-y-2.5 text-xs sm:mt-4 sm:space-y-3 sm:text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-100/80">
                      Annual Gross Sales
                    </span>
                    <span className="font-mono font-semibold text-white">
                      ${annualGrossSales.toLocaleString()}/yr
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-100/80">
                      Typical {competitorFeeRate}% Platform Fee
                    </span>
                    <span className="font-mono font-semibold text-amber-300">
                      -${competitorAnnualFees.toLocaleString()}/yr
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-100/80">
                      EasyDeliveryPro Commission
                    </span>
                    <span className="font-mono font-semibold text-emerald-300">
                      $0/yr
                    </span>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-white/10 p-4">
                  <p className="text-xs font-medium text-emerald-200">
                    Extra Harvest Revenue You Keep
                  </p>
                  <p className="mt-1 font-mono text-3xl font-extrabold text-emerald-300">
                    +${competitorAnnualFees.toLocaleString()}/yr
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
