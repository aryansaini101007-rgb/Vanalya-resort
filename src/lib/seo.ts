import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageSeoInput {
  path: string;
  title: string;
  description: string;
  imagePath: string;
  imageAlt: string;
}

/**
 * Generates consistent, exact client-approved metadata for every public page:
 * absolute title (bypassing global template), meta description, canonical URL,
 * Open Graph tags, and X/Twitter card tags using absolute image URLs.
 */
export function buildPageMetadata({
  path,
  title,
  description,
  imagePath,
  imageAlt,
}: PageSeoInput): Metadata {
  const canonicalUrl =
    path === "/"
      ? siteConfig.deployment.siteUrl
      : `${siteConfig.deployment.siteUrl}${path}`;
  const absoluteImageUrl = `${siteConfig.deployment.siteUrl}${imagePath}`;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: siteConfig.brand.fullName,
      title,
      description,
      images: [
        {
          url: absoluteImageUrl,
          width: 1920,
          height: 1440,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImageUrl],
    },
  };
}
