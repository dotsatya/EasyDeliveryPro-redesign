"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check } from "pulsoicon-react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";

export interface FeatureSectionItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  bullets: string[];
}

interface FeatureShowcasePageProps {
  badge?: string;
  title: string;
  subtitle: string;
  activeRoute: "customer" | "admin";
  sections: FeatureSectionItem[];
}

export function FeatureShowcasePage({
  title,
  subtitle,
  activeRoute,
  sections,
}: FeatureShowcasePageProps) {
  return (
    <>
      <PageHero
        breadcrumbLabel={
          activeRoute === "customer" ? "Customer Features" : "Admin Features"
        }
        title={title}
        subtitle={subtitle}
      >
        <div className="inline-flex items-center rounded-full border border-border bg-secondary p-1">
          <Link
            href="/customer-features"
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-5 sm:py-2 sm:text-sm ${
              activeRoute === "customer"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Customer Features
          </Link>
          <Link
            href="/admin-features"
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-5 sm:py-2 sm:text-sm ${
              activeRoute === "admin"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Admin Features
          </Link>
        </div>
      </PageHero>

      {/* Alternating Feature Sections */}
      <section className="border-b border-border/70 bg-secondary/35 py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:space-y-14 sm:px-6 lg:px-8">
          {sections.map((section, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <motion.div
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4 }}
                className="grid items-center gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`lg:col-span-5 ${
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative h-44 w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm sm:h-64 sm:rounded-2xl">
                    <Image
                      src={section.image}
                      alt={section.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-[6px] border border-white/40"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    imageFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 sm:text-xs">
                    0{idx + 1} &bull; {activeRoute === "customer" ? "Storefront" : "Admin Console"}
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold tracking-tight text-foreground sm:mt-2 sm:text-3xl">
                    {section.title}
                  </h2>

                  <ul className="mt-3 space-y-2 sm:mt-5 sm:space-y-3">
                    {section.bullets.map((bullet) => (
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
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-background py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 text-left md:text-center sm:px-6 lg:px-8">
          <div className="rounded-xl border border-emerald-900/15 bg-primary p-4 text-primary-foreground shadow-lg sm:rounded-3xl sm:p-10 lg:p-12">
            <h2 className="text-lg font-extrabold tracking-tight sm:text-3xl">
              Ready to see EasyDeliveryPro in action?
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-snug text-emerald-100/85 md:mx-auto sm:mt-3 sm:text-base sm:leading-relaxed">
              Request your risk-free trial with no credit card required, or explore our
              transparent monthly and annual plans.
            </p>
            <div className="mt-7 flex flex-col justify-start gap-3 sm:flex-row md:justify-center">
              <Button
                render={<Link href="/#demo" />}
                size="lg"
                className="h-11 rounded-full bg-emerald-400 px-6 font-bold text-emerald-950 hover:bg-emerald-300"
              >
                <span>Request Free Trial</span>
                <ArrowRight className="size-4" />
              </Button>
              <Button
                render={<Link href="/pricing" />}
                variant="outline"
                size="lg"
                className="h-11 rounded-full border-white/25 bg-transparent px-6 font-semibold text-white hover:bg-white/10"
              >
                <span>View Pricing Plans</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
