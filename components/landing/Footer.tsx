"use client";

import { Mail, Phone, Sprout } from "pulsoicon-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/60 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#" className="inline-flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Sprout className="size-5" />
              </div>
              <span className="text-base font-bold tracking-tight text-foreground">
                EasyDelivery<span className="text-emerald-700">Pro</span>
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              All-in-one eCommerce, subscription box, and delivery route software for
              farms, CSAs, dairies, and local food producers.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              <a
                href="tel:+14692679226"
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <Phone className="size-4 text-emerald-700" />
                <span>(469) 267-9226</span>
              </a>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 hover:text-foreground"
              >
                <Mail className="size-4 text-emerald-700" />
                <span>Schedule a Demo</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Platform
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-foreground">
                    Admin &amp; Customer Features
                  </a>
                </li>
                <li>
                  <a href="#industries" className="hover:text-foreground">
                    Industries Served
                  </a>
                </li>
                <li>
                  <a href="#compare" className="hover:text-foreground">
                    Software Comparison
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-foreground">
                    Pricing Plans
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Resources
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#faq" className="hover:text-foreground">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#demo" className="hover:text-foreground">
                    14-Day Free Trial
                  </a>
                </li>
                <li>
                  <a
                    href="https://easydeliverypro.com/blog/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground"
                  >
                    Farm Marketing Blog
                  </a>
                </li>
                <li>
                  <a
                    href="https://easydeliverypro.com/privacy-policy/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                Connect
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://facebook.com/EasyDeliveryPro"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/easydeliverypro/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/82361862/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; 2026 EasyDeliveryPro. All rights reserved.</p>
          <p>Zero product markups &bull; Zero gross sales commission</p>
        </div>
      </div>
    </footer>
  );
}
