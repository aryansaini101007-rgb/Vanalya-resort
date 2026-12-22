import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const sitemap = `${siteConfig.deployment.siteUrl}/sitemap.xml`;

  if (!siteConfig.deployment.isIndexable) {
    return {
      sitemap,
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap,
  };
}
