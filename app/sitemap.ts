import type { MetadataRoute } from "next";

const BASE_URL = "https://heavensmunnar.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-11T00:00:00.000Z");

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${BASE_URL}/og-image.jpg`,
        `${BASE_URL}/galary/jeep.webp`,
        `${BASE_URL}/room/room.webp`,
        `${BASE_URL}/room/pool.webp`,
      ],
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date("2026-10-31T00:00:00.000Z"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date("2026-10-31T00:00:00.000Z"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
