"use client";

import { useState } from "react";
import { Menu, Phone, Sprout, X, ArrowRight } from "pulsoicon-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Industries", href: "#industries" },
  { label: "Compare", href: "#compare" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
            <Sprout className="size-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-foreground">
              EasyDelivery<span className="text-emerald-700">Pro</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Farm &amp; CSA Suite
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+14692679226"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Phone className="size-3.5 text-emerald-700" />
            <span>(469) 267-9226</span>
          </a>
          <Button
            render={<a href="#demo" />}
            size="lg"
            className="rounded-full bg-primary px-5 text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            <span>Start 14-Day Trial</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card text-foreground md:hidden"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
              <a
                href="tel:+14692679226"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground"
              >
                <Phone className="size-4 text-emerald-700" />
                <span>(469) 267-9226</span>
              </a>
              <Button
                render={<a href="#demo" onClick={() => setMobileOpen(false)} />}
                size="lg"
                className="w-full rounded-full bg-primary text-primary-foreground"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
