import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectList } from "@/components/project-list";
import { Section } from "@/components/section";
import { projects } from "@/lib/data";
import { imageBank } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Yılmaz İnşaat’ın planlanan, ön değerlendirme aşamasındaki ve paylaşılabilir proje vitrini.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        compact
        description="Devam eden, planlanan ve paylaşılabilir proje çalışmalarını ilçe, tip ve durum bilgileriyle inceleyin."
        image={imageBank.residential}
        primaryCta={{ href: "/teklif-al", label: "Proje İçin Bilgi Al" }}
        title="Projeler"
      />
      <Section title="Proje Listesi">
        <ProjectList projects={projects} />
      </Section>
    </>
  );
}
