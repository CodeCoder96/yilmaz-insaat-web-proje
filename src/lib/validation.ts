import { z } from "zod";

export const leadSchema = z.object({
  formType: z.enum(["quick", "urban", "land"]),
  fullName: z.string().min(3, "Ad soyad en az 3 karakter olmalıdır."),
  phone: z.string().min(10, "Telefon numarası zorunludur."),
  email: z.string().email("Geçerli bir e-posta girin.").optional().or(z.literal("")),
  district: z.string().min(2, "İlçe zorunludur."),
  neighborhood: z.string().optional(),
  projectType: z.string().min(2, "Proje tipi zorunludur."),
  buildingAge: z.string().optional(),
  floorCount: z.string().optional(),
  unitCount: z.string().optional(),
  landArea: z.string().optional(),
  ownerCount: z.string().optional(),
  riskReport: z.string().optional(),
  zoningInfo: z.string().optional(),
  parcelInfo: z.string().optional(),
  businessModel: z.string().optional(),
  message: z.string().min(5, "Mesaj en az 5 karakter olmalıdır."),
  kvkkConsent: z.literal("on", {
    error: "KVKK onayı zorunludur.",
  }),
  marketingConsent: z.string().optional(),
  sourcePage: z.string().optional(),
  honeypot: z.string().max(0).optional(),
});

export type LeadPayload = z.infer<typeof leadSchema>;
