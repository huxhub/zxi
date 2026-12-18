import { projects } from '@/lib/projects';
import { BLOG_POSTS } from '@/features/blog/blog-data';
import { PACKAGES } from '@/features/packages/packages-data';
import { SERVICE_SLUGS } from '@/features/services/services-data';

export default function sitemap() {
  const lastModified = '2026-12-18';
  const pages = ['', '/projects', '/services', '/packages', '/contact', '/blog', '/interior-fit-out-company-in-dubai'].map((path) => ({
    url: `https://zxi.ae${path}`, lastModified, changeFrequency: path === '' ? 'weekly' : 'monthly', priority: path === '' ? 1 : 0.8,
  }));
  const projectPages = projects.map(({ slug }) => ({ url: `https://zxi.ae/projects/${slug}`, lastModified, changeFrequency: 'monthly', priority: 0.7 }));
  const articles = BLOG_POSTS.map(({ slug }) => ({ url: `https://zxi.ae/blog/${slug}`, lastModified, changeFrequency: 'monthly', priority: 0.65 }));
  const packagePages = PACKAGES.map(({ slug }) => ({ url: `https://zxi.ae/packages/${slug}`, lastModified, changeFrequency: 'monthly', priority: 0.75 }));
  const servicePages = SERVICE_SLUGS.map((slug) => ({ url: `https://zxi.ae/services/${slug}`, lastModified, changeFrequency: 'monthly', priority: 0.85 }));
  return [...pages, ...servicePages, ...projectPages, ...packagePages, ...articles];
}
