import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/menu",
    "/about",
    "/events",
    "/gallery",
    "/contact",
    "/reservations",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/events" || route === "/menu" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/reservations" || route === "/menu" ? 0.9 : 0.8,
  }));
}
