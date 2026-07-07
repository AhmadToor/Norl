import type { Metadata } from "next";

export const siteConfig = {
  name: "Norl",
  tagline: "Free online invoice generator and business tools",
  description:
    "Create professional invoices, quotes, and business documents with Norl’s fast, free, and accessible tools.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://norl.vercel.app",
  defaultImage: "/logo.png"
};

export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.defaultImage,
  type = "website",
  noIndex = false,
  keywords
}: {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  keywords?: string[];
}): Metadata {
  const canonicalPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const canonicalUrl = new URL(canonicalPath, siteConfig.url).toString();

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl
    },
    robots: noIndex
      ? {
          index: false,
          follow: false
        }
      : {
          index: true,
          follow: true
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: image,
          alt: title
        }
      ]
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/logo.png",
      apple: "/logo.png"
    }
  };
}
