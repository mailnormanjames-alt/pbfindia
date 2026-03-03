import { MetadataRoute } from "next";

const BASE_URL = "https://pbfindia.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/teachings",
    "/programs",
    "/research",
    "/publications",
    "/events",
    "/collaborations",
    "/donate",
    "/announcement",
    "/founders-message",
    "/contact",
    "/legal/disclaimer",
    "/legal/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
