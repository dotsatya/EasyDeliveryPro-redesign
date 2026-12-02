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
    a: "Plans start at $99/month (Basic), $179/month (Plus), and $249/month (Pro) with discounted annual billing and a one-time setup fee. We never charge product markups or percentage commissions on your gross sales.",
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
    a: "Yes! We offer a risk-free 14-day free trial with no credit card required so you can explore the storefront, box builder, and admin workflows before committing.",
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
  const [plan, setPlan] = useState("Pro ($249/mo)");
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
      <section className="border-b border-border/70 bg-secondary/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
              Customer Stories
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Trusted by growers who switched from spreadsheets
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.author}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7 shadow-xs sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <Star key={idx} className="size-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono text-xs font-semibold text-emerald-900">
                      {item.metric}
                    </span>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-foreground sm:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-bold text-foreground">{item.author}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Demo CTA */}
      <section id="faq" className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* FAQ Column */}
            <div className="lg:col-span-6">
              <Badge className="mb-3 bg-emerald-100 text-emerald-900 hover:bg-emerald-100">
                Frequently Asked Questions
              </Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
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

              <Accordion
                defaultValue={["faq-0"]}
                className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card px-5"
              >
                {FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`faq-${idx}`} className="border-border">
                    <AccordionTrigger className="cursor-pointer py-4 text-left text-sm font-semibold text-foreground hover:no-underline sm:text-base">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Demo Form Column */}
            <div id="demo" className="lg:col-span-6">
              <div className="rounded-3xl border border-emerald-900/15 bg-primary p-7 text-primary-foreground shadow-xl sm:p-10">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                  <Calendar className="size-3.5" />
                  <span>See EasyDeliveryPro In Action</span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Schedule your live demo or start a 14-day free trial
                </h3>
                <p className="mt-2 text-sm text-emerald-100/80">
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
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-xl border border-amber-300/40 bg-amber-400/15 px-4 py-2.5 text-xs font-semibold text-amber-100"
                      >
                        {errorMsg}
                      </div>
                    )}
                    <div>
                      <label
                        htmlFor="farm-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-emerald-200"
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
                        className="h-11 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="work-email"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-emerald-200"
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
                          className="h-11 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone-number"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-emerald-200"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone-number"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(469) 555-0192"
                          className="h-11 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="plan-select"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-emerald-200"
                      >
                        Interested Package
                      </label>
                      <select
                        id="plan-select"
                        value={plan}
                        onChange={(e) => setPlan(e.target.value)}
                        className="h-11 w-full rounded-xl border border-white/20 bg-emerald-950 px-4 text-sm text-white focus:border-emerald-300 focus:outline-none"
                      >
                        <option value="Basic ($99/mo)">Basic ($99/mo)</option>
                        <option value="Plus ($179/mo)">Plus ($179/mo)</option>
                        <option value="Pro ($249/mo)">Pro ($249/mo — Most Popular)</option>
                      </select>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="mt-2 h-12 w-full rounded-full bg-emerald-400 text-base font-bold text-emerald-950 shadow-md hover:bg-emerald-300"
                    >
                      <span>Request Demo &amp; 14-Day Trial</span>
                      <ArrowRight className="size-4" />
                    </Button>

                    <div className="flex items-center justify-center gap-2 pt-2 text-xs text-emerald-200/80">
                      <Phone className="size-3.5" />
                      <span>Prefer to talk now? Call (469) 267-9226 or (469) 431-2814</span>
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
