import type { ImageMetadata } from "astro";

const sources = import.meta.glob<{default:ImageMetadata}>("../assets/blog/*.{webp,png,jpg}", { eager:true });
export const banners = new Map(Object.entries(sources).map(([path, image]) =>
  ["/assets/images/blog/" + path.split("/").pop(), image.default] as const
));
