import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Heavens Munnar Holiday Resort",
    short_name: "Heavens Munnar",
    description:
      "Serene nature stays, 4x4 off-road jeep safaris, swimming pool, campfires, and curated sightseeing tours near Valara & Cheeyappara waterfalls, Munnar.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#16241c",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
