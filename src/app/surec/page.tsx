import type { Metadata } from "next";
import { ProcessStep } from "@/components/cards";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { processSteps } from "@/lib/data";
import { imageBank } from "@/lib/site";

export const metadata: Metadata = {
  title: "Süreç",
  description:
    "İlk görüşmeden teslime kadar şeffaf kentsel dönüşüm ve inşaat süreci yönetimi.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        compact
        description="Apartman maliklerinin ve arsa sahiplerinin belirsizlik korkusunu azaltan net, aşamalı ve şeffaf süreç yönetimi."
        image={imageBank.construction}
        primaryCta={{ href: "/teklif-al", label: "Süreci Başlat" }}
        title="İlk Görüşmeden Teslime Kadar Şeffaf Süreç Yönetimi"
      />
      <Section
        intro="Her proje kendi koşullarına göre değişebilir; ancak temel hedef kapsamı, sorumlulukları ve iletişim düzenini baştan anlaşılır kılmaktır."
        title="Süreç Akışı"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <ProcessStep index={index + 1} key={step} title={step} />
          ))}
        </div>
      </Section>
      <Section className="bg-white" title="Belirsizliği Azaltan İletişim Modeli">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            "İlk görüşmede talep ve beklentiler netleştirilir.",
            "Teklif öncesinde teknik, idari ve ticari başlıklar ayrıştırılır.",
            "Maliklerle paylaşılacak bilgiler anlaşılır ve takip edilebilir şekilde hazırlanır.",
          ].map((item) => (
            <div className="rounded-[8px] border border-brand-border bg-brand-stone/28 p-6" key={item}>
              <p className="text-[16px] font-semibold leading-7 text-brand-navy">{item}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
