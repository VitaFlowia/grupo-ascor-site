import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { consultingAreas } from "@/lib/consulting";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: site.url, priority: 1.0, changeFrequency: "weekly", lastModified: now },
    { url: `${site.url}/solucoes`, priority: 0.9, changeFrequency: "weekly", lastModified: now },
    { url: `${site.url}/consultoria`, priority: 0.8, changeFrequency: "monthly", lastModified: now },
    { url: `${site.url}/segmentos`, priority: 0.8, changeFrequency: "monthly", lastModified: now },
    { url: `${site.url}/sobre`, priority: 0.7, changeFrequency: "monthly", lastModified: now },
    { url: `${site.url}/casos`, priority: 0.6, changeFrequency: "monthly", lastModified: now },
    { url: `${site.url}/contato`, priority: 0.9, changeFrequency: "yearly", lastModified: now },
    { url: `${site.url}/representacao-nordeste`, priority: 0.7, changeFrequency: "monthly", lastModified: now },
  ];

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${site.url}/solucoes/${p.slug}`,
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: now,
  }));

  const maquinasPage: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/solucoes/maquinas-equipamentos`,
      priority: 0.9,
      changeFrequency: "monthly",
      lastModified: now,
    },
  ];

  const consultingPages: MetadataRoute.Sitemap = consultingAreas.map((c) => ({
    url: `${site.url}/consultoria/${c.slug}`,
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: now,
  }));

  return [...staticPages, ...productPages, ...maquinasPage, ...consultingPages];
}
