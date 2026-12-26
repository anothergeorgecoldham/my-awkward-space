// Keep stable social image URLs while Astro generates responsive variants.
import { readFile } from "node:fs/promises";
import { banners } from "../../../../utils/banners";

export function getStaticPaths() {
  return [...banners.keys()].map(path => ({ params: { file: path.split("/").pop()! } }));
}

export async function GET({ params }: { params: { file: string } }) {
  if (!banners.has("/assets/images/blog/" + params.file)) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(await readFile("src/assets/blog/" + params.file)));
}
