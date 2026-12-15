import { readStudio } from '@/lib/readStudio';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAdjacentProjects, getProjectBySlug, projects } from '@/data/projects';
import { ProjectDetailClient } from '@/components/projects/ProjectDetailClient';



export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const {projects}=(await readStudio()).body;
  const project = getProjectBySlug(slug,projects);
  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title.en,
    description: `${project.subtitle.en} — ${project.scope.en}`,
    alternates: {
      canonical: `/projects/${project.slug}`,
      languages: {
        en: `/projects/${project.slug}`,
        ar: `/projects/${project.slug}?lang=ar`,
      },
    },
    openGraph: {
      title: `${project.title.en} — Karma Ahmed Design`,
      description: project.subtitle.en,
      images: [
        {
          url: project.heroImage,
          alt: project.title.en,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const {projects}=(await readStudio()).body;
  const project = getProjectBySlug(slug,projects);
  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug,projects);
  return <ProjectDetailClient project={project} previous={previous} next={next} />;
}
