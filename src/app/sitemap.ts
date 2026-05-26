import type { MetadataRoute } from "next";
import { blogPosts, districts, projects, services } from "@/lib/data";

const baseUrl = "https://www.yilmazinsaat.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/kurumsal",
    "/kentsel-donusum",
    "/projeler",
    "/hizmetler",
    "/surec",
    "/blog",
    "/iletisim",
    "/teklif-al",
    "/kvkk-aydinlatma-metni",
    "/acik-riza-metni",
    "/gizlilik-politikasi",
    "/cerez-politikasi",
    "/kullanim-sartlari",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${baseUrl}/hizmetler/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...projects.map((project) => ({
      url: `${baseUrl}/projeler/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...districts.map((district) => ({
      url: `${baseUrl}/kentsel-donusum/${district.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.82,
    })),
  ];
}
