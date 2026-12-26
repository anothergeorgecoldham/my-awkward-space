import type { APIRoute } from 'astro';
import { getAllPosts } from '../utils/getPosts';
import { escapeXml } from '../utils/xml';

export const GET: APIRoute = ({site}) => {
  const items = getAllPosts().map(post => {
    const url = escapeXml(new URL(post.href, site).href);
    return `<item>
      <title>${escapeXml(post.title)}</title>
      <description>${escapeXml(post.description || "")}</description>
      <link>${url}</link><guid>${url}</guid>
      <pubDate>${new Date(post.date.slice(0, 10) + "T00:00:00+08:00").toUTCString()}</pubDate>
    </item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>My Awkward Space — George Coldham</title>
  <link>${new URL("/blog/", site)}</link>
  <description>Practical writing on security, identity and AI.</description>
  <language>en-AU</language>
  ${items.join("\n")}
</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
