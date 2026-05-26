import type { Metadata } from "next";
import { ServiceCard } from "@/components/cards";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { services } from "@/lib/data";
import { imageBank } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Kentsel dönüşüm, kat karşılığı inşaat, lüks konut, ticari yapı ve proje geliştirme hizmetleri.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        compact
        description="Konut, ticari yapı, kat karşılığı ve kentsel dönüşüm projelerinde ihtiyaca göre yapılandırılmış müteahhitlik hizmetleri."
        image={imageBank.detail}
        primaryCta={{ href: "/teklif-al", label: "Teklif Al" }}
        title="Hizmetler"
      />
      <Section
        intro="Her hizmet detay sayfası kimler için uygun olduğunu, nasıl çalıştığımızı, avantajları ve sık soruları net biçimde açıklar."
        title="Müteahhitlik ve Proje Geliştirme Hizmetleri"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>
    </>
  );
}
