import { ShieldCheck, Users, Wrench, Landmark, MessageSquare } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ProjectCard, ProcessStep, ServiceCard, TrustCard } from "@/components/cards";
import { FAQList } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { globalFaqs, processSteps, projects, services, trustItems } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

const whyUs = [
  {
    icon: ShieldCheck,
    title: "Şeffaf süreç yönetimi",
    text: "Malikler, arsa sahipleri ve yatırımcılarla kapsamı net, izlenebilir ve yazılı iletişime dayalı ilerleriz.",
  },
  {
    icon: Landmark,
    title: "İstanbul dinamiklerini okuyan yaklaşım",
    text: "İlçe, parsel, ulaşım ve kullanım senaryolarını birlikte değerlendirerek gerçekçi proje kararları üretiriz.",
  },
  {
    icon: Wrench,
    title: "Teknik ve idari koordinasyon",
    text: "Mimari, mühendislik, saha ve resmi süreç başlıklarını aynı plan içinde ele alırız.",
  },
  {
    icon: Users,
    title: "Maliklerle düzenli bilgilendirme",
    text: "Belirsizlik korkusunu azaltmak için sürecin her aşamasında anlaşılır ve düzenli bilgilendirme hedefleriz.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Yılmaz İnşaat",
          url: absoluteUrl("/"),
          areaServed: "İstanbul",
          address: {
            "@type": "PostalAddress",
            addressLocality: "İstanbul",
            addressCountry: "TR",
          },
          makesOffer: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
            },
          })),
        }}
      />
      <PageHero
        description="Kentsel dönüşüm projelerinden lüks konut ve ticari yapılara kadar, güvenilir müteahhitlik anlayışıyla modern yaşam alanları üretiyoruz."
        primaryCta={{ href: "/teklif-al", label: "Kentsel Dönüşüm Teklifi Al" }}
        secondaryCta={{ href: "/projeler", label: "Projelerimizi İncele" }}
        title="İstanbul’da Güvenli, Yaşanabilir ve Değerli Yapılar İnşa Ediyoruz"
      />

      <Section className="bg-white py-8" contentClassName="grid gap-4 md:grid-cols-5">
        {trustItems.map((item) => (
          <TrustCard key={item} text={item} />
        ))}
      </Section>

      <Section
        className="bg-brand-stone/42"
        intro="Binanın, arsanın, malik yapısının ve proje potansiyelinin ön değerlendirmesini birlikte ele alarak uygulanabilir bir yol haritası oluştururuz."
        title="Binanız Riskli mi? Dönüşüm Sürecini Birlikte Planlayalım."
      >
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[8px] bg-brand-navy p-7 text-white">
            <MessageSquare aria-hidden="true" className="text-brand-accent" size={34} />
            <h3 className="mt-6 text-[24px] font-semibold">Ön değerlendirme yaklaşımı</h3>
            <p className="mt-4 text-[16px] leading-8 text-white/76">
              Hukuki kesinlik iddiası taşımadan, resmi süreçlere göre planlama yapılmasına
              yardımcı olacak teknik ve ticari başlıkları görünür hale getiririz.
            </p>
            <ButtonLink className="mt-7" href="/kentsel-donusum" variant="light">
              Süreci Öğren
            </ButtonLink>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              "Binanın ve arsanın ön değerlendirmesi",
              "Malik yapısının analizi",
              "Arsa/proje potansiyelinin incelenmesi",
              "Uygun teklif modelinin oluşturulması",
              "Proje, ruhsat, yıkım, inşaat ve teslim koordinasyonu",
              "Süreç boyunca düzenli bilgilendirme",
            ].map((item) => (
              <div className="rounded-[8px] border border-brand-border bg-white p-5" key={item}>
                <p className="text-[16px] font-semibold leading-7 text-brand-navy">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        intro="Devam eden, planlanan ve paylaşılabilir proje çalışmalarını şeffaf durum etiketleriyle sergileriz."
        title="Projeler Vitrini"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/projeler" variant="secondary">
            Tüm Projeler
          </ButtonLink>
        </div>
      </Section>

      <Section className="bg-white" title="Hizmetler">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      <Section
        className="bg-brand-navy text-white"
        intro="İlk görüşmeden teslim sonrasına kadar her adımda kapsam, sorumluluk ve iletişim planı netleştirilir."
        inverted
        title="İlk Görüşmeden Teslime Kadar Şeffaf Süreç"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.slice(0, 8).map((step, index) => (
            <ProcessStep index={index + 1} key={step} title={step} />
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/surec" variant="light">
            Tüm Süreci İncele
          </ButtonLink>
        </div>
      </Section>

      <Section title="Neden Biz?">
        <div className="grid gap-5 md:grid-cols-2">
          {whyUs.map((item) => {
            const Icon = item.icon;
            return (
              <article className="rounded-[8px] border border-brand-border bg-white p-7" key={item.title}>
                <Icon aria-hidden="true" className="text-brand-accent" size={28} />
                <h3 className="mt-5 text-[22px] font-semibold text-brand-navy">{item.title}</h3>
                <p className="mt-3 text-[16px] leading-8 text-brand-muted">{item.text}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        className="bg-brand-stone/42"
        contentClassName="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start"
      >
        <div>
          <h2 className="font-serif text-[34px] font-semibold leading-[1.15] text-brand-navy md:text-[48px]">
            Binanız veya arsanız için ön değerlendirme alın.
          </h2>
          <p className="mt-5 text-[17px] leading-8 text-brand-muted">
            İlçe, mahalle, proje tipi ve mevcut durum bilgilerini paylaşın. Ekibimiz talebi
            nitelikli lead olarak CRM’e kaydeder ve uygun adımlar için dönüş yapar.
          </p>
          <div className="mt-8">
            <FAQList items={globalFaqs} />
          </div>
        </div>
        <LeadForm type="urban" />
      </Section>
    </>
  );
}
