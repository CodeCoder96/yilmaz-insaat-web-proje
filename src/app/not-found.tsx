import Link from "next/link";
import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60svh] flex-col items-start justify-center py-20">
      <p className="text-[15px] font-semibold text-brand-accent">404</p>
      <h1 className="mt-3 font-serif text-[42px] font-semibold leading-[1.1] text-brand-navy">
        Aradığınız sayfa bulunamadı.
      </h1>
      <p className="mt-4 max-w-xl text-[17px] leading-8 text-brand-muted">
        Sayfa taşınmış, yayından kaldırılmış veya bağlantı hatalı olabilir. Ana sayfaya dönebilir
        ya da teklif formunu kullanabilirsiniz.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Ana Sayfa</ButtonLink>
        <Link
          className="focus-ring inline-flex min-h-12 items-center justify-center rounded-[6px] border border-brand-border bg-white px-5 py-3 text-[15px] font-semibold text-brand-navy"
          href="/teklif-al"
        >
          Teklif Al
        </Link>
      </div>
    </section>
  );
}
