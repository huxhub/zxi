import { BlogView } from '@/features/blog/blog-view';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/features/blog/blog-data';

export const metadata = {
  title: 'Dubai Interior Design & Fitout Insights',
  description: 'Practical insights on interior design, commercial and residential fitouts, materials, and turnkey contracting in Dubai.',
  alternates: { canonical: '/blog' },
  openGraph: { url: '/blog', title: 'Dubai Interior Design & Fitout Insights | ZXI Interiors and Contracting' },
};

export default function BlogPage() {
  const posts = BLOG_POSTS.map(({ id, slug, title, category, date, readTime, image, excerpt }) => ({
    id,
    slug,
    title,
    category,
    date,
    readTime,
    image,
    excerpt,
  }));
  return <BlogView logo={{ src: '/zxi_dubailogo_black.svg', width: 220, height: 80 }} posts={posts} categories={BLOG_CATEGORIES} />;
}
