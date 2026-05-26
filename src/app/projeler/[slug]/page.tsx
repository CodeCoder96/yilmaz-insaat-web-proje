import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { getProject, projects } from "@/lib/data";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default function ProjectDetailPage({ params }: PageProps) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <>
      <PageHero
        compact
        description={project.summary}
        image={project.image}
        primaryCta={{ href: "/teklif-al", label: "Satış / Bilgi Talebi" }}
        title={project.title}
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-serif text-[34px] font-semibold text-brand-navy">Proje Bilgileri</h2>
            <p className="mt-4 text-[16px] leading-8 text-brand-muted">{project.description}</p>
            {project.isConcept ? (
              <p className="mt-5 rounded-[8px] bg-brand-stone/55 p-4 text-[14px] leading-7 text-brand-navy">
                Detaylar yakında paylaşılacaktır. Proje bilgileri planlama süreci tamamlandığında
                yayınlanacaktır.
              </p>
            ) : null}
          </div>
          <dl className="grid gap-3 rounded-[8px] border border-brand-border bg-white p-6">
            {[
              ["Lokasyon", `${project.district} / ${project.neighborhood}`],
              ["Proje tipi", project.type],
              ["Toplam inşaat alanı", project.constructionArea || "Yakında"],
              ["Bağımsız bölüm", project.unitCount || "Yakında"],
              ["Ticari alan", project.commercialInfo || "Yakında"],
              ["Teslim durumu", project.deliveryStatus],
            ].map(([label, value]) => (
              <div className="grid gap-1 border-b border-brand-border pb-3 last:border-b-0 last:pb-0" key={label}>
                <dt className="text-[13px] font-semibold text-brand-muted">{label}</dt>
                <dd className="text-[16px] font-semibold text-brand-navy">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section className="bg-white" title="Teknik Özellikler ve Sosyal Alanlar">
        <div className="grid gap-6 md:grid-cols-2">
          <ListBlock items={project.features} title="Teknik özellikler" />
          <ListBlock items={project.socialAreas} title="Sosyal alanlar" />
        </div>
        <div className="mt-8">
          <ButtonLink href="/iletisim">İletişim CTA</ButtonLink>
        </div>
      </Section>
    </>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-[8px] border border-brand-border bg-brand-stone/28 p-6">
      <h2 className="text-[22px] font-semibold text-brand-navy">{title}</h2>
      <ul className="mt-4 grid gap-3 text-[15px] leading-7 text-brand-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
