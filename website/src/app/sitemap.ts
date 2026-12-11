import type { MetadataRoute } from "next";

const siteUrl = "https://rahatkhanna.me";

const launchRoutes = [
  "/",
  "/about",
  "/agentic-ux",
  "/north-star",
  "/recognition",
  "/speaking",
  "/mentoring",
  "/contact",
  "/projects",
];

const launchDate = new Date("2026-12-15T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return launchRoutes.map((route) => ({
    url: `${siteUrl}${route === "/" ? "" : route}`,
    lastModified: launchDate,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/speaking" ? 0.9 : 0.8,
  }));
}
