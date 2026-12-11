import type { Metadata } from "next";

export const SITE_URL = "https://heavensmunnar.com";
export const SITE_NAME = "Heavens Munnar Holiday Resort";

export const OG_LOGO_IMAGE = {
  url: `${SITE_URL}/og-logo.jpg`,
  secureUrl: `${SITE_URL}/og-logo.jpg`,
  width: 600,
  height: 600,
  alt: `${SITE_NAME} Logo`,
  type: "image/jpeg",
};

/**
 * Builds consistent Open Graph metadata with the square resort logo for WhatsApp and social previews.
 */
export function buildOpenGraph(
  title: string,
  description: string,
  path = ""
): NonNullable<Metadata["openGraph"]> {
  return {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}${path}`,
    siteName: SITE_NAME,
    title,
    description,
    images: [OG_LOGO_IMAGE],
  };
}
