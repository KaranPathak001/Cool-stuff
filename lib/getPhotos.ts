import fs from "fs";
import path from "path";

const VALID_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"];

/**
 * Reads every image inside /public/photos at request time (server component only).
 * Drop new photos into that folder and they appear in the gallery automatically —
 * no code changes, no manifest to update.
 */
export function getPhotos(): string[] {
  const photosDir = path.join(process.cwd(), "public", "photos");

  try {
    const files = fs.readdirSync(photosDir);
    return files
      .filter((file) => VALID_EXTENSIONS.includes(path.extname(file).toLowerCase()))
      .filter((file) => !file.startsWith("."))
      .sort()
      .map((file) => `/photos/${file}`);
  } catch {
    return [];
  }
}
