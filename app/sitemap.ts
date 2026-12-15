import type { MetadataRoute } from 'next';
import { readStudio } from '@/lib/readStudio';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const {projects,films}=(await readStudio()).body;
  const baseUrl = process.env.APP_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : 'http://localhost:3000');
  const lastModified = new Date();

  const staticRoutes = ['', '/projects', ...(films.length ? ['/films'] : []), '/services', '/about', '/contact'].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1.0 : 0.85,
      alternates: {
        languages: {
          en: `${baseUrl}${route}`,
          ar: `${baseUrl}${route}?lang=ar`,
        },
      },
    })
  );

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
    alternates: {
      languages: {
        en: `${baseUrl}/projects/${project.slug}`,
        ar: `${baseUrl}/projects/${project.slug}?lang=ar`,
      },
    },
  }));

  return [...staticRoutes, ...projectRoutes];
}
