export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  body: string[];
};

// No posts yet — add entries here (title, excerpt, date, body paragraphs)
// and they'll automatically appear on /blog and get their own /blog/[slug] page.
export const blogPosts: BlogPost[] = [];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
