import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteConfig.url + "/", lastModified, changeFrequency: "weekly", priority: 1 },
    { url: siteConfig.url + "/features", lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: siteConfig.url + "/solutions", lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: siteConfig.url + "/integrations", lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: siteConfig.url + "/shipping-calculator", lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: siteConfig.url + "/pricing", lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: siteConfig.url + "/about", lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: siteConfig.url + "/contact", lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: siteConfig.url + "/docs", lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}
