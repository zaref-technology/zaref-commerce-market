import type { MetadataRoute } from "next";
import { legalPages, legalReady } from "@/config/legal";
import { pagePaths } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { posts } from "@/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  // A rebuild is not a change to every page. Omit lastModified until real edit dates are available.
  const paths: string[] = [...pagePaths, ...(legalReady ? Object.keys(legalPages) : [])];
  return [
    ...paths.map((path) => ({ url: siteConfig.url + path })),
    ...posts.map((post) => ({ url: `${siteConfig.url}/blog/${post.slug}`, lastModified: post.date })),
  ];
}
