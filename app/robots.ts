import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/llms.txt", "/privacy", "/terms", "/data-deletion"],
        disallow: ["/dashboard", "/api/", "/login", "/r/"],
      },
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "PerplexityBot",
          "Google-Extended",
          "ClaudeBot",
          "Applebot-Extended",
        ],
        allow: ["/", "/llms.txt"],
        disallow: ["/dashboard", "/api/", "/login", "/r/"],
      },
    ],
    sitemap: "https://autodmx.netlify.app/sitemap.xml",
    host: "https://autodmx.netlify.app",
  };
}
