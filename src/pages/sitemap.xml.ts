import type { APIRoute } from 'astro';
import { getAllPosts } from '../utils/getPosts';
import { escapeXml } from '../utils/xml';

export const GET: APIRoute = ({site}) => {
  const paths = ["/", "/about/", "/blog/", "/links/", "/qr/", "/speaker/",
    ...getAllPosts().map(post => post.href)];
  const urls = paths.map(path => `<url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("\n")}</urlset>`);
};
