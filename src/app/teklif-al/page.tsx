import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { imageBank } from "@/lib/site";

export const metadata: Metadata = {
  title: "Teklif Al",
  description:
    "Kentsel dönüşüm ön değerlendirme, arsa/proje teklif ve hızlı iletişim formları.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        compact
        description="İhtiyacınıza uygun formu doldurun; başvurunuz ilçe, kaynak sayfa ve hizmet ilgisi bilgileriyle CRM’e kaydedilsin."
        image={imageBank.construction}
        title="Teklif Al"
      />
      <Section
        intro="Uzun formlar mobilde adım adım kullanılabilecek şekilde sade tutulur. Minimum bilgileri paylaşarak da ilk görüşme talep edebilirsiniz."
        title="Başvuru Tipinizi Seçin"
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <LeadForm type="urban" />
          <LeadForm
            title="Arsa / proje teklif formu"
            type="land"
          />
        </div>
      </Section>
      <Section className="bg-white" contentClassName="max-w-2xl" title="Hızlı Başvuru">
        <LeadForm title="Sizi arayalım" type="quick" />
      </Section>
    </>
  );
}
