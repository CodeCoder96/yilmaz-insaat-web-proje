"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "./cards";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const filters = ["Tümü", "Konut", "Ticari", "Karma", "Planlanan", "Ön Değerlendirme"];

export function ProjectList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("Tümü");
  const filtered = useMemo(() => {
    if (active === "Tümü") return projects;
    return projects.filter((project) => project.type === active || project.statusLabel === active);
  }, [active, projects]);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-3" role="list" aria-label="Proje filtreleri">
        {filters.map((filter) => (
          <button
            aria-pressed={active === filter}
            className={cn(
              "focus-ring rounded-[6px] border px-4 py-2 text-[14px] font-semibold transition",
              active === filter
                ? "border-brand-accent bg-brand-accent text-white"
                : "border-brand-border bg-white text-brand-navy hover:border-brand-accent",
            )}
            key={filter}
            onClick={() => setActive(filter)}
            type="button"
          >
            {filter}
          </button>
        ))}
      </div>
      {filtered.length ? (
        <div className="grid gap-6 md:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-[8px] border border-brand-border bg-white p-8 text-[16px] leading-7 text-brand-muted">
          Bu filtreye uygun paylaşılabilir proje bulunmuyor. Planlama süreci tamamlanan çalışmalar
          bu alanda yayınlanacaktır.
        </div>
      )}
    </>
  );
}
