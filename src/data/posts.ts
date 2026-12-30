import { BlogPost, PostCategory } from '../types/blog';
import { FEATURE_POSTS } from './radioData';

const DEFAULT_CATEGORY: PostCategory = {
  name: 'Station Notes',
  slug: 'station-notes',
};

export const posts: BlogPost[] = FEATURE_POSTS.map((post, idx) => ({
  id: idx + 1,
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  contentHtml: post.content.map((p) => `<p>${p}</p>`).join('\n'),
  date: '2026-11-30T00:00:00Z',
  modified: '2026-11-30T00:00:00Z',
  author: post.author,
  featuredImage: {
    url: post.coverUrl,
    alt: post.title,
  },
  categories: [DEFAULT_CATEGORY],
  tags: ['Radio', 'The Top Achievers'],
  readingTime: parseInt(post.readingTime, 10) || 3,
}));

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRecentPosts(limit = 4): BlogPost[] {
  return posts.slice(0, limit);
}

export function getPostsByCategory(categorySlug: string): BlogPost[] {
  return posts.filter((p) => p.categories.some((c) => c.slug === categorySlug));
}

export function getAllCategories(): PostCategory[] {
  const map = new Map<string, string>();
  for (const post of posts) {
    for (const cat of post.categories) {
      if (!map.has(cat.slug)) {
        map.set(cat.slug, cat.name);
      }
    }
  }
  return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
}
