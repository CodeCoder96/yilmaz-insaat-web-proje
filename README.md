# Yılmaz İnşaat Web Projesi

İstanbul odaklı müteahhitlik, kentsel dönüşüm, kat karşılığı inşaat, lüks konut ve ticari yapı lead toplama sitesi.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod
- Lucide icons

## Komutlar

```bash
npm run dev
npm run lint
npm run build
```

Yerel geliştirme adresi:

```bash
http://localhost:3000
```

## Ana Özellikler

- Ana sayfa, kurumsal, kentsel dönüşüm, projeler, hizmetler, süreç, blog, iletişim ve teklif sayfaları
- 12 ilçe için SEO odaklı landing page sistemi
- Proje ve blog detay sayfaları için statik route üretimi
- Kentsel dönüşüm, arsa/proje ve hızlı iletişim formları
- Server-side Zod validation, honeypot, rate limit ve dosya türü/boyut kontrolü
- Sitemap, robots, 404 ve yasal/uyum sayfaları
- Mobil sticky Ara / WhatsApp / Teklif Al CTA’ları

## CRM Entegrasyonu

Formlar `POST /api/leads` endpoint’ine gider. Gerçek CRM veya webhook bağlantısı için:

```bash
LEAD_WEBHOOK_URL=
LEAD_WEBHOOK_SECRET=
```

tanımlanabilir.

## Doğrulama

Son doğrulamada şu komutlar başarılı çalıştırıldı:

```bash
npm run lint
npm run build
```

Ayrıca form API’si yerel `POST /api/leads` isteğiyle test edildi.
