import { FileText, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function MobileCTA() {
  return (
    <nav
      aria-label="Hızlı mobil iletişim"
      className="fixed inset-x-0 bottom-0 z-50 grid h-16 grid-cols-3 border-t border-brand-border bg-white shadow-[0_-12px_36px_rgba(23,32,51,0.12)] md:hidden"
    >
      <a
        className="focus-ring flex flex-col items-center justify-center gap-1 text-[12px] font-semibold text-brand-navy"
        href={siteConfig.phoneHref}
      >
        <Phone aria-hidden="true" size={19} />
        Ara
      </a>
      <a
        className="focus-ring flex flex-col items-center justify-center gap-1 border-x border-brand-border text-[12px] font-semibold text-brand-navy"
        href={siteConfig.whatsappHref}
        rel="noreferrer"
        target="_blank"
      >
        <MessageCircle aria-hidden="true" size={19} />
        WhatsApp
      </a>
      <Link
        className="focus-ring flex flex-col items-center justify-center gap-1 bg-brand-accent text-[12px] font-semibold text-white"
        href="/teklif-al"
      >
        <FileText aria-hidden="true" size={19} />
        Teklif Al
      </Link>
    </nav>
  );
}
