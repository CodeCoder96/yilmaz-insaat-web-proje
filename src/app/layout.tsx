import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MobileCTA } from "@/components/mobile-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yilmazinsaat.com"),
  title: {
    default: "Yılmaz İnşaat | İstanbul Kentsel Dönüşüm ve Müteahhitlik",
    template: "%s | Yılmaz İnşaat",
  },
  description:
    "İstanbul’da kentsel dönüşüm, kat karşılığı inşaat, lüks konut ve ticari yapı projeleri için şeffaf ön değerlendirme ve müteahhitlik çözümleri.",
  openGraph: {
    title: "Yılmaz İnşaat | İstanbul Kentsel Dönüşüm ve Müteahhitlik",
    description:
      "İstanbul’da güvenli, yaşanabilir ve değerli yapılar geliştiren müteahhitlik firması.",
    url: "https://www.yilmazinsaat.com",
    siteName: "Yılmaz İnşaat",
    locale: "tr_TR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#172033",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileCTA />
      </body>
    </html>
  );
}
