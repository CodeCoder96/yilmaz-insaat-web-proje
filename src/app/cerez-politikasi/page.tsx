import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description: "Yılmaz İnşaat çerez politikası.",
};

export default function CookiePage() {
  return (
    <PolicyPage
      description="Zorunlu, analitik ve pazarlama çerezlerinin kullanıcıya açık biçimde sunulması gerekir."
      sections={[
        {
          title: "Zorunlu çerezler",
          body: "Site güvenliği, form doğrulama ve temel oturum işlevleri için kullanılan çerezlerdir.",
        },
        {
          title: "Analitik çerezler",
          body: "Kullanıcı deneyimini ve dönüşüm performansını ölçmek için kullanılabilir. Production öncesinde çerez tercih paneli planlanmalıdır.",
        },
        {
          title: "Pazarlama çerezleri",
          body: "Reklam ve yeniden pazarlama amaçlı çerezler kullanılıyorsa açık kullanıcı tercihiyle etkinleştirilmelidir.",
        },
      ]}
      title="Çerez Politikası"
    />
  );
}
