import Link from "next/link";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { districts, services } from "@/lib/data";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-brand-navy pb-20 text-white md:pb-0">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-white text-brand-navy">
              <Building2 aria-hidden="true" size={22} />
            </span>
            <div>
              <p className="text-[18px] font-semibold">Yılmaz İnşaat</p>
              <p className="mt-1 text-[13px] text-white/68">İstanbul Müteahhitlik</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-[15px] leading-7 text-white/72">
            İstanbul’da kentsel dönüşüm, kat karşılığı inşaat, lüks konut ve ticari yapı
            projeleri için şeffaf ön değerlendirme ve uygulama yaklaşımı.
          </p>
          <div className="mt-6 grid gap-3 text-[14px] text-white/78">
            <a className="flex items-center gap-2 hover:text-white" href={siteConfig.phoneHref}>
              <Phone aria-hidden="true" size={16} />
              {siteConfig.phone}
            </a>
            <a className="flex items-center gap-2 hover:text-white" href={`mailto:${siteConfig.email}`}>
              <Mail aria-hidden="true" size={16} />
              {siteConfig.email}
            </a>
            <p className="flex items-center gap-2">
              <MapPin aria-hidden="true" size={16} />
              {siteConfig.address}
            </p>
          </div>
        </div>

        <FooterColumn
          links={[
            { href: "/kurumsal", label: "Kurumsal" },
            { href: "/kentsel-donusum", label: "Kentsel Dönüşüm" },
            { href: "/projeler", label: "Projeler" },
            { href: "/surec", label: "Süreç" },
            { href: "/iletisim", label: "İletişim" },
          ]}
          title="Sayfalar"
        />
        <FooterColumn
          links={services.slice(0, 6).map((service) => ({
            href: `/hizmetler/${service.slug}`,
            label: service.title,
          }))}
          title="Hizmetler"
        />
        <FooterColumn
          links={districts.slice(0, 6).map((district) => ({
            href: `/kentsel-donusum/${district.slug}`,
            label: `${district.name} Kentsel Dönüşüm`,
          }))}
          title="İlçeler"
        />
      </div>
      <div className="border-t border-white/12">
        <div className="container-page flex flex-col gap-4 py-6 text-[13px] text-white/62 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Yılmaz İnşaat. Tüm hakları saklıdır.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/kvkk-aydinlatma-metni">KVKK</Link>
            <Link href="/gizlilik-politikasi">Gizlilik</Link>
            <Link href="/cerez-politikasi">Çerez Politikası</Link>
            <Link href="/kullanim-sartlari">Kullanım Şartları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className="text-[15px] font-semibold">{title}</h2>
      <ul className="mt-4 grid gap-3 text-[14px] text-white/66">
        {links.map((link) => (
          <li key={link.href}>
            <Link className="hover:text-white" href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
