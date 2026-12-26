import { calendarDate, publishable } from "./publishing.mjs";
import type { MarkdownInstance } from "astro";

type Metadata = {
  title: string;
  description: string;
  date: string | Date;
  draft: boolean;
  readTime?: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  canonicalURL?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogImage?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  slug?: string;
};

const files = import.meta.glob<MarkdownInstance<Metadata>>("../content/blog/*.md", { eager: true });
const now = new Date();

export const published = Object.values(files)
  .filter(post => publishable(post.frontmatter, now))
  .map(post => ({
    post: { ...post, frontmatter: { ...post.frontmatter, date: calendarDate(post.frontmatter.date) } },
    slug: post.frontmatter.slug || post.file.split("/").pop()!.replace(/\.md$/, ""),
  }))
  .sort((a, b) => b.post.frontmatter.date.localeCompare(a.post.frontmatter.date));

export function getAllPosts() {
  return published.map(({ post, slug }) => ({
    ...post.frontmatter,
    readTime: post.frontmatter.readTime || "5 min read",
    slug,
    href: `/blog/${slug}/`,
  }));
}
