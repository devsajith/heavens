const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function generateSocialCard() {
  const width = 1200;
  const height = 630;

  // SVG overlay for text & branding
  const svgOverlay = Buffer.from(`
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0f1913" stop-opacity="0.94"/>
          <stop offset="45%" stop-color="#16241c" stop-opacity="0.86"/>
          <stop offset="100%" stop-color="#080e0a" stop-opacity="0.95"/>
        </linearGradient>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#e08e5e"/>
          <stop offset="100%" stop-color="#ffb400"/>
        </linearGradient>
      </defs>

      <!-- Gradient overlay -->
      <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>

      <!-- Accent Top Border -->
      <rect x="0" y="0" width="${width}" height="6" fill="url(#goldGrad)"/>

      <!-- Inner Border / Framing -->
      <rect x="36" y="36" width="${width - 72}" height="${height - 72}" rx="24" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>

      <!-- Top Badge -->
      <g transform="translate(68, 76)">
        <rect width="270" height="34" rx="17" fill="rgba(224, 142, 94, 0.18)" stroke="rgba(224, 142, 94, 0.5)" stroke-width="1"/>
        <text x="135" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#ffb400" text-anchor="middle" letter-spacing="2">
          ★ MUNNAR HOLIDAY RESORT
        </text>
      </g>

      <!-- Main Heading -->
      <text x="68" y="195" font-family="system-ui, -apple-system, sans-serif" font-size="64" font-weight="900" fill="#ffffff" letter-spacing="-1.5">
        HEAVENS MUNNAR
      </text>

      <!-- Tagline -->
      <text x="68" y="246" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="600" fill="#e08e5e" letter-spacing="0.5">
        Scenic Valley Stays, 4x4 Off-Road Jeep Safari &amp; Sightseeing Tours
      </text>

      <!-- Description -->
      <text x="68" y="295" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="400" fill="#d1d5db" max-width="800">
        Experience tranquil hill retreat comfort near Valara and Cheeyappara Waterfalls along Highway 85.
      </text>
      <text x="68" y="322" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="400" fill="#9ca3af">
        Offering attached mountain-view rooms, 24/7 hot water, swimming pool, campfires, and guided adventures.
      </text>

      <!-- Feature Badges -->
      <g transform="translate(68, 370)">
        <!-- Pill 1 -->
        <rect x="0" y="0" width="220" height="46" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
        <text x="110" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" fill="#ffffff" text-anchor="middle">
          🛏️ Deluxe Hill Rooms
        </text>

        <!-- Pill 2 -->
        <rect x="236" y="0" width="220" height="46" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
        <text x="346" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" fill="#ffffff" text-anchor="middle">
          🚙 4x4 Jeep Safari
        </text>

        <!-- Pill 3 -->
        <rect x="472" y="0" width="240" height="46" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
        <text x="592" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" fill="#ffffff" text-anchor="middle">
          🌊 Waterfall Excursions
        </text>

        <!-- Pill 4 -->
        <rect x="728" y="0" width="220" height="46" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
        <text x="838" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" fill="#ffffff" text-anchor="middle">
          🏊 Pool &amp; Campfire
        </text>
      </g>

      <!-- Bottom Bar Strip -->
      <g transform="translate(68, 480)">
        <line x1="0" y1="0" x2="${width - 136}" y2="0" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>

        <!-- Location -->
        <text x="0" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#9ca3af">
          📍 Highway 85, Near Valara, Adimali, Munnar, Kerala 685561
        </text>

        <!-- Hotline Phone -->
        <text x="${width - 136}" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#ffb400" text-anchor="end">
          📞 Book: +91 7902832575 / 8606392143
        </text>
      </g>
    </svg>
  `);

  // Resize source image to exactly 1200x630
  const background = await sharp('public/explore/munnar.webp')
    .resize(width, height, { fit: 'cover', position: 'center' })
    .toBuffer();

  // Composite background with svg overlay
  const finalImage = await sharp(background)
    .composite([
      {
        input: svgOverlay,
        top: 0,
        left: 0,
      }
    ]);

  // Output JPG & PNG
  await finalImage.clone().jpeg({ quality: 92 }).toFile('public/og-image.jpg');
  await finalImage.clone().jpeg({ quality: 92 }).toFile('public/twitter-image.jpg');
  await finalImage.clone().png({ quality: 92 }).toFile('public/og-image.png');
  await finalImage.clone().jpeg({ quality: 92 }).toFile('app/opengraph-image.jpg');

  console.log('Social preview images generated successfully!');
}

generateSocialCard().catch(console.error);
