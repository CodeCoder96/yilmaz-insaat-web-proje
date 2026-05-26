import type { Metadata } from "next";
import { FAQList } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { globalFaqs } from "@/lib/data";
import { imageBank } from "@/lib/site";

export const metadata: Metadata = {
  title: "İstanbul Kentsel Dönüşüm",
  description:
    "İstanbul’da kentsel dönüşüm projeleri için riskli yapı, malik süreci, teklif modelleri ve ön değerlendirme başvurusu.",
};

const topics = [
  {
    title: "Kentsel dönüşüm nedir?",
    text: "Mevcut yapı stokunun güvenlik, kullanım, değer ve yaşam kalitesi açısından yenilenmesini konu alan geniş bir süreçtir.",
  },
  {
    title: "Kimler başvurabilir?",
    text: "Apartman temsilcileri, malik grupları, arsa sahipleri ve dönüşüm potansiyeli olan yapı sahipleri ön değerlendirme talep edebilir.",
  },
  {
    title: "Riskli yapı süreci genel olarak nasıl işler?",
    text: "Resmi tespit, itiraz, karar ve uygulama süreçleri mevzuat ve yetkili kurumlar çerçevesinde ilerler. Bu sayfa hukuki danışmanlık değildir.",
  },
  {
    title: "Müteahhit seçerken nelere bakılmalı?",
    text: "Teklif kapsamı, iletişim şeffaflığı, teknik yaklaşım, finansal uygulanabilirlik ve teslim standardı birlikte değerlendirilmelidir.",
  },
  {
    title: "Biz sürece nasıl dahil oluyoruz?",
    text: "İlk bilgiler alınır, bina ve arsa potansiyeli ön değerlendirilir, uygun teklif modeli için görüşme planlanır.",
  },
  {
    title: "Teklif modelleri",
    text: "Kat karşılığı, arsa karşılığı, hasılat paylaşımı veya özel proje geliştirme modelleri lokasyon ve imar koşullarına göre incelenir.",
  },
];

export default function UrbanTransformationPage() {
  return (
    <>
      <PageHero
        compact
        description="Riskli yapı, apartman ve arsa dönüşüm taleplerinde şeffaf ön değerlendirme, malik iletişimi ve uygulanabilir teklif modeli yaklaşımı."
        image={imageBank.construction}
        primaryCta={{ href: "/teklif-al", label: "Ön Değerlendirme Al" }}
        secondaryCta={{ href: "/surec", label: "Süreci İncele" }}
        title="İstanbul’da Kentsel Dönüşüm Projeleri İçin Güvenilir Çözüm Ortağınız"
      />

      <Section title="Kentsel Dönüşüm Rehberi">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <article className="rounded-[8px] border border-brand-border bg-white p-6" key={topic.title}>
              <h2 className="text-[20px] font-semibold text-brand-navy">{topic.title}</h2>
              <p className="mt-3 text-[15px] leading-7 text-brand-muted">{topic.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        className="bg-brand-stone/42"
        contentClassName="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <h2 className="font-serif text-[34px] font-semibold leading-[1.15] text-brand-navy md:text-[46px]">
            Malikler için dikkat edilmesi gerekenler
          </h2>
          <ul className="mt-6 grid gap-4 text-[16px] leading-8 text-brand-muted">
            <li>Teklif sadece paylaşım oranıyla değil, kapsam ve teslim standardıyla değerlendirilmelidir.</li>
            <li>Malik iletişimi, toplantı notları ve karar süreçleri yazılı takip edilmelidir.</li>
            <li>Resmi ve hukuki süreçlerde ilgili kurumlar ve uzman danışmanlar esas alınmalıdır.</li>
            <li>Proje henüz netleşmeden kesin satış, ruhsat veya dönüşüm garantisi verilmemelidir.</li>
          </ul>
          <div className="mt-8 rounded-[8px] border border-brand-border bg-white p-5 text-[14px] leading-7 text-brand-muted">
            Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır. Resmi ve hukuki süreçlerde
            ilgili kurumlar, uzmanlar ve yetkili danışmanlardan destek alınmalıdır.
          </div>
        </div>
        <div>
          <FAQList items={globalFaqs} />
        </div>
      </Section>

      <Section
        contentClassName="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]"
        id="on-degerlendirme"
      >
        <div>
          <h2 className="font-serif text-[34px] font-semibold leading-[1.15] text-brand-navy md:text-[46px]">
            Kentsel dönüşüm ön değerlendirme formu
          </h2>
          <p className="mt-4 text-[17px] leading-8 text-brand-muted">
            Binanızın veya arsanızın temel bilgilerini paylaşın. Başvurunuz CRM’e
            kaynak sayfa ve ilçe bilgisiyle kaydedilir.
          </p>
        </div>
        <LeadForm type="urban" />
      </Section>
    </>
  );
}
