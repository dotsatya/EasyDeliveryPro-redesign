"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "pulsoicon-react";
import BlurText from "@/components/BlurText";
import DotGrid from "@/components/DotGrid";

interface PageHeroProps {
  breadcrumbLabel: string;
  title: string;
  subtitle: ReactNode;
  children?: ReactNode;
}

export function PageHero({
  breadcrumbLabel,
  title,
  subtitle,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-background py-6 sm:py-9">
      <div className="pointer-events-none absolute inset-0 opacity-35">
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
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-1.5 font-mono text-xs font-medium text-muted-foreground"
          >
            <ChevronLeft className="size-3.5 text-muted-foreground/70" />
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <ChevronLeft className="size-3.5 text-muted-foreground/70" />
            <span className="font-semibold text-emerald-800">{breadcrumbLabel}</span>
          </nav>

          <div
            role="heading"
            aria-level={1}
            className="text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            <BlurText
              text={title}
              delay={55}
              animateBy="words"
              direction="top"
              className="inline-flex flex-wrap"
            />
          </div>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-3 sm:text-lg">
            {subtitle}
          </p>

          {children && <div className="mt-5">{children}</div>}
        </div>
      </div>
    </section>
  );
}
