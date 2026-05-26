import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { blogPosts } from "@/lib/data";
import { imageBank } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog ve Rehber",
  description:
    "Kentsel dönüşüm, kat karşılığı inşaat, müteahhit seçimi ve İstanbul ilçe rehberleri.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        compact
        description="Kentsel dönüşüm, kat karşılığı inşaat ve ilçe bazlı dönüşüm fırsatları hakkında bilgilendirici rehber içerikler."
        image={imageBank.city}
        primaryCta={{ href: "/teklif-al", label: "Ön Değerlendirme Al" }}
        title="Blog / Rehber"
      />
      <Section title="Rehber Yazılar">
        <div className="grid gap-5 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article className="rounded-[8px] border border-brand-border bg-white p-6" key={post.slug}>
              <p className="text-[13px] font-semibold text-brand-accent">{post.category}</p>
              <h2 className="mt-3 text-[23px] font-semibold leading-8 text-brand-navy">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-brand-muted">{post.excerpt}</p>
              <div className="mt-5 flex items-center justify-between text-[13px] text-brand-muted">
                <span>{post.readingTime}</span>
                <Link
                  className="focus-ring inline-flex items-center gap-2 rounded-[6px] font-semibold text-brand-accent"
                  href={`/blog/${post.slug}`}
                >
                  Oku
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
