"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Menu,
  ShieldCheck,
  Users,
  X,
} from "pulsoicon-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Industries", href: "/industries" },
  { label: "Blog", href: "/blog" },
  { label: "Web Stories", href: "/webstories" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
];

const FEATURE_MENU_ITEMS = [
  {
    label: "Customer Features",
    desc: "Self-serve ordering, responsive UI & custom boxes",
    href: "/customer-features",
    icon: Users,
  },
  {
    label: "Admin Features",
    desc: "Orders, routes, billing, emails & inventory",
    href: "/admin-features",
    icon: ShieldCheck,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isFeaturesActive =
    pathname === "/customer-features" || pathname === "/admin-features";

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setFeaturesOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setFeaturesOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/images/logo-mark.png"
            alt="EasyDeliveryPro logo"
            width={36}
            height={36}
            priority
            className="size-9 rounded-xl object-cover shadow-xs transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-foreground">
              EasyDelivery<span className="text-emerald-700">Pro</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Farm Box Subscription Simplified
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1.5 lg:flex xl:gap-3">
          {/* Features Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setFeaturesOpen(true)}
            onMouseLeave={() => setFeaturesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={featuresOpen}
              aria-haspopup="menu"
              onClick={() => setFeaturesOpen((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                isFeaturesActive
                  ? "bg-emerald-100/90 font-semibold text-emerald-950 ring-1 ring-emerald-700/25"
                  : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
              }`}
            >
              <span>Features</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-200 ${
                  featuresOpen ? "rotate-180 text-foreground" : ""
                }`}
              />
            </button>

            {featuresOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2"
              >
                <div className="w-72 rounded-2xl border border-border bg-card p-2 shadow-xl">
                  {FEATURE_MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const itemActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setFeaturesOpen(false)}
                        className={`flex items-start gap-3 rounded-xl p-3 transition-colors ${
                          itemActive
                            ? "bg-emerald-50 ring-1 ring-emerald-700/20"
                            : "hover:bg-secondary/70"
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg ${
                            itemActive
                              ? "bg-primary text-primary-foreground"
                              : "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-900/10"
                          }`}
                        >
                          <Icon className="size-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-foreground">
                              {item.label}
                            </p>
                            {itemActive && (
                              <Check className="size-3.5 shrink-0 text-emerald-700" />
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-emerald-100/90 font-semibold text-emerald-950 ring-1 ring-emerald-700/25"
                    : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            render={<Link href="/#demo" />}
            size="lg"
            className="rounded-full bg-primary px-5 text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            <span>Request Free Trial</span>
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card text-foreground lg:hidden"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            <div className="rounded-xl border border-border bg-secondary/40 p-2">
              <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Features
              </p>
              {FEATURE_MENU_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium ${
                      active
                        ? "bg-emerald-100/90 font-semibold text-emerald-950"
                        : "text-foreground hover:bg-card"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <Check className="size-3.5 text-emerald-700" />}
                  </Link>
                );
              })}
            </div>

            {NAV_LINKS.filter((item) => item.href !== "/pricing").map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-emerald-100/90 font-semibold text-emerald-950"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
