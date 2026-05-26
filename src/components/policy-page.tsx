import { PageHero } from "./page-hero";
import { Section } from "./section";
import { imageBank } from "@/lib/site";

type PolicyPageProps = {
  title: string;
  description: string;
  sections: { title: string; body: string }[];
};

export function PolicyPage({ title, description, sections }: PolicyPageProps) {
  return (
    <>
      <PageHero compact description={description} image={imageBank.office} title={title} />
      <Section>
        <div className="mx-auto max-w-3xl rounded-[8px] border border-brand-border bg-white p-6 md:p-9">
          <div className="grid gap-8">
            {sections.map((section) => (
              <article key={section.title}>
                <h2 className="text-[22px] font-semibold text-brand-navy">{section.title}</h2>
                <p className="mt-3 text-[16px] leading-8 text-brand-muted">{section.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
