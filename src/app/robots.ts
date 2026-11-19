import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Public discovery policy.
 * Search/retrieval bots and major AI assistants are allowed to crawl public pages.
 * Do not add private merchant application paths to this marketing-site policy.
 */
export default function robots(): MetadataRoute.Robots {
  const allowedAgents = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "Bytespider",
    "Amazonbot",
    "CCBot",
  ];

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...allowedAgents.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: siteConfig.url + "/sitemap.xml",
    host: siteConfig.url,
  };
}
