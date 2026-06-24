import sharp from "sharp";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const ICONS_DIR = path.join(process.cwd(), "public", "icons");

const svgIcon = (size) => `
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#7C3AED"/>
      <stop offset="100%" style="stop-color:#FF6FAE"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="url(#bg)"/>
  <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="${size * 0.42}" font-family="Arial, sans-serif">📚</text>
</svg>`;

async function generateIcons() {
  await mkdir(ICONS_DIR, { recursive: true });

  const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

  for (const size of sizes) {
    const buffer = await sharp(Buffer.from(svgIcon(size)))
      .resize(size, size)
      .png()
      .toBuffer();

    await writeFile(path.join(ICONS_DIR, `icon-${size}.png`), buffer);
    console.log(`Generated icon-${size}.png`);
  }

  // Apple touch icon
  const appleBuffer = await sharp(Buffer.from(svgIcon(180)))
    .resize(180, 180)
    .png()
    .toBuffer();
  await writeFile(path.join(ICONS_DIR, "apple-touch-icon.png"), appleBuffer);
  console.log("Generated apple-touch-icon.png");

  // Favicon
  const faviconBuffer = await sharp(Buffer.from(svgIcon(32)))
    .resize(32, 32)
    .png()
    .toBuffer();
  await writeFile(path.join(process.cwd(), "public", "favicon.ico"), faviconBuffer);
  console.log("Generated favicon.ico");
}

generateIcons().catch(console.error);
