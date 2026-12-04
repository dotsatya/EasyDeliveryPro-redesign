"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Calendar, Check, Phone, Star } from "pulsoicon-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const TESTIMONIALS = [
  {
    quote:
      "I am not a tech-savvy person but I always wanted to launch a CSA box service. The EasyDeliveryPro team gave me a good deal on pricing and setup costs, and helped me understand how to load products and make changes. Running my farm business has become so much easier now and recurring subscription orders keep the cash flow going. A+++ service.",
    author: "Mark H.",
    role: "Owner, DDC Farms",
    metric: "Recurring Cash Flow",
  },
  {
    quote:
      "Everyone is selling online these days, but it was tough for us to make the switch. After the initial setup, everything just felt smooth. We didn't have to worry about invoicing, subscriptions, or shipping labels — it just worked for us. We registered a 50% growth in our first 6 months of using EDP.",
    author: "Local Farm Partner",
    role: "Verified CSA & Produce Producer",
    metric: "+50% Growth in 6 Months",
  },
];

const FAQS = [
  {
    q: "What does EasyDeliveryPro do?",
    a: "EasyDeliveryPro is an all-in-one eCommerce and delivery management platform built for farms, CSAs, dairies, and local food producers. It handles customizable subscription boxes, automated inventory, delivery route mapping, pick-and-pack lists, recurring billing, and customer communication.",
  },
  {
    q: "How much does it cost?",
    a: "Plans are BASIC ($99/month or $949/year with a $399 one-time setup fee), PLUS ($179/month or $1,799/year with a $549 one-time setup fee), and PRO ($249/month or $2,749/year with a $699 one-time setup fee). All plans include web hosting and zero percentage fees on gross sales, with optional add-ons starting at $29/mo.",
  },
  {
    q: "Will I get access to an administration panel to manage products and orders?",
    a: "Yes. Every account includes a dedicated admin panel where you can manage products, run mass inventory updates, configure delivery routes and tax slabs, generate pick-and-pack lists, and track order history.",
  },
  {
    q: "What features are available for customers of EasyDeliveryPro?",
    a: "Your customers get a mobile-friendly storefront and member portal to sign up for recurring boxes, customize box items based on seasonal availability, manage account funds, view order history, and message you via Farmer Chat.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes! You can request a risk-free trial with no obligation and no credit card required so you can explore the storefront, box builder, and admin workflows before committing.",
  },
  {
    q: "What happens if I want to cancel my EasyDeliveryPro subscription?",
    a: "You can cancel at any time with zero lock-in contracts or surprise cancellation penalties. Your store data and customer lists belong to you.",
  },
  {
    q: "How do I get my own demo site?",
    a: "Fill out the demo request form below or call us at (469) 267-9226. Our team will walk you through a live demo tailored to your farm or food delivery model and set up your sandbox.",
  },
];

export function TestimonialsAndFaq() {
  const [submitted, setSubmitted] = useState(false);
  const [farmName, setFarmName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState("PRO ($249/month)");
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!farmName.trim()) {
      setErrorMsg("Please enter your farm or business name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  }

  return (
    <>
      {/* Testimonials */}
      <section className="border-b border-border/70 bg-secondary/45 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-left md:mx-auto md:text-center">
            <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
              Customer Stories
            </Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Trusted by growers who switched from spreadsheets
            </h2>
          </div>

          <div className="mt-6 grid gap-3 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.author}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-3.5 shadow-xs sm:rounded-2xl sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <Star key={idx} className="size-3.5 fill-current sm:size-4" />
                      ))}
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-900 sm:px-3 sm:py-1 sm:text-xs">
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-snug text-foreground sm:mt-5 sm:text-base sm:leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 border-t border-border pt-3 sm:mt-6 sm:pt-4">
                  <p className="text-xs font-bold text-foreground sm:text-sm">{item.author}</p>
                  <p className="text-[11px] text-muted-foreground sm:text-xs">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Demo CTA */}
      <section id="faq" className="bg-background py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
              Frequently Asked Questions
            </Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Everything you need to know
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Have a specific route or harvest setup question? Our onboarding team is
              one call away at{" "}
              <a
                href="tel:+14692679226"
                className="font-semibold text-emerald-800 underline underline-offset-4"
              >
                (469) 267-9226
              </a>
              .
            </p>
          </div>

          <div className="mt-6 grid items-start gap-6 sm:mt-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* FAQ Column */}
            <div className="lg:col-span-6">
              <Accordion
                defaultValue={["faq-0"]}
                className="divide-y divide-border rounded-xl border border-border bg-card px-4 sm:rounded-2xl sm:px-5"
              >
                {FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`} className="border-border">
                    <AccordionTrigger className="cursor-pointer py-3 text-left text-xs font-semibold text-foreground hover:no-underline sm:py-4 sm:text-base">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-3 text-xs leading-relaxed text-muted-foreground sm:pb-4 sm:text-sm">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Demo Form Column */}
            <div id="demo" className="scroll-mt-20 lg:col-span-6">
              <div className="rounded-xl border border-emerald-900/15 bg-primary p-3.5 text-primary-foreground shadow-xl sm:rounded-3xl sm:p-8 lg:p-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-emerald-200 sm:text-xs">
                  <Calendar className="size-3.5" />
                  <span>See EasyDeliveryPro In Action</span>
                </div>
                <h3 className="mt-2.5 text-lg font-extrabold tracking-tight sm:mt-4 sm:text-3xl">
                  Schedule your live demo or request a free trial
                </h3>
                <p className="mt-1.5 text-xs text-emerald-100/80 sm:mt-2 sm:text-sm">
                  Tell us about your farm or delivery business. We&apos;ll prepare a
                  custom walkthrough with sample boxes and routes.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-6 text-center">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-400 text-emerald-950">
                      <Check className="size-6" />
                    </div>
                    <h4 className="mt-4 text-lg font-bold">Demo Request Received!</h4>
                    <p className="mt-2 text-sm text-emerald-100/85">
                      Thanks, <span className="font-semibold text-white">{farmName}</span>.
                      Our onboarding team will reach out to{" "}
                      <span className="font-semibold text-white">{email}</span> shortly to
                      confirm your walkthrough.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setFarmName("");
                        setEmail("");
                        setPhone("");
                      }}
                      className="mt-5 rounded-full border-white/25 bg-transparent text-white hover:bg-white/10"
                    >
                      Submit another inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3 sm:mt-7 sm:space-y-4">
                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-xl border border-amber-300/40 bg-amber-400/15 px-3.5 py-2 text-xs font-semibold text-amber-100 sm:px-4 sm:py-2.5"
                      >
                        {errorMsg}
                      </div>
                    )}
                    <div>
                      <label
                        htmlFor="farm-name"
                        className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-emerald-200 sm:mb-1.5 sm:text-xs"
                      >
                        Farm or Business Name *
                      </label>
                      <input
                        id="farm-name"
                        type="text"
                        required
                        value={farmName}
                        onChange={(e) => setFarmName(e.target.value)}
                        placeholder="e.g. DDC Organic Farms"
                        className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-xs text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none sm:h-11 sm:px-4 sm:text-sm"
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                      <div>
                        <label
                          htmlFor="work-email"
                          className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-emerald-200 sm:mb-1.5 sm:text-xs"
                        >
                          Email Address *
                        </label>
                        <input
                          id="work-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@yourfarm.com"
                          className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-xs text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none sm:h-11 sm:px-4 sm:text-sm"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone-number"
                          className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-emerald-200 sm:mb-1.5 sm:text-xs"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone-number"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(469) 555-0192"
                          className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-xs text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none sm:h-11 sm:px-4 sm:text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="plan-select"
                        className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-emerald-200 sm:mb-1.5 sm:text-xs"
                      >
                        Interested Package
                      </label>
                      <select
                        id="plan-select"
                        value={plan}
                        onChange={(e) => setPlan(e.target.value)}
                        className="h-10 w-full rounded-xl border border-white/20 bg-emerald-950 px-3.5 text-xs text-white focus:border-emerald-300 focus:outline-none sm:h-11 sm:px-4 sm:text-sm"
                      >
                        <option value="BASIC ($99/month)">BASIC ($99/month · $399 setup)</option>
                        <option value="PLUS ($179/month)">PLUS ($179/month · $549 setup)</option>
                        <option value="PRO ($249/month)">PRO ($249/month · $699 setup — Most Popular)</option>
                      </select>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="mt-2 h-11 w-full rounded-full bg-emerald-400 text-sm font-bold text-emerald-950 shadow-md hover:bg-emerald-300 sm:h-12 sm:text-base"
                    >
                      <span>Request Free Trial</span>
                      <ArrowRight className="size-4" />
                    </Button>

                    <div className="flex items-center justify-center gap-2 pt-2 text-xs text-emerald-200/80">
                      <Phone className="size-3.5" />
                      <span>Prefer to talk now? Call (469) 267-9226</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
