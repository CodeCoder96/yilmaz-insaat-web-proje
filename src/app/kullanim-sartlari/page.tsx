import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Kullanım Şartları",
  description: "Yılmaz İnşaat web sitesi kullanım şartları.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      description="Web sitesinin kullanımına, içeriklerin bilgilendirme niteliğine ve sorumluluk sınırlarına ilişkin açıklamalar."
      sections={[
        {
          title: "Bilgilendirme niteliği",
          body: "Kentsel dönüşüm, teklif ve proje içerikleri genel bilgilendirme amacı taşır; resmi veya hukuki danışmanlık yerine geçmez.",
        },
        {
          title: "İçerik güncelliği",
          body: "İmar, mevzuat, proje ve satış bilgileri zamanla değişebilir. Kesin kararlar için yetkili kurumlar ve uzman görüşleri esas alınmalıdır.",
        },
        {
          title: "Proje bilgileri",
          body: "Planlama aşamasındaki projeler için yayınlanan bilgiler ön tanıtım niteliğindedir ve süreç tamamlandığında güncellenmelidir.",
        },
      ]}
      title="Kullanım Şartları"
    />
  );
}
