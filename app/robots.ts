import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://heavensmunnar.com/sitemap.xml",
    host: "https://heavensmunnar.com",
  };
}
