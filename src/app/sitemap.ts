import type { MetadataRoute } from "next";
import { getPublicPandits, getPublicPoojas } from "@/lib/public-data";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [poojas, pandits] = await Promise.all([
    getPublicPoojas(),
    getPublicPandits(),
  ]);

  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/poojas`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/pandits`, changeFrequency: "weekly", priority: 0.8 },
    ...poojas.map((pooja) => ({
      url: `${SITE_URL}/poojas/${encodeURIComponent(pooja.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...pandits
      .filter((pandit) => pandit.available)
      .map((pandit) => ({
        url: `${SITE_URL}/pandits/${encodeURIComponent(pandit.id)}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
  ];
}
