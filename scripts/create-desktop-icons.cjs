const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

async function main() {
  const pngToIco = (await import("png-to-ico")).default;
  const root = path.resolve(__dirname, "..");
  const output = path.join(root, ".build", "desktop-icons");
  const source = path.join(root, "assets", "VallkillerIcon.svg");
  const png = path.join(output, "icon.png");

  await fs.mkdir(output, { recursive: true });
  await sharp(source).resize(1024, 1024).png().toFile(png);

  const icoSources = [];
  for (const size of [16, 24, 32, 48, 64, 128, 256]) {
    const resized = await sharp(source).resize(size, size).png().toBuffer();
    const resizedPath = path.join(output, `icon-${size}.png`);
    await fs.writeFile(resizedPath, resized);
    icoSources.push(resizedPath);
  }

  await fs.writeFile(path.join(output, "icon.ico"), await pngToIco(icoSources));
}

main().catch((error) => {
  console.error("Failed to generate Windows and Linux icons:", error);
  process.exitCode = 1;
});
