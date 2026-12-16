import fs from "node:fs";
import path from "node:path";
import WoodsMenu from "./WoodsMenu";

/**
 * Menu photos
 * - Put a photo in /public/menu named after the item id, e.g. /public/menu/matcha-latte.jpg
 *   (.jpg, .jpeg, .png or .webp). It replaces the trial photo for that item on the next deploy.
 * - Items without their own photo show /public/menu/placeholder.jpg.
 * - The full list of file names is in /public/menu/PHOTO-NAMES.md.
 */
function readMenuPhotos(): Record<string, string> {
  const dir = path.join(process.cwd(), "public", "menu");
  const photos: Record<string, string> = {};
  try {
    for (const file of fs.readdirSync(dir)) {
      const match = file.match(/^(.+)\.(jpe?g|png|webp)$/i);
      if (match && match[1] !== "placeholder") photos[match[1]] = `/menu/${file}`;
    }
  } catch {
    // no photos folder: every item uses the placeholder
  }
  return photos;
}

export default function MenuPage() {
  return <WoodsMenu photos={readMenuPhotos()} />;
}
