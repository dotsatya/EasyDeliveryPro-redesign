"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "pulsoicon-react";

const IMPORTANT_LINKS = [
  { label: "Pricing", href: "/pricing", external: false },
  { label: "Industries", href: "/industries", external: false },
  { label: "Customer Features", href: "/customer-features", external: false },
  { label: "Admin Features", href: "/admin-features", external: false },
  { label: "Web Stories", href: "/webstories", external: false },
  { label: "Blog", href: "/blog", external: false },
  { label: "Privacy Policy", href: "/privacy-policy", external: false },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com/EasyDeliveryPro" },
  { label: "Instagram", href: "https://www.instagram.com/easydeliverypro/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/82361862/" },
];

export function Footer() {
  return (
    <footer className="hidden border-t border-border bg-secondary/60 pt-5 pb-20 md:block lg:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Brand & Essential Contact */}
          <div className="flex flex-col gap-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/images/logo-mark.png"
                alt="EasyDeliveryPro logo"
                width={28}
                height={28}
                className="size-7 rounded-lg object-cover shadow-xs"
              />
              <span className="text-sm font-bold tracking-tight text-foreground">
                EasyDelivery<span className="text-emerald-700">Pro</span>
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <a
                href="tel:+14692679226"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Phone className="size-3.5 text-emerald-700" />
                <span>(469) 267-9226</span>
              </a>
              <a
                href="mailto:contact@easydeliverypro.com"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Mail className="size-3.5 text-emerald-700" />
                <span>contact@easydeliverypro.com</span>
              </a>
              <span className="hidden items-center gap-1.5 lg:inline-flex">
                <MapPin className="size-3.5 text-emerald-700" />
                <span>Emory, TX</span>
              </span>
            </div>
          </div>

          {/* Important Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-muted-foreground lg:gap-x-5"
          >
            {IMPORTANT_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </div>

        {/* Bottom Copyright & Social Bar */}
        <div className="mt-4 flex items-center justify-between border-t border-border/80 pt-3 text-xs text-muted-foreground">
          <p>&copy; 2026 EasyDeliveryPro</p>
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
