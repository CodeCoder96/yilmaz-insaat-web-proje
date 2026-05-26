import { NextRequest, NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const buckets = new Map<string, { count: number; resetAt: number }>();

const allowedMimeTypes = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Çok fazla deneme yapıldı. Lütfen kısa süre sonra tekrar deneyin." },
      { status: 429 },
    );
  }

  const formData = await request.formData();
  const file = formData.get("attachment");

  if (file instanceof File && file.size > 0) {
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "Dosya boyutu 10 MB sınırını aşıyor." }, { status: 400 });
    }

    if (!allowedMimeTypes.has(file.type)) {
      return NextResponse.json({ error: "Dosya türü desteklenmiyor." }, { status: 400 });
    }
  }

  const payload = Object.fromEntries(formData.entries());
  const parsed = leadSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Form bilgileri doğrulanamadı.", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const lead = {
    ...parsed.data,
    hasFile: file instanceof File && file.size > 0,
    fileMeta:
      file instanceof File && file.size > 0
        ? {
            name: file.name,
            type: file.type,
            size: file.size,
          }
        : null,
    createdAt: new Date().toISOString(),
    status: "Yeni",
    leadScore: scoreLead(parsed.data),
  };

  if (process.env.LEAD_WEBHOOK_URL) {
    await fetch(process.env.LEAD_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.LEAD_WEBHOOK_SECRET
          ? { authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify(lead),
    });
  }

  return NextResponse.json({
    ok: true,
    referenceId: crypto.randomUUID(),
    status: "Yeni",
  });
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const bucket = buckets.get(ip);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  bucket.count += 1;
  buckets.set(ip, bucket);
  return bucket.count > MAX_REQUESTS;
}

function scoreLead(payload: { phone: string; district: string; projectType: string; message: string }) {
  let score = 20;
  if (payload.phone) score += 20;
  if (payload.district) score += 20;
  if (payload.projectType) score += 15;
  if (payload.message.length > 40) score += 15;
  return Math.min(score, 100);
}
