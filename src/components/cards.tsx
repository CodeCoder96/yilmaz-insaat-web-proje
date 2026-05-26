import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
} from "lucide-react";
import type { Project, Service } from "@/lib/data";

export function TrustCard({ text }: { text: string }) {
  return (
    <div className="rounded-[8px] border border-brand-border bg-white p-5 shadow-[0_18px_50px_rgba(23,32,51,0.06)]">
      <CheckCircle2 aria-hidden="true" className="text-brand-success" size={22} />
      <p className="mt-4 text-[15px] font-semibold leading-6 text-brand-navy">{text}</p>
    </div>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      className="focus-ring group rounded-[8px] border border-brand-border bg-white p-6 shadow-[0_18px_50px_rgba(23,32,51,0.05)] transition hover:-translate-y-1 hover:border-brand-accent"
      href={`/hizmetler/${service.slug}`}
    >
      <Building2 aria-hidden="true" className="text-brand-accent" size={26} />
      <h3 className="mt-5 text-[21px] font-semibold text-brand-navy">{service.title}</h3>
      <p className="mt-3 text-[15px] leading-7 text-brand-muted">{service.summary}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-brand-accent">
        Detayları incele
        <ArrowRight aria-hidden="true" size={16} />
      </span>
    </Link>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-[8px] border border-brand-border bg-white shadow-[0_22px_70px_rgba(23,32,51,0.08)]">
      <div className="relative aspect-[4/3]">
        <Image
          alt={`${project.title} görseli`}
          className="object-cover"
          fill
          sizes="(min-width: 900px) 33vw, 100vw"
          src={project.image}
        />
        <span className="absolute left-4 top-4 rounded-[6px] bg-white px-3 py-2 text-[12px] font-semibold text-brand-navy shadow">
          {project.statusLabel}
        </span>
      </div>
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3 text-[13px] text-brand-muted">
          <span className="inline-flex items-center gap-1">
            <MapPin aria-hidden="true" size={14} />
            {project.district} / {project.neighborhood}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock3 aria-hidden="true" size={14} />
            {project.type}
          </span>
        </div>
        <h3 className="mt-4 text-[22px] font-semibold text-brand-navy">{project.title}</h3>
        <p className="mt-3 text-[15px] leading-7 text-brand-muted">{project.summary}</p>
        {project.isConcept ? (
          <p className="mt-4 rounded-[6px] bg-brand-stone/60 px-3 py-2 text-[13px] leading-6 text-brand-navy">
            Proje bilgileri planlama süreci tamamlandığında yayınlanacaktır.
          </p>
        ) : null}
        <Link
          className="focus-ring mt-5 inline-flex items-center gap-2 rounded-[6px] text-[14px] font-semibold text-brand-accent"
          href={`/projeler/${project.slug}`}
        >
          Detay
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  );
}

export function ProcessStep({ index, title }: { index: number; title: string }) {
  return (
    <div className="rounded-[8px] border border-brand-border bg-white p-5">
      <div className="flex items-center gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-brand-navy text-[15px] font-semibold text-white">
          {String(index).padStart(2, "0")}
        </span>
        <h3 className="text-[17px] font-semibold text-brand-navy">{title}</h3>
      </div>
    </div>
  );
}

export function DocumentCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-[8px] border border-brand-border bg-white p-6">
      <FileText aria-hidden="true" className="text-brand-accent" size={24} />
      <h3 className="mt-4 text-[18px] font-semibold text-brand-navy">{title}</h3>
      <p className="mt-3 text-[15px] leading-7 text-brand-muted">{text}</p>
    </div>
  );
}
