"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Menu, Phone, X } from "lucide-react";
import { ButtonLink } from "./button-link";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { href: "/kurumsal", label: "Kurumsal" },
  { href: "/kentsel-donusum", label: "Kentsel Dönüşüm" },
  { href: "/projeler", label: "Projeler" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/surec", label: "Süreç" },
  { href: "/blog", label: "Blog" },
  { href: "/iletisim", label: "İletişim" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border/80 bg-white/95 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link
          className="focus-ring flex min-w-0 items-center gap-3 rounded-[6px] text-brand-navy"
          href="/"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-brand-navy text-white">
            <Building2 aria-hidden="true" size={22} />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block text-[18px] font-semibold">Yılmaz İnşaat</span>
            <span className="mt-1 block text-[12px] font-medium text-brand-muted">
              İstanbul Müteahhitlik
            </span>
          </span>
        </Link>

        <nav aria-label="Ana navigasyon" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                className={cn(
                  "focus-ring rounded-[6px] px-3 py-2 text-[14px] font-medium text-brand-muted transition hover:bg-brand-stone/60 hover:text-brand-navy",
                  active && "bg-brand-stone/70 text-brand-navy",
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            className="focus-ring inline-flex h-12 items-center gap-2 rounded-[6px] border border-brand-border bg-white px-4 text-[14px] font-semibold text-brand-navy transition hover:border-brand-accent"
            href={siteConfig.phoneHref}
          >
            <Phone aria-hidden="true" size={17} />
            Ara
          </a>
          <ButtonLink href="/teklif-al">Teklif Al</ButtonLink>
        </div>

        <button
          aria-expanded={open}
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          className="focus-ring inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-brand-border text-brand-navy lg:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-brand-border bg-white lg:hidden">
          <nav aria-label="Mobil navigasyon" className="container-page grid gap-2 py-4">
            {navItems.map((item) => (
              <Link
                className="focus-ring rounded-[6px] px-3 py-3 text-[15px] font-semibold text-brand-navy hover:bg-brand-stone/70"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink className="mt-2 w-full" href="/teklif-al">
              Teklif Al
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
