"use client";

import { useState } from "react";
import { ArrowRight, Check, Sparkles, X } from "pulsoicon-react";
import SpotlightCard from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const COMPARISON_ROWS = [
  {
    feature: "Gross sales percentage fee",
    edp: "0% — Keep 100%",
    generic: "2% – 5% + app fees",
    legacy: "3% – 8% per order",
  },
  {
    feature: "Customizable CSA / farm box builder",
    edp: true,
    generic: false,
    legacy: true,
  },
  {
    feature: "Zip-code & pickup hub route mapping",
    edp: true,
    generic: false,
    legacy: "Limited",
  },
  {
    feature: "Automated pick & pack barn lists",
    edp: true,
    generic: false,
    legacy: true,
  },
  {
    feature: "Managed hosting & white-glove setup",
    edp: true,
    generic: false,
    legacy: "Extra cost",
  },
  {
    feature: "Automated emails, referrals & Farmer Chat",
    edp: true,
    generic: "Paid add-ons",
    legacy: false,
  },
];

const PLANS = [
  {
    name: "Basic",
    tagline: "For emerging farms launching their first CSA or local route.",
    monthly: 99,
    annual: 949,
    annualSavings: 239,
    setupFee: 399,
    popular: false,
    features: [
      "Full eCommerce storefront + managed hosting",
      "Recurring & one-time subscription boxes",
      "Real-time inventory & pick/pack lists",
      "Stripe & PayPal integration (0% EDP fee)",
      "Email support & Learn Center access",
    ],
  },
  {
    name: "Plus",
    tagline: "For growing producers managing multiple routes and pickup hubs.",
    monthly: 179,
    annual: 1799,
    annualSavings: 349,
    setupFee: 549,
    popular: false,
    features: [
      "Everything in Basic, plus:",
      "Multiple delivery routes & pickup points",
      "Automated welcome, reminder & cart recovery emails",
      "Referral system, coupons & discount engine",
      "Mass inventory updates & multi-tax slabs",
    ],
  },
  {
    name: "Pro",
    tagline: "Complete automation & priority onboarding for high-volume farms.",
    monthly: 249,
    annual: 2749,
    annualSavings: 239,
    setupFee: 699,
    popular: true,
    features: [
      "Everything in Plus, plus:",
      "Advanced reporting & data exports",
      "Farmer Chat & premium buyer support",
      "Custom box rules & account funds wallet",
      "Priority white-glove catalog & route setup",
    ],
  },
];

function renderCell(value: boolean | string) {
  if (value === true) {
    return (
      <span className="inline-flex size-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
        <Check className="size-3.5" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex size-6 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
        <X className="size-3.5" />
      </span>
    );
  }
  return <span className="text-xs font-semibold text-foreground sm:text-sm">{value}</span>;
}

export function ComparisonAndPricing() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <>
      {/* Comparison Section */}
      <section id="compare" className="border-b border-border/70 bg-secondary/45 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
              Why EasyDeliveryPro
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Compare Farm Management Software
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Generic eCommerce wasn&apos;t built for perishable harvests, and legacy CSA
              tools take a cut of every box you sell.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-border bg-secondary/50 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-4">Capability</th>
                  <th className="bg-emerald-900/5 px-6 py-4 text-emerald-900">
                    EasyDeliveryPro
                  </th>
                  <th className="px-6 py-4">Generic eCommerce</th>
                  <th className="px-6 py-4">Legacy CSA Tools</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-secondary/25">
                    <td className="px-6 py-4 font-medium text-foreground">{row.feature}</td>
                    <td className="bg-emerald-900/5 px-6 py-4 font-semibold text-emerald-900">
                      {renderCell(row.edp)}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{renderCell(row.generic)}</td>
                    <td className="px-6 py-4 text-muted-foreground">{renderCell(row.legacy)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-b border-border/70 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
              Transparent Pricing
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Zero markups. Zero sales commissions.
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Every plan includes web hosting, product management, and a{" "}
              <span className="font-semibold text-foreground">14-day free trial</span> with
              no credit card required.
            </p>

            {/* Billing Toggle */}
            <div className="mt-7 inline-flex items-center rounded-full border border-border bg-secondary p-1">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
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
                className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  billing === "annual"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>Yearly Billing</span>
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                  Save up to $349
                </span>
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <SpotlightCard
                key={plan.name}
                theme="light"
                spotlightColor="rgba(21, 128, 61, 0.16)"
                className={`relative flex flex-col justify-between rounded-2xl p-7 ${
                  plan.popular ? "ring-2 ring-emerald-700" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                    {plan.popular && (
                      <Badge className="bg-emerald-700 text-white hover:bg-emerald-700">
                        <Sparkles className="mr-1 size-3" />
                        Most Popular
                      </Badge>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{plan.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-mono text-4xl font-extrabold tracking-tight text-foreground">
                      ${billing === "monthly" ? plan.monthly : plan.annual}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                      /{billing === "monthly" ? "month" : "year"}
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                    One-time setup fee: ${plan.setupFee}
                    {billing === "annual" && (
                      <span className="ml-2 font-semibold text-emerald-700">
                        (Save ${plan.annualSavings}/yr)
                      </span>
                    )}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-border pt-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  render={<a href="#demo" />}
                  size="lg"
                  variant={plan.popular ? "default" : "outline"}
                  className={`mt-8 h-11 w-full rounded-full font-semibold ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "border-border bg-background hover:bg-secondary"
                  }`}
                >
                  <span>Start 14-Day Free Trial</span>
                  <ArrowRight className="size-4" />
                </Button>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
