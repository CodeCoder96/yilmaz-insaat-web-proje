import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { FAQList } from "@/components/faq";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { blogPosts, getBlogPost } from "@/lib/data";
import { imageBank } from "@/lib/site";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogDetailPage({ params }: PageProps) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        compact
        description={post.excerpt}
        image={imageBank.city}
        primaryCta={{ href: "/teklif-al", label: "Ön Değerlendirme Al" }}
        title={post.title}
      />
      <Section>
        <article className="mx-auto max-w-3xl rounded-[8px] border border-brand-border bg-white p-6 md:p-9">
          <p className="text-[14px] font-semibold text-brand-accent">
            {post.category} · {post.readingTime}
          </p>
          <div className="mt-6 grid gap-5 text-[17px] leading-8 text-brand-muted">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 rounded-[8px] bg-brand-stone/55 p-5 text-[14px] leading-7 text-brand-navy">
            Bu içerik genel bilgilendirme amaçlıdır. Resmi ve hukuki süreçlerde ilgili kurumlar,
            uzmanlar ve yetkili danışmanlardan destek alınmalıdır.
          </div>
        </article>
      </Section>
      <Section className="bg-white" title="Sık Sorulan Sorular">
        <FAQList items={post.faqs} />
        <div className="mt-8">
          <ButtonLink href="/kentsel-donusum">Kentsel Dönüşüm Sayfasına Git</ButtonLink>
        </div>
      </Section>
    </>
  );
}
