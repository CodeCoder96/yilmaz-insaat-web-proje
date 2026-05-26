"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Upload } from "lucide-react";
import { leadSchema, type LeadPayload } from "@/lib/validation";
import { districts } from "@/lib/data";
import { cn } from "@/lib/utils";

type LeadFormProps = {
  type?: "quick" | "urban" | "land";
  title?: string;
  defaultDistrict?: string;
  className?: string;
};

const projectTypes = [
  "Kentsel dönüşüm",
  "Kat karşılığı inşaat",
  "Arsa karşılığı inşaat",
  "Lüks konut",
  "Ticari yapı",
  "Anahtar teslim",
];

export function LeadForm({ type = "urban", title, defaultDistrict, className }: LeadFormProps) {
  const pathname = usePathname();
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const formDefaults = useMemo(
    () => ({
      formType: type,
      fullName: "",
      phone: "",
      email: "",
      district: defaultDistrict || "",
      neighborhood: "",
      projectType: type === "land" ? "Kat karşılığı inşaat" : "Kentsel dönüşüm",
      buildingAge: "",
      floorCount: "",
      unitCount: "",
      landArea: "",
      ownerCount: "",
      riskReport: "",
      zoningInfo: "",
      parcelInfo: "",
      businessModel: "",
      message: "",
      kvkkConsent: undefined,
      marketingConsent: "",
      sourcePage: pathname,
      honeypot: "",
    }),
    [defaultDistrict, pathname, type],
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LeadPayload>({
    resolver: zodResolver(leadSchema),
    defaultValues: formDefaults,
  });

  async function onSubmit(values: LeadPayload, event?: React.BaseSyntheticEvent) {
    const formElement = event?.target as HTMLFormElement | undefined;
    const formData = new FormData(formElement);
    formData.set("sourcePage", pathname);
    formData.set("formType", values.formType);

    const response = await fetch("/api/leads", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      setStatus("error");
      setMessage("Başvuru gönderilemedi. Lütfen bilgileri kontrol edip tekrar deneyin.");
      return;
    }

    setStatus("success");
    setMessage("Başvurunuz alındı. Ekibimiz ön değerlendirme için sizinle iletişime geçecektir.");
    reset(formDefaults);
  }

  const isQuick = type === "quick";
  const isLand = type === "land";
  const isUrban = type === "urban";

  return (
    <form
      className={cn(
        "rounded-[8px] border border-brand-border bg-white p-6 shadow-[0_24px_80px_rgba(23,32,51,0.09)] md:p-8",
        className,
      )}
      encType="multipart/form-data"
      onSubmit={handleSubmit(onSubmit)}
    >
      <input type="hidden" value={type} {...register("formType")} />
      <input type="hidden" value={pathname} {...register("sourcePage")} />
      <div aria-hidden="true" className="hidden">
        <label>
          Web sitesi
          <input tabIndex={-1} {...register("honeypot")} />
        </label>
      </div>

      <div className="mb-6">
        <h2 className="font-serif text-[28px] font-semibold leading-[1.15] text-brand-navy">
          {title ||
            (isLand
              ? "Arsanız veya projeniz için teklif alın."
              : isQuick
                ? "Sizinle iletişime geçelim."
                : "Binanız veya arsanız için ön değerlendirme alın.")}
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-brand-muted">
          Bilgileriniz ön değerlendirme amacıyla alınır. KVKK onayı olmadan form
          gönderilemez.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Ad Soyad" error={errors.fullName?.message}>
          <input className="form-input" autoComplete="name" {...register("fullName")} />
        </Field>
        <Field label="Telefon" error={errors.phone?.message}>
          <input className="form-input" autoComplete="tel" inputMode="tel" {...register("phone")} />
        </Field>

        {!isQuick ? (
          <Field label="E-posta" error={errors.email?.message}>
            <input className="form-input" autoComplete="email" type="email" {...register("email")} />
          </Field>
        ) : null}

        <Field label="İlçe" error={errors.district?.message}>
          <select className="form-input" {...register("district")}>
            <option value="">İlçe seçin</option>
            {districts.map((district) => (
              <option key={district.slug} value={district.name}>
                {district.name}
              </option>
            ))}
          </select>
        </Field>

        {!isQuick ? (
          <Field label="Mahalle">
            <input className="form-input" {...register("neighborhood")} />
          </Field>
        ) : null}

        <Field label="Proje tipi" error={errors.projectType?.message}>
          <select className="form-input" {...register("projectType")}>
            {projectTypes.map((projectType) => (
              <option key={projectType} value={projectType}>
                {projectType}
              </option>
            ))}
          </select>
        </Field>

        {isUrban ? (
          <>
            <Field label="Bina yaşı">
              <input className="form-input" inputMode="numeric" {...register("buildingAge")} />
            </Field>
            <Field label="Kat sayısı">
              <input className="form-input" inputMode="numeric" {...register("floorCount")} />
            </Field>
            <Field label="Bağımsız bölüm sayısı">
              <input className="form-input" inputMode="numeric" {...register("unitCount")} />
            </Field>
            <Field label="Arsa alanı">
              <input className="form-input" placeholder="m²" {...register("landArea")} />
            </Field>
            <Field label="Malik sayısı">
              <input className="form-input" inputMode="numeric" {...register("ownerCount")} />
            </Field>
            <Field label="Riskli yapı tespiti var mı?">
              <select className="form-input" {...register("riskReport")}>
                <option value="">Seçiniz</option>
                <option value="var">Var</option>
                <option value="yok">Yok</option>
                <option value="bilmiyorum">Bilmiyorum</option>
              </select>
            </Field>
            <Field label="Mevcut imar bilgisi var mı?">
              <select className="form-input" {...register("zoningInfo")}>
                <option value="">Seçiniz</option>
                <option value="var">Var</option>
                <option value="yok">Yok</option>
                <option value="bilmiyorum">Bilmiyorum</option>
              </select>
            </Field>
          </>
        ) : null}

        {isLand ? (
          <>
            <Field label="Ada / parsel">
              <input className="form-input" {...register("parcelInfo")} />
            </Field>
            <Field label="Beklenen iş modeli">
              <select className="form-input" {...register("businessModel")}>
                <option value="">Seçiniz</option>
                <option value="kat-karsiligi">Kat karşılığı</option>
                <option value="hasilat-paylasimi">Hasılat paylaşımı</option>
                <option value="satis">Satış</option>
                <option value="kararsiz">Kararsızım</option>
              </select>
            </Field>
            <Field label="İmar durumu">
              <input className="form-input" {...register("zoningInfo")} />
            </Field>
          </>
        ) : null}
      </div>

      <div className="mt-4">
        <Field label="Mesaj" error={errors.message?.message}>
          <textarea className="form-input min-h-32 resize-y" {...register("message")} />
        </Field>
      </div>

      {!isQuick ? (
        <div className="mt-4 rounded-[8px] border border-dashed border-brand-border bg-brand-stone/30 p-4">
          <label className="flex cursor-pointer flex-col gap-2 text-[14px] font-semibold text-brand-navy">
            <span className="flex items-center gap-2">
              <Upload aria-hidden="true" size={18} />
              Dosya yükleme
            </span>
            <span className="text-[13px] font-normal leading-6 text-brand-muted">
              Tapu, imar durumu, fotoğraf veya mevcut belge yükleyebilirsiniz. PDF, JPG, PNG veya
              WEBP; maksimum 10 MB.
            </span>
            <input
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              className="mt-2 text-[13px]"
              name="attachment"
              type="file"
            />
          </label>
        </div>
      ) : null}

      <div className="mt-5 grid gap-3">
        <Checkbox error={errors.kvkkConsent?.message}>
          <input className="mt-1" type="checkbox" {...register("kvkkConsent")} />
          <span>
            KVKK Aydınlatma Metni’ni okudum, kişisel verilerimin ön değerlendirme amacıyla
            işlenmesini kabul ediyorum.
          </span>
        </Checkbox>
        <Checkbox>
          <input className="mt-1" type="checkbox" value="on" {...register("marketingConsent")} />
          <span>Telefon, SMS, e-posta veya WhatsApp üzerinden iletişim kurulmasına izin veriyorum.</span>
        </Checkbox>
      </div>

      {message ? (
        <div
          className={cn(
            "mt-5 rounded-[8px] px-4 py-3 text-[14px] leading-6",
            status === "success"
              ? "bg-brand-success/10 text-brand-success"
              : "bg-brand-error/10 text-brand-error",
          )}
          role="status"
        >
          <span className="inline-flex items-start gap-2">
            {status === "success" ? <CheckCircle2 aria-hidden="true" size={18} /> : null}
            {message}
          </span>
        </div>
      ) : null}

      <button
        className="focus-ring mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-brand-accent px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#a37a3d] disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? <Loader2 aria-hidden="true" className="animate-spin" size={18} /> : null}
        Ön Değerlendirme Gönder
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-[14px] font-semibold text-brand-navy">
      {label}
      {children}
      {error ? <span className="text-[12px] font-medium text-brand-error">{error}</span> : null}
    </label>
  );
}

function Checkbox({
  error,
  children,
}: {
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex gap-3 text-[13px] leading-6 text-brand-muted">
      {children}
      {error ? <span className="sr-only">{error}</span> : null}
    </label>
  );
}
