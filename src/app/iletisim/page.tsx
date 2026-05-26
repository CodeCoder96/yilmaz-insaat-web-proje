import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { imageBank, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Yılmaz İnşaat ile telefon, WhatsApp, e-posta veya teklif formu üzerinden iletişime geçin.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        compact
        description="Kentsel dönüşüm, arsa değerlendirme, konut veya ticari yapı projeniz için bize ulaşın."
        image={imageBank.office}
        primaryCta={{ href: "/teklif-al", label: "Teklif Formu" }}
        title="İletişim"
      />
      <Section contentClassName="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h2 className="font-serif text-[34px] font-semibold text-brand-navy">Bize Ulaşın</h2>
          <div className="mt-6 grid gap-4">
            <ContactItem icon={Phone} label="Telefon" value={siteConfig.phone} href={siteConfig.phoneHref} />
            <ContactItem
              icon={MessageCircle}
              label="WhatsApp"
              value={siteConfig.whatsapp}
              href={siteConfig.whatsappHref}
            />
            <ContactItem icon={Mail} label="E-posta" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            <ContactItem icon={MapPin} label="Ofis" value={siteConfig.address} />
          </div>
          <div className="mt-6 rounded-[8px] border border-brand-border bg-white p-5">
            <h2 className="text-[18px] font-semibold text-brand-navy">Çalışma saatleri</h2>
            <p className="mt-2 text-[15px] text-brand-muted">{siteConfig.workingHours}</p>
          </div>
          <div className="mt-6 flex min-h-56 items-center justify-center rounded-[8px] border border-brand-border bg-brand-stone/45 p-6 text-center text-[15px] leading-7 text-brand-muted">
            Google Maps entegrasyonu production ortamında ofis konumu netleştikten sonra
            etkinleştirilmelidir.
          </div>
        </div>
        <LeadForm title="Hızlı iletişim formu" type="quick" />
      </Section>
    </>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4 rounded-[8px] border border-brand-border bg-white p-5">
      <Icon aria-hidden="true" className="text-brand-accent" size={23} />
      <div>
        <p className="text-[13px] font-semibold text-brand-muted">{label}</p>
        <p className="mt-1 text-[17px] font-semibold text-brand-navy">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a className="focus-ring block rounded-[8px]" href={href} rel={href.startsWith("http") ? "noreferrer" : undefined}>
      {content}
    </a>
  ) : (
    content
  );
}
