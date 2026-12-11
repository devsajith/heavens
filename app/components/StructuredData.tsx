interface FaqItem {
  q: string;
  a: string;
}

interface StructuredDataProps {
  faqs: readonly FaqItem[];
}

const BASE_URL = "https://heavensmunnar.com";

export default function StructuredData({ faqs }: StructuredDataProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: BASE_URL,
        name: "Heavens Munnar Holiday Resort",
        description:
          "Rooms, 4x4 off-road jeep safaris, swimming pool, campfires, and curated Munnar sightseeing packages in Valara, Adimali, Kerala.",
        inLanguage: "en-IN",
      },
      {
        "@type": "Resort",
        "@id": `${BASE_URL}/#resort`,
        name: "Heavens Munnar Holiday Resort",
        url: BASE_URL,
        logo: `${BASE_URL}/logo.jpg`,
        image: [
          `${BASE_URL}/og-image.jpg`,
          `${BASE_URL}/galary/jeep.webp`,
          `${BASE_URL}/room/room.webp`,
          `${BASE_URL}/room/pool.webp`,
        ],
        description:
          "Experience serene nature stays at Heavens Munnar Holiday Resort, Valara, Adimali, Kerala. Comfortable room accommodations, 4x4 off-road jeep safaris, swimming pool, campfires, and curated sightseeing tours to Valara & Cheeyappara waterfalls.",
        telephone: ["+91-7902832575", "+91-8606392143"],
        priceRange: "₹500 - ₹4500",
        checkinTime: "13:00",
        checkoutTime: "11:00",
        hasMap: "https://maps.app.goo.gl/fevh6C9LK8ZTJeeF7",
        sameAs: ["https://instagram.com/heavensmunnar"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Near Jacobite Church, Valara, Highway 85",
          addressLocality: "Adimali",
          addressRegion: "Kerala",
          postalCode: "685561",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 10.0389225,
          longitude: 76.8456546,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Swimming Pool", value: true },
          { "@type": "LocationFeatureSpecification", name: "Evening Campfire", value: true },
          { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
          { "@type": "LocationFeatureSpecification", name: "24/7 Hot Water", value: true },
          { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
          { "@type": "LocationFeatureSpecification", name: "4x4 Jeep Safari & Sightseeing Desk", value: true },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${BASE_URL}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
