import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Açık Rıza Metni",
  description: "Yılmaz İnşaat açık rıza metni.",
};

export default function ConsentPage() {
  return (
    <PolicyPage
      description="Formlarda açık rıza ve iletişim izni ayrı ayrı ele alınmalıdır."
      sections={[
        {
          title: "Açık rıza kapsamı",
          body: "Ön değerlendirme ve iletişim amacı dışında özel bir veri işleme faaliyeti gerekirse kullanıcıdan ayrıca açık rıza alınmalıdır.",
        },
        {
          title: "İletişim izni",
          body: "Telefon, SMS, e-posta veya WhatsApp üzerinden ticari iletişim kurulması ayrı bir onay kutusuyla alınır ve zorunlu tutulmaz.",
        },
        {
          title: "Geri alma",
          body: "Kullanıcı, verdiği iletişim iznini makul yöntemlerle geri alabilmelidir. Production sürecinde operasyonel prosedür tanımlanmalıdır.",
        },
      ]}
      title="Açık Rıza Metni"
    />
  );
}
