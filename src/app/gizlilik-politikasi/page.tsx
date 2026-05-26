import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "Yılmaz İnşaat web sitesi gizlilik politikası.",
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      description="Web sitesinde toplanan bilgiler, başvuru formları ve iletişim kanallarına ilişkin gizlilik yaklaşımı."
      sections={[
        {
          title: "Toplanan bilgiler",
          body: "Formlar aracılığıyla paylaşılan iletişim, lokasyon ve proje bilgileri başvuruyu değerlendirmek için alınır.",
        },
        {
          title: "Paylaşım",
          body: "Veriler, yasal zorunluluklar ve hizmetin yürütülmesi için gerekli teknik sağlayıcılar dışında üçüncü kişilerle paylaşılmamalıdır.",
        },
        {
          title: "Güvenlik",
          body: "HTTPS, erişim yetkileri, dosya yükleme kontrolleri, rate limit ve düzenli backup gibi teknik önlemler uygulanmalıdır.",
        },
      ]}
      title="Gizlilik Politikası"
    />
  );
}
