import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { FAQList } from "@/components/faq";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { getService, services } from "@/lib/data";
import { imageBank } from "@/lib/site";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = getService(params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
  };
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = getService(params.slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        compact
        description={service.summary}
        image={imageBank.construction}
        primaryCta={{ href: "/teklif-al", label: "Teklif Al" }}
        title={service.title}
      />
      <Section title="Kimler İçin Uygun?">
        <div className="grid gap-4 md:grid-cols-3">
          {service.suitableFor.map((item) => (
            <div className="rounded-[8px] border border-brand-border bg-white p-5" key={item}>
              <p className="text-[16px] font-semibold leading-7 text-brand-navy">{item}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section className="bg-white" title="Nasıl Çalışıyoruz?">
        <div className="grid gap-4 md:grid-cols-2">
          {service.process.map((item, index) => (
            <article className="rounded-[8px] border border-brand-border bg-brand-stone/28 p-5" key={item}>
              <span className="text-[13px] font-semibold text-brand-accent">
                Adım {index + 1}
              </span>
              <p className="mt-2 text-[16px] leading-7 text-brand-navy">{item}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-brand-stone/42" title="Avantajlar">
        <div className="grid gap-4 md:grid-cols-3">
          {service.benefits.map((benefit) => (
            <div className="rounded-[8px] border border-brand-border bg-white p-5" key={benefit}>
              <p className="text-[15px] font-semibold leading-7 text-brand-navy">{benefit}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Sık Sorulan Sorular">
        <FAQList items={service.faqs} />
        <div className="mt-8">
          <ButtonLink href="/teklif-al">Bu Hizmet İçin Teklif Al</ButtonLink>
        </div>
      </Section>
    </>
  );
}
