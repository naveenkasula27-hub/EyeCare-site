// Maps bare filenames (e.g. "surgery-1.jpg") to their built asset URL,
// so data/site.js can reference images by name without manual imports.
import placeholders from "./placeholders.js";

const modules = import.meta.glob("./*.webp", { eager: true, query: "?url", import: "default" });

const images = {};
for (const path in modules) {
  const filename = path.replace("./", "");
  images[filename] = modules[path];
}

export function img(filename) {
  return images[filename];
}

export function blurPlaceholder(filename) {
  return placeholders[filename];
}

export default images;
