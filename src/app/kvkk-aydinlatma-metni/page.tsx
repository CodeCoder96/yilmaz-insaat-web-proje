import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "Yılmaz İnşaat KVKK aydınlatma metni.",
};

export default function KvkkPage() {
  return (
    <PolicyPage
      description="Kişisel verilerin hangi amaçlarla işlendiğini ve başvuru formlarında nasıl kullanıldığını açıklayan bilgilendirme."
      sections={[
        {
          title: "Veri sorumlusu",
          body: "Bu metin, web sitesi üzerinden toplanan iletişim ve ön değerlendirme başvurularına ilişkin genel bilgilendirme amacıyla hazırlanmıştır. Production öncesinde şirket bilgileri hukuk danışmanı tarafından netleştirilmelidir.",
        },
        {
          title: "İşlenen veriler",
          body: "Ad soyad, telefon, e-posta, ilçe, mahalle, proje bilgileri, mesaj ve isteğe bağlı dosya bilgileri işlenebilir.",
        },
        {
          title: "İşleme amacı",
          body: "Veriler başvurunun değerlendirilmesi, iletişim kurulması, teklif sürecinin planlanması ve kayıtların mevzuata uygun yönetilmesi amacıyla işlenir.",
        },
        {
          title: "Haklarınız",
          body: "KVKK kapsamındaki haklarınız için şirketin resmi iletişim kanalları üzerinden başvuru yapabilirsiniz. Bu sayfa hukuki danışmanlık niteliğinde değildir.",
        },
      ]}
      title="KVKK Aydınlatma Metni"
    />
  );
}
