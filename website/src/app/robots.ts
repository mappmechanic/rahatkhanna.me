import type { MetadataRoute } from "next";

const siteUrl = "https://rahatkhanna.me";
const isProduction = process.env.VERCEL_ENV === "production";

export default function robots(): MetadataRoute.Robots {
  if (!isProduction) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/design-system",
          "/landing-prototype",
          "/ai-multiverse",
          "/os",
          "/writing",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
