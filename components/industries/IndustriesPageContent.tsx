"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  Carrot,
  Check,
  Egg,
  Flower2,
  Milk,
  Phone,
  ShieldCheck,
  Utensils,
} from "pulsoicon-react";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface IndustryItem {
  id: string;
  num: string;
  icon: typeof Carrot;
  image?: string;
  imageAlt?: string;
  title: string;
  tag: string;
  description: string;
  bullets: string[];
}

const INDUSTRIES: IndustryItem[] = [
  {
    id: "produce-business",
    num: "01",
    icon: Carrot,
    image: "/images/industries/produce.jpg",
    imageAlt: "Produce Delivery services",
    title: "Produce Business",
    tag: "Farms & CSAs",
    description:
      "EasyDeliveryPro is designed to help you manage your farm more efficiently and effectively, so you can focus on what's important - running your business.",
    bullets: [
      "Track finances, inventory, and farm performance data in one place",
      "Customize weekly or seasonal CSA harvest boxes with item swaps",
      "Easy-to-use interface backed by dedicated customer support",
    ],
  },
  {
    id: "dairy-business",
    num: "02",
    icon: Milk,
    image: "/images/industries/dairy.jpg",
    imageAlt: "Dairy Business",
    title: "Dairy Business",
    tag: "Creameries & Routes",
    description:
      "EasyDeliveryPro is the perfect software solution for busy dairy farmers who are looking to increase their revenue and manage recurring milk routes with ease.",
    bullets: [
      "Automate recurring milk, butter, and dairy route deliveries",
      "Manage home delivery zones and local pickup points effortlessly",
      "Backed by our team of experts for ongoing support and advice",
    ],
  },
  {
    id: "flower-business",
    num: "03",
    icon: Flower2,
    image: "/images/industries/flower.jpg",
    imageAlt: "Flower Delivery Services",
    title: "Flower Business",
    tag: "Florists & Growers",
    description:
      "If you're in the business of selling flowers, EasyDeliveryPro is just what you need to take your business to the next level with hassle-free delivery management.",
    bullets: [
      "Manage recurring bouquet subscriptions and one-off event orders",
      "Coordinate deliveries for weddings, events, and local storefronts",
      "Clean, intuitive interface for fast order and route scheduling",
    ],
  },
  {
    id: "meal-business",
    num: "04",
    icon: Utensils,
    image: "/images/industries/meal.jpg",
    imageAlt: "Meal Delivery Services",
    title: "Meal Business",
    tag: "Prepared Meals & Kits",
    description:
      "If you own or operate a meal business, EasyDeliveryPro is a must-have. It helps streamline your operations so you can focus on running your kitchen and business.",
    bullets: [
      "Manage customer orders, dietary selections, and deliveries with ease",
      "User-friendly interface makes it easy to get started with any team",
      "Automated order cutoffs, reminders, and recurring meal plans",
    ],
  },
  {
    id: "poultry-business",
    num: "05",
    icon: Egg,
    title: "Poultry Business",
    tag: "Eggs & Pasture Poultry",
    description:
      "If you're looking for a way to manage your poultry business, EasyDeliveryPro is the perfect solution to keep track of products, customers, and inventory.",
    bullets: [
      "Real-time inventory tracking that updates automatically with every order",
      "Manage egg subscriptions, pasture poultry cuts, and customer balances",
      "Continuous feature and security updates with 0% gross sales commission",
    ],
  },
];

export function IndustriesPageContent() {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSelectIndustryForTrial(industryTitle: string) {
    setMessage(
      `Hi EasyDeliveryPro team, I'd like to request a free trial for my ${industryTitle.toLowerCase()}.`
    );
    const el = document.getElementById("request-trial");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot.trim()) {
      setSubmitted(true);
      return;
    }
    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!businessName.trim()) {
      setErrorMsg("Please enter your business name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!phone.trim()) {
      setErrorMsg("Please enter your phone number.");
      return;
    }
    if (!message.trim()) {
      setErrorMsg("Please enter a short message about your delivery business.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        breadcrumbLabel="Industries"
        title="Industries We Serve"
        subtitle={
          <>
            EasyDeliveryPro software can be used for a{" "}
            <span className="font-serif italic text-emerald-800">
              variety of industries
            </span>
            —from organic produce farms to dairy routes, florists, meal kitchens, and
            poultry producers.
          </>
        }
      >
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {INDUSTRIES.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="rounded-full border border-border bg-card/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground shadow-xs transition-colors hover:border-emerald-700/40 hover:bg-secondary sm:px-3.5 sm:py-1.5 sm:text-xs"
            >
              {ind.num} {ind.title.replace(" Business", "")}
            </a>
          ))}
        </div>
      </PageHero>

      {/* Alternating Industry Sections (matching Admin Features layout) */}
      <section className="border-b border-border/70 bg-secondary/35 py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:space-y-14 sm:px-6 lg:px-8">
          {INDUSTRIES.map((industry, idx) => {
            const imageFirst = idx % 2 === 0;
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.id}
                id={industry.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4 }}
                className="scroll-mt-24 grid items-center gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`lg:col-span-5 ${
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {industry.image ? (
                    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm sm:h-64 sm:rounded-2xl">
                      <Image
                        src={industry.image}
                        alt={industry.imageAlt ?? industry.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 rounded-[6px] border border-white/40"
                      />
                    </div>
                  ) : (
                    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-emerald-900/15 bg-primary p-5 text-primary-foreground shadow-sm sm:h-64 sm:rounded-2xl sm:p-6">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-2 -top-4 font-mono text-8xl font-black text-white/[0.06] select-none"
                      >
                        {industry.num}
                      </span>
                      <div className="flex size-10 items-center justify-center rounded-xl bg-white/15 text-emerald-300">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                          {industry.tag}
                        </p>
                        <p className="mt-1 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                          {industry.title}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div
                  className={`lg:col-span-7 ${
                    imageFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 sm:text-xs">
                    <Icon className="size-3.5" />
                    <span>
                      {industry.num} &bull; {industry.tag}
                    </span>
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold tracking-tight text-foreground sm:mt-2 sm:text-3xl">
                    {industry.title}
                  </h2>
                  <p className="mt-2 text-xs leading-snug text-muted-foreground sm:mt-3 sm:text-base sm:leading-relaxed">
                    {industry.description}
                  </p>

                  <ul className="mt-3 space-y-2 sm:mt-5 sm:space-y-3">
                    {industry.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 sm:gap-3">
                        <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white sm:size-5">
                          <Check className="size-2.5 sm:size-3" />
                        </div>
                        <span className="text-xs leading-snug text-muted-foreground sm:text-base sm:leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 sm:mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleSelectIndustryForTrial(industry.title)}
                      className="cursor-pointer rounded-full border-border bg-card px-4 text-xs font-semibold hover:bg-secondary sm:h-10 sm:px-5 sm:text-sm"
                    >
                      <span>Request Free Trial</span>
                      <ArrowRight className="size-3.5 sm:size-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Ready To Grow Your Delivery Business? / Request Free Trial */}
      <section id="request-trial" className="scroll-mt-20 bg-background py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-xl border border-emerald-900/15 bg-primary text-primary-foreground shadow-xl sm:rounded-3xl">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between bg-emerald-950/35 p-3.5 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  <Badge className="bg-white/15 text-emerald-100 hover:bg-white/15">
                    <ShieldCheck className="mr-1.5 size-3.5 text-emerald-300" />
                    Request Free Trial
                  </Badge>
                  <h2 className="mt-2.5 text-lg font-extrabold tracking-tight sm:mt-4 sm:text-3xl">
                    Ready To Grow Your Delivery Business?
                  </h2>
                  <p className="mt-2 text-xs leading-snug text-emerald-100/85 sm:mt-3 sm:text-base sm:leading-relaxed">
                    Risk free, no obligation, no credit card required.
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-emerald-100/90 sm:mt-8 sm:space-y-3 sm:text-sm">
                    {[
                      "Tailored walkthrough for your industry",
                      "Zero markups or percentage fees on sales",
                      "Full admin & customer portal included",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 sm:gap-2.5">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-300 sm:size-4" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-white/15 pt-4 text-xs text-emerald-200/85 sm:mt-8 sm:pt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300 sm:text-xs">
                    Prefer to speak directly?
                  </p>
                  <a
                    href="tel:+14692679226"
                    className="mt-1.5 inline-flex items-center gap-2 text-xs font-semibold text-white hover:underline sm:mt-2 sm:text-sm"
                  >
                    <Phone className="size-3.5 text-emerald-300 sm:size-4" />
                    <span>(469) 267-9226</span>
                  </a>
                </div>
              </div>

              <div className="p-3.5 sm:p-8 lg:col-span-7 lg:p-10">
                {submitted ? (
                  <div className="flex h-full flex-col items-start justify-center rounded-xl border border-white/15 bg-white/10 p-4 text-left sm:rounded-2xl sm:p-8 md:items-center md:text-center">
                    <div className="flex size-10 items-center justify-center rounded-full bg-emerald-400 text-emerald-950 sm:size-12">
                      <Check className="size-5 sm:size-6" />
                    </div>
                    <h3 className="mt-3 text-base font-bold text-white sm:mt-4 sm:text-xl">
                      Free Trial Request Received!
                    </h3>
                    <p className="mt-1.5 max-w-md text-xs leading-snug text-emerald-100/85 sm:mt-2 sm:text-sm sm:leading-relaxed">
                      Thank you, <span className="font-semibold text-white">{name}</span>.
                      Our team will reach out to{" "}
                      <span className="font-semibold text-white">{email}</span> shortly to
                      set up your risk-free trial for{" "}
                      <span className="font-semibold text-white">{businessName}</span>.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setBusinessName("");
                        setEmail("");
                        setPhone("");
                        setMessage("");
                      }}
                      className="mt-6 cursor-pointer rounded-full border-white/25 bg-transparent text-white hover:bg-white/10"
                    >
                      Submit another request
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3 sm:space-y-4">
                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-xl border border-amber-300/40 bg-amber-400/15 px-3.5 py-2 text-xs font-semibold text-amber-100 sm:px-4 sm:py-2.5"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="edp-leave-blank">Leave this field blank</label>
                      <input
                        id="edp-leave-blank"
                        name="leave_blank"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                      <div>
                        <label
                          htmlFor="trial-name"
                          className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-emerald-200 sm:mb-1.5 sm:text-xs"
                        >
                          Name*
                        </label>
                        <input
                          id="trial-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-xs text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none sm:h-11 sm:px-4 sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="trial-business"
                          className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-emerald-200 sm:mb-1.5 sm:text-xs"
                        >
                          Business Name*
                        </label>
                        <input
                          id="trial-business"
                          type="text"
                          required
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="e.g. Green Valley Farms"
                          className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-xs text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none sm:h-11 sm:px-4 sm:text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                      <div>
                        <label
                          htmlFor="trial-email"
                          className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-emerald-200 sm:mb-1.5 sm:text-xs"
                        >
                          Email*
                        </label>
                        <input
                          id="trial-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@yourbusiness.com"
                          className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-xs text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none sm:h-11 sm:px-4 sm:text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="trial-phone"
                          className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-emerald-200 sm:mb-1.5 sm:text-xs"
                        >
                          Phone Number*
                        </label>
                        <input
                          id="trial-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(469) 555-0192"
                          className="h-10 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-xs text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none sm:h-11 sm:px-4 sm:text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="trial-message"
                        className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-emerald-200 sm:mb-1.5 sm:text-xs"
                      >
                        Your Message*
                      </label>
                      <textarea
                        id="trial-message"
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your products, delivery routes, or goals..."
                        className="w-full rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-emerald-200/50 focus:border-emerald-300 focus:outline-none sm:px-4 sm:py-3 sm:text-sm"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="h-11 w-full cursor-pointer rounded-full bg-emerald-400 text-sm font-bold text-emerald-950 shadow-md hover:bg-emerald-300 sm:h-12 sm:text-base"
                    >
                      <span>Submit</span>
                      <ArrowRight className="size-4" />
                    </Button>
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
