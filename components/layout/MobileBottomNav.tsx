"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, Home, Tag } from "pulsoicon-react";

const BOTTOM_ITEMS = [
  { label: "Home", href: "/", icon: Home, match: "/" },
  { label: "Pricing", href: "/pricing", icon: Tag, match: "/pricing" },
  { label: "Free Trial", href: "/#demo", icon: Calendar, match: "/#demo" },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/95 backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-3 px-2 pb-[env(safe-area-inset-bottom)]">
        {BOTTOM_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.match === "/"
              ? pathname === "/"
              : item.match === "/pricing" && pathname === "/pricing";

          const isTrial = item.href === "/#demo";

          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold transition-colors active:scale-95 ${
                isTrial
                  ? "text-emerald-800"
                  : isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span
                className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                  isTrial
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : isActive
                      ? "bg-emerald-100 text-emerald-900"
                      : ""
                }`}
              >
                <Icon className="size-4" />
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
