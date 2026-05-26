import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { FAQList } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { districts, getDistrict, processSteps } from "@/lib/data";
import { imageBank } from "@/lib/site";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return districts.map((district) => ({ slug: district.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const district = getDistrict(params.slug);
  if (!district) return {};
  return {
    title: `${district.name} Kentsel Dönüşüm Müteahhitlik Çözümleri`,
    description: `${district.name} kentsel dönüşüm, kat karşılığı inşaat, arsa karşılığı inşaat ve bina yenileme talepleriniz için ön değerlendirme alın.`,
  };
}

export default function DistrictLandingPage({ params }: PageProps) {
  const district = getDistrict(params.slug);
  if (!district) notFound();

  return (
    <>
      <PageHero
        compact
        description={district.description}
        image={imageBank.city}
        primaryCta={{ href: "#ilce-formu", label: `${district.name} İçin Teklif Al` }}
        secondaryCta={{ href: "/surec", label: "Süreci Öğren" }}
        title={district.title}
      />
      <Section
        intro={district.localFocus}
        title={`${district.name} İçin Yerel Dönüşüm Yaklaşımı`}
      >
        <div className="grid gap-5 md:grid-cols-3">
          {district.services.map((service) => (
            <div className="rounded-[8px] border border-brand-border bg-white p-6" key={service}>
              <h2 className="text-[20px] font-semibold text-brand-navy">{service}</h2>
              <p className="mt-3 text-[15px] leading-7 text-brand-muted">
                {district.name} lokasyonundaki talep, arsa ve malik yapısı bilgileriyle birlikte
                ön değerlendirmeye alınır.
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-white" title="Kimler İçin Uygun?">
        <div className="grid gap-4 md:grid-cols-3">
          {district.suitableFor.map((item) => (
            <div className="rounded-[8px] border border-brand-border bg-brand-stone/28 p-5" key={item}>
              <p className="text-[16px] font-semibold leading-7 text-brand-navy">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-brand-stone/42" title={`${district.name} Süreci Nasıl İlerler?`}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.slice(0, 8).map((step, index) => (
            <div className="rounded-[8px] border border-brand-border bg-white p-5" key={step}>
              <span className="text-[13px] font-semibold text-brand-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-2 text-[17px] font-semibold text-brand-navy">{step}</h2>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Kat Karşılığı ve Arsa Değerlendirme">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[8px] border border-brand-border bg-white p-7">
            <h2 className="text-[24px] font-semibold text-brand-navy">
              {district.name} özelinde uygulanabilir teklif modeli
            </h2>
            <p className="mt-4 text-[16px] leading-8 text-brand-muted">
              Ada/parsel, imar bilgisi, mevcut yapı, malik sayısı ve hedef kullanım senaryosu
              birlikte değerlendirilir. Kesin oran veya dönüşüm garantisi verilmeden önce resmi
              süreçler ve uzman görüşleri dikkate alınmalıdır.
            </p>
          </div>
          <div className="rounded-[8px] bg-brand-navy p-7 text-white">
            <h2 className="text-[24px] font-semibold">Bu ilçede henüz proje yoksa</h2>
            <p className="mt-4 text-[16px] leading-8 text-white/76">
              Bu bölgede kentsel dönüşüm, arsa değerlendirme ve proje geliştirme taleplerini ön
              değerlendirme kapsamında inceliyoruz.
            </p>
            <ButtonLink className="mt-6" href="#ilce-formu" variant="light">
              Başvuru Yap
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section className="bg-white" title="Sık Sorulan Sorular">
        <FAQList items={district.faqs} />
      </Section>

      <Section
        className="bg-brand-stone/42"
        contentClassName="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"
        id="ilce-formu"
      >
        <div>
          <h2 className="font-serif text-[34px] font-semibold leading-[1.15] text-brand-navy md:text-[46px]">
            {district.name} için ön değerlendirme alın.
          </h2>
          <p className="mt-4 text-[17px] leading-8 text-brand-muted">
            Başvurunuz kaynak sayfa olarak {district.name} landing page bilgisiyle CRM’e düşer.
          </p>
        </div>
        <LeadForm defaultDistrict={district.name} title={`${district.name} Teklif Formu`} type="urban" />
      </Section>
    </>
  );
}
