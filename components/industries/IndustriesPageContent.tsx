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
import SpotlightCard from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const INDUSTRIES = {
  produce: {
    id: "produce-business",
    num: "01",
    icon: Carrot,
    image: "/images/industries/produce.jpg",
    imageAlt: "Produce Delivery services",
    title: "Produce Business",
    tag: "Farms & CSAs",
    description:
      "EasyDeliveryPro is designed to help you manage your farm more efficiently and effectively, so you can focus on what's important - running your business. With our farm management software, you'll be able to track your finances, inventory, and performance data so you can make informed decisions about your business. Plus, our software is easy to use and comes with customer support, so you can always get the help you need. Don't wait any longer, invest in your business today and see how it can help take your business to new heights.",
  },
  dairy: {
    id: "dairy-business",
    num: "02",
    icon: Milk,
    image: "/images/industries/dairy.jpg",
    imageAlt: "Dairy Business",
    title: "Dairy Business",
    tag: "Creameries & Routes",
    description:
      "EasyDeliveryPro is the perfect software solution for busy dairy farmers who are looking to increase their revenue. Our software is easy to use and our team of experts is always on hand to offer support and advice. With EasyDeliveryPro, you can manage your dairy deliveries with ease, making it the perfect solution for those in the dairy industry.",
  },
  flower: {
    id: "flower-business",
    num: "03",
    icon: Flower2,
    image: "/images/industries/flower.jpg",
    imageAlt: "Flower Delivery Services",
    title: "Flower Business",
    tag: "Florists & Growers",
    description:
      "If you're in the business of selling flowers, EasyDeliveryPro is just what you need to take your business to the next level. With our easy-to-use interface, you can manage your deliveries with ease and efficiency. Whether you're delivering flowers to a wedding or funeral, our software makes it easy to get the job done right. So if you're looking for a hassle-free way to manage your flower business, look no further than our delivery software solution.",
  },
  meal: {
    id: "meal-business",
    num: "04",
    icon: Utensils,
    image: "/images/industries/meal.jpg",
    imageAlt: "Meal Delivery Services",
    title: "Meal Business",
    tag: "Prepared Meals & Kits",
    description:
      "If you own or operate a meal business, EasyDeliveryPro is a must-have. It helps streamline your operations so you can focus on what's important - running your business! With our software, you can manage orders, customers, and deliveries with ease. Plus, our user-friendly interface makes it easy to get started - no matter your technical skills. So why wait? Get started today and see how our meal delivery software can help take your business to the next level!",
  },
  poultry: {
    id: "poultry-business",
    num: "05",
    icon: Egg,
    title: "Poultry Business",
    tag: "Eggs & Pasture Poultry",
    description:
      "If you're looking for a way to manage your poultry business, EasyDeliveryPro is the perfect solution. With our easy-to-use interface, you can keep track of your products, customers, and inventory with ease. Plus, our software is always updated with the latest features and security enhancements, so you can rest assured that your business is running smoothly.",
  },
};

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
          {[
            { label: "01 Produce", href: "#produce-business" },
            { label: "02 Dairy", href: "#dairy-business" },
            { label: "03 Flower", href: "#flower-business" },
            { label: "04 Meal", href: "#meal-business" },
            { label: "05 Poultry", href: "#poultry-business" },
          ].map((pill) => (
            <a
              key={pill.href}
              href={pill.href}
              className="rounded-full border border-border bg-card/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground shadow-xs transition-colors hover:border-emerald-700/40 hover:bg-secondary sm:px-3.5 sm:py-1.5 sm:text-xs"
            >
              {pill.label}
            </a>
          ))}
        </div>
      </PageHero>

      {/* Asymmetric Editorial Bento Showcase */}
      <section className="border-b border-border/70 bg-secondary/40 py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-6 sm:px-6 lg:px-8">
          {/* Row 1: 7 / 5 Asymmetric Split */}
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-12">
            {/* 01 Produce Business — Featured Wide Card */}
            <motion.div
              id={INDUSTRIES.produce.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4 }}
              className="scroll-mt-24 lg:col-span-7"
            >
              <SpotlightCard
                theme="light"
                spotlightColor="rgba(21, 128, 61, 0.14)"
                className="group flex h-full flex-col justify-between overflow-hidden rounded-xl p-3.5 sm:rounded-3xl sm:p-8"
              >
                <div className="grid items-center gap-4 sm:gap-6 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-border bg-secondary sm:rounded-2xl md:h-64">
                      <Image
                        src={INDUSTRIES.produce.image}
                        alt={INDUSTRIES.produce.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 rounded-[6px] border border-white/40"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-900">
                        <Carrot className="size-3 text-emerald-700" />
                        {INDUSTRIES.produce.tag}
                      </span>
                    </div>
                    <h2 className="mt-2 text-base font-extrabold tracking-tight text-foreground sm:mt-3 sm:text-3xl">
                      {INDUSTRIES.produce.title}
                    </h2>
                    <p className="mt-2 text-xs leading-snug text-muted-foreground sm:mt-3 sm:text-sm sm:leading-relaxed">
                      {INDUSTRIES.produce.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col items-stretch gap-2.5 border-t border-border pt-3.5 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-5">
                  <span className="text-[11px] font-medium text-muted-foreground sm:text-xs">
                    Finances, inventory &amp; farm performance tracking
                  </span>
                  <Button
                    type="button"
                    onClick={() => handleSelectIndustryForTrial(INDUSTRIES.produce.title)}
                    className="w-full cursor-pointer rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90 sm:w-auto"
                  >
                    <span>Request Free Trial</span>
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* 02 Dairy Business — Deep Forest Emerald Contrast Card */}
            <motion.div
              id={INDUSTRIES.dairy.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="scroll-mt-24 lg:col-span-5"
            >
              <div className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-emerald-900/20 bg-primary p-3.5 text-primary-foreground shadow-lg sm:rounded-3xl sm:p-8">
                <div>
                  <div className="relative mb-3.5 h-36 w-full overflow-hidden rounded-lg border border-white/15 sm:mb-5 sm:h-44 sm:rounded-2xl">
                    <Image
                      src={INDUSTRIES.dairy.image}
                      alt={INDUSTRIES.dairy.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-[6px] border border-white/40"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-200">
                    <Milk className="size-3" />
                    {INDUSTRIES.dairy.tag}
                  </span>
                  <h2 className="mt-2 text-base font-extrabold tracking-tight text-white sm:mt-3 sm:text-2xl">
                    {INDUSTRIES.dairy.title}
                  </h2>
                  <p className="mt-2 text-xs leading-snug text-emerald-100/85 sm:mt-3 sm:text-sm sm:leading-relaxed">
                    {INDUSTRIES.dairy.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-col items-stretch gap-2.5 border-t border-white/15 pt-3.5 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-5">
                  <span className="text-[11px] font-medium text-emerald-200/80 sm:text-xs">
                    Expert dairy support
                  </span>
                  <Button
                    type="button"
                    onClick={() => handleSelectIndustryForTrial(INDUSTRIES.dairy.title)}
                    className="w-full cursor-pointer rounded-full bg-emerald-400 px-5 font-bold text-emerald-950 hover:bg-emerald-300 sm:w-auto"
                  >
                    <span>Request Free Trial</span>
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Row 2: 3-Column Editorial Bento (Flower, Meal, Poultry) */}
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-12">
            {/* 03 Flower Business */}
            <motion.div
              id={INDUSTRIES.flower.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="scroll-mt-24 lg:col-span-4"
            >
              <SpotlightCard
                theme="light"
                spotlightColor="rgba(21, 128, 61, 0.14)"
                className="group flex h-full flex-col justify-between rounded-xl p-3.5 sm:rounded-3xl sm:p-6"
              >
                <div>
                  <div className="relative mb-3.5 h-36 w-full overflow-hidden rounded-lg border border-border bg-secondary sm:mb-5 sm:h-44 sm:rounded-2xl">
                    <Image
                      src={INDUSTRIES.flower.image}
                      alt={INDUSTRIES.flower.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-[6px] border border-white/40"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-900">
                    <Flower2 className="size-3 text-emerald-700" />
                    {INDUSTRIES.flower.tag}
                  </span>
                  <h2 className="mt-2 text-sm font-extrabold tracking-tight text-foreground sm:mt-3 sm:text-xl">
                    {INDUSTRIES.flower.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-snug text-muted-foreground sm:mt-2.5 sm:text-sm sm:leading-relaxed">
                    {INDUSTRIES.flower.description}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSelectIndustryForTrial(INDUSTRIES.flower.title)}
                  className="mt-4 w-full cursor-pointer rounded-full border-border bg-background hover:bg-secondary sm:mt-6"
                >
                  <span>Request Free Trial</span>
                  <ArrowRight className="size-4" />
                </Button>
              </SpotlightCard>
            </motion.div>

            {/* 04 Meal Business */}
            <motion.div
              id={INDUSTRIES.meal.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="scroll-mt-24 lg:col-span-4"
            >
              <SpotlightCard
                theme="light"
                spotlightColor="rgba(21, 128, 61, 0.14)"
                className="group flex h-full flex-col justify-between rounded-xl p-3.5 sm:rounded-3xl sm:p-6"
              >
                <div>
                  <div className="relative mb-3.5 h-36 w-full overflow-hidden rounded-lg border border-border bg-secondary sm:mb-5 sm:h-44 sm:rounded-2xl">
                    <Image
                      src={INDUSTRIES.meal.image}
                      alt={INDUSTRIES.meal.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-[6px] border border-white/40"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-900">
                    <Utensils className="size-3 text-emerald-700" />
                    {INDUSTRIES.meal.tag}
                  </span>
                  <h2 className="mt-2 text-sm font-extrabold tracking-tight text-foreground sm:mt-3 sm:text-xl">
                    {INDUSTRIES.meal.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-snug text-muted-foreground sm:mt-2.5 sm:text-sm sm:leading-relaxed">
                    {INDUSTRIES.meal.description}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSelectIndustryForTrial(INDUSTRIES.meal.title)}
                  className="mt-4 w-full cursor-pointer rounded-full border-border bg-background hover:bg-secondary sm:mt-6"
                >
                  <span>Request Free Trial</span>
                  <ArrowRight className="size-4" />
                </Button>
              </SpotlightCard>
            </motion.div>

            {/* 05 Poultry Business — Warm Editorial Typographic Card (No Image Needed) */}
            <motion.div
              id={INDUSTRIES.poultry.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="scroll-mt-24 md:col-span-2 lg:col-span-4"
            >
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-emerald-900/15 bg-muted p-3.5 shadow-xs sm:rounded-3xl sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-6 font-mono text-7xl font-black text-emerald-950/[0.05] select-none sm:text-8xl"
                >
                  05
                </span>

                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs sm:size-11 sm:rounded-xl">
                      <Egg className="size-4 sm:size-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-900">
                      <Egg className="size-3 text-emerald-700" />
                      {INDUSTRIES.poultry.tag}
                    </span>
                  </div>

                  <h2 className="mt-3 text-base font-extrabold tracking-tight text-foreground sm:mt-5 sm:text-2xl">
                    {INDUSTRIES.poultry.title}
                  </h2>
                  <p className="mt-2 text-xs leading-snug text-muted-foreground sm:mt-3 sm:text-sm sm:leading-relaxed">
                    {INDUSTRIES.poultry.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                    {[
                      "Live Inventory",
                      "Customer Tracking",
                      "Security Updates",
                      "0% Commission",
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground"
                      >
                        <Check className="size-3 text-emerald-700" />
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  type="button"
                  onClick={() => handleSelectIndustryForTrial(INDUSTRIES.poultry.title)}
                  className="mt-6 w-full cursor-pointer rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <span>Request Free Trial</span>
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </motion.div>
          </div>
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
