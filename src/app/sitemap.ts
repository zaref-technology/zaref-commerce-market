import type { MetadataRoute } from "next";
import { legalPages, legalReady } from "@/config/legal";
import { pagePaths } from "@/config/pages";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // A rebuild is not a change to every page. Omit lastModified until real edit dates are available.
  const paths: string[] = [...pagePaths, ...(legalReady ? Object.keys(legalPages) : [])];
  return paths.map((path) => ({ url: siteConfig.url + path }));
}
