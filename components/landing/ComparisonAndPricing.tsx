"use client";

import { useState } from "react";
import {
  ArrowRight,
  Calculator,
  Check,
  CircleAlert,
  DollarSign,
  Sparkles,
  X,
} from "pulsoicon-react";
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

const PLANS = [
  {
    name: "Basic",
    tagline: "For emerging farms launching their first CSA or local route.",
    monthly: 99,
    annual: 949,
    annualEffectiveMonthly: 79,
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
    annualEffectiveMonthly: 150,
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
    annualEffectiveMonthly: 229,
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

export function ComparisonAndPricing() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [weeklyBoxes, setWeeklyBoxes] = useState(150);
  const [avgBoxPrice, setAvgBoxPrice] = useState(55);
  const [competitorFeeRate, setCompetitorFeeRate] = useState(4);

  const annualGrossSales = weeklyBoxes * avgBoxPrice * 52;
  const competitorAnnualFees = Math.round((annualGrossSales * competitorFeeRate) / 100);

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
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-border bg-secondary/50 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-4">Capability</th>
                  <th className="bg-emerald-900/5 px-6 py-4 text-emerald-900">
                    EasyDeliveryPro
                  </th>
                  <th className="px-6 py-4">Generic Ecommerce</th>
                  <th className="px-6 py-4">Legacy CSA Tools</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-secondary/25">
                    <td className="px-6 py-4 font-medium text-foreground">{row.feature}</td>
                    <td className="bg-emerald-900/5 px-6 py-4">
                      <StatusPill cell={row.edp} />
                    </td>
                    <td className="px-6 py-4">
                      <StatusPill cell={row.generic} />
                    </td>
                    <td className="px-6 py-4">
                      <StatusPill cell={row.legacy} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing + Interactive 0% Commission Savings Calculator */}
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
                  Save up to $349
                </span>
              </button>
            </div>
          </div>

          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <SpotlightCard
                key={plan.name}
                theme="light"
                spotlightColor="rgba(21, 128, 61, 0.16)"
                className={`relative flex h-full flex-col justify-between rounded-2xl p-7 ${
                  plan.popular
                    ? "bg-emerald-950/[0.025] shadow-lg ring-2 ring-emerald-700"
                    : ""
                }`}
              >
                <div>
                  <div className="flex min-h-7 items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                    {plan.popular && (
                      <Badge className="bg-emerald-700 text-white hover:bg-emerald-700">
                        <Sparkles className="mr-1 size-3" />
                        Most Popular
                      </Badge>
                    )}
                  </div>
                  <p className="mt-2 min-h-[40px] text-sm text-muted-foreground">
                    {plan.tagline}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="font-mono text-4xl font-extrabold tracking-tight text-foreground">
                      ${billing === "monthly" ? plan.monthly : plan.annualEffectiveMonthly}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">/month</span>
                  </div>

                  <div className="mt-1.5 min-h-[38px] font-mono text-xs text-muted-foreground">
                    {billing === "monthly" ? (
                      <p>Billed monthly &bull; One-time setup: ${plan.setupFee}</p>
                    ) : (
                      <>
                        <p>
                          Billed annually at{" "}
                          <span className="font-semibold text-foreground">
                            ${plan.annual.toLocaleString()}/yr
                          </span>{" "}
                          <span className="font-semibold text-emerald-700">
                            (Save ${plan.annualSavings}/yr)
                          </span>
                        </p>
                        <p className="mt-0.5">One-time setup fee: ${plan.setupFee}</p>
                      </>
                    )}
                  </div>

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
                      ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
                      : "border-border bg-background hover:bg-secondary"
                  }`}
                >
                  <span>Start 14-Day Free Trial</span>
                  <ArrowRight className="size-4" />
                </Button>
              </SpotlightCard>
            ))}
          </div>

          {/* Interactive 0% Commission Savings Calculator */}
          <div className="mt-12 rounded-3xl border border-emerald-900/15 bg-secondary/60 p-6 shadow-xs sm:p-8 lg:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
                  <Calculator className="size-3.5 text-emerald-700" />
                  <span>0% Commission Savings Calculator</span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground">
                  See how much harvest revenue you keep
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Most CSA &amp; marketplace platforms take 3%&ndash;5% of every order.
                  Adjust your weekly volume to see your annual savings with EasyDeliveryPro.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                      <label htmlFor="weekly-boxes-range">Weekly Active Boxes</label>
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

                  <div className="rounded-2xl border border-border bg-card p-4">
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

              <div className="rounded-2xl border border-emerald-900/15 bg-primary p-6 text-primary-foreground shadow-md lg:col-span-5">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    Annual Revenue Impact
                  </span>
                  <DollarSign className="size-4 text-emerald-300" />
                </div>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-100/80">Annual Gross Sales</span>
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
                    <span className="text-emerald-100/80">EasyDeliveryPro Commission</span>
                    <span className="font-mono font-semibold text-emerald-300">$0/yr</span>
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
