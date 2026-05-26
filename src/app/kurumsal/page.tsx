import type { Metadata } from "next";
import { DocumentCard } from "@/components/cards";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { ButtonLink } from "@/components/button-link";
import { imageBank } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kurumsal",
  description:
    "Yılmaz İnşaat’ın şeffaf, değer odaklı ve İstanbul merkezli müteahhitlik yaklaşımını tanıyın.",
};

const values = [
  "Şeffaf iletişim",
  "Teknik titizlik",
  "Değer odaklı proje geliştirme",
  "Resmi süreçlere uygun planlama",
  "Uzun ömürlü yapı yaklaşımı",
  "Malik ve yatırımcı beklentilerini anlama",
];

export default function CorporatePage() {
  return (
    <>
      <PageHero
        compact
        description="İstanbul’da güvenilir, şeffaf ve değer odaklı projeler geliştirmeyi hedefleyen müteahhitlik yaklaşımı."
        image={imageBank.office}
        primaryCta={{ href: "/teklif-al", label: "Görüşme Planlayın" }}
        title="Kurumsal Yaklaşımımız"
      />

      <Section
        intro="Yeni ve profesyonel konumlanan bir firma olarak güveni abartılı iddialarla değil, net süreç, doğru iletişim ve uygulanabilir proje yaklaşımıyla inşa ederiz."
        title="Hakkımızda"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <DocumentCard
            text="İstanbul’da kentsel dönüşüm, kat karşılığı inşaat, konut ve ticari yapı projelerinde planlı, ölçülebilir ve şeffaf çalışma modeli kurmak."
            title="Misyon"
          />
          <DocumentCard
            text="Güvenli, konforlu ve uzun ömürlü yapılar geliştirirken arsa sahipleri, malikler ve yatırımcılar için değer üreten bir marka olmak."
            title="Vizyon"
          />
          <DocumentCard
            text="Teknik ekipler, mimari danışmanlar, hukuk ve finans paydaşlarıyla koordineli çalışmaya uygun ölçeklenebilir yapı."
            title="Çözüm Ortakları"
          />
        </div>
      </Section>

      <Section className="bg-white" title="Değerler ve Çalışma Prensipleri">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div className="rounded-[8px] border border-brand-border bg-brand-stone/28 p-5" key={value}>
              <p className="text-[16px] font-semibold text-brand-navy">{value}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        className="bg-brand-stone/42"
        intro="Kalite, güvenlik ve sürdürülebilirlik yaklaşımı; tasarım kararlarından malzeme seçimine, saha koordinasyonundan teslim sonrasına kadar bütüncül düşünülmelidir."
        title="Teknik ve İdari Yaklaşım"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-[8px] border border-brand-border bg-white p-7">
            <h2 className="text-[22px] font-semibold text-brand-navy">Kalite ve güvenlik</h2>
            <p className="mt-3 text-[16px] leading-8 text-brand-muted">
              Projelerde teknik şartname, malzeme standardı, uygulama koordinasyonu ve denetim
              başlıkları netleştirilerek ilerlenir.
            </p>
          </article>
          <article className="rounded-[8px] border border-brand-border bg-white p-7">
            <h2 className="text-[22px] font-semibold text-brand-navy">Belgeler ve sertifikalar</h2>
            <p className="mt-3 text-[16px] leading-8 text-brand-muted">
              Firma belgeleri, yetki dokümanları ve proje bazlı sertifikalar oluştukça bu bölümden
              doğrulanabilir şekilde paylaşılmalıdır.
            </p>
          </article>
        </div>
        <div className="mt-8">
          <ButtonLink href="/iletisim">İletişime Geçin</ButtonLink>
        </div>
      </Section>
    </>
  );
}
