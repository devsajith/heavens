const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const DIRECTORIES = [
  'public/explore',
  'public/activities',
  'public/galary',
  'public/room',
  'public'
];

async function optimizeFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.webp', '.jpg', '.jpeg', '.png'].includes(ext)) return;

  const originalBuffer = fs.readFileSync(filePath);
  const originalSize = originalBuffer.length;

  if (originalSize < 120 * 1024) return; // Skip already small files

  try {
    let maxDimension = 1600;
    if (filePath.includes('galary') || filePath.includes('room')) {
      maxDimension = 1400;
    }

    let pipeline = sharp(originalBuffer).resize({
      width: maxDimension,
      height: maxDimension,
      fit: 'inside',
      withoutEnlargement: true
    });

    if (ext === '.webp') {
      pipeline = pipeline.webp({ quality: 80, effort: 4 });
    } else if (ext === '.jpg' || ext === '.jpeg') {
      pipeline = pipeline.jpeg({ quality: 80, mozjpeg: true });
    } else if (ext === '.png') {
      pipeline = pipeline.png({ quality: 80, compressionLevel: 8 });
    }

    const outBuffer = await pipeline.toBuffer();
    if (outBuffer.length < originalSize) {
      fs.writeFileSync(filePath, outBuffer);
      const savedPercent = (((originalSize - outBuffer.length) / originalSize) * 100).toFixed(1);
      console.log(`Optimized ${path.basename(filePath)}: ${(originalSize / 1024).toFixed(0)}KB -> ${(outBuffer.length / 1024).toFixed(0)}KB (-${savedPercent}%)`);
    }
  } catch (err) {
    console.error(`Error optimizing ${filePath}:`, err.message);
  }
}

async function run() {
  console.log('Optimizing images via in-memory buffer...');
  for (const dir of DIRECTORIES) {
    if (!fs.existsSync(dir)) continue;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile()) {
        const fullPath = path.join(dir, entry.name);
        await optimizeFile(fullPath);
      }
    }
  }
  console.log('Finished optimization!');
}

run();
