import type { LocalizedText } from './site';

export type FilmCategory = 'walkthrough' | 'completed' | 'concept' | 'behind-the-scenes';

export interface FilmItem {
  id: string;
  number: string;
  projectSlug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: FilmCategory;
  aspect: 'landscape' | 'portrait';
  duration: string;
  poster: string;
  /** Optional direct MP4/WebM URL when real video files are uploaded into /public/videos/ or CDN */
  videoUrl?: string;
  /** Curated real project frames played in smooth cinematic Ken Burns sequence when videoUrl is not yet attached */
  frames: {
    src: string;
    caption: LocalizedText;
  }[];
  description: LocalizedText;
}

export const FILM_CATEGORY_LABELS: Record<FilmCategory, LocalizedText> = {
  walkthrough: { en: 'Architectural Walkthrough', ar: 'جولة معمارية' },
  completed: { en: 'Completed Project', ar: 'مشروع منفذ' },
  concept: { en: 'Design Concept', ar: 'دراسة تصميمية' },
  'behind-the-scenes': { en: 'Site Execution', ar: 'من كواليس التنفيذ' },
};

export const films: FilmItem[] = [
  {
    id: 'living',
    number: '01',
    projectSlug: 'living-and-dining',
    title: { en: 'Living room tour', ar: 'جولة في غرفة المعيشة' },
    subtitle: { en: 'Seating, mirrors and lighting', ar: 'تفاصيل الجلسة والمرايا والإضاءة' },
    category: 'walkthrough',
    aspect: 'landscape',
    duration: '00:17',
    poster: '/portfolio/living.jpg',
    videoUrl: '/portfolio/living.mp4',
    frames: [],
    description: { en: 'Seating, mirrors and lighting', ar: 'تفاصيل الجلسة والمرايا والإضاءة' },
  },
  {
    id: 'suite',
    number: '02',
    projectSlug: 'private-master-suite',
    title: { en: 'Bedroom tour', ar: 'جولة في غرفة النوم' },
    subtitle: { en: 'Wardrobe lighting and bedside details', ar: 'إضاءة الخزائن وتفاصيل جانب السرير' },
    category: 'walkthrough',
    aspect: 'landscape',
    duration: '00:09',
    poster: '/portfolio/suite.jpg',
    videoUrl: '/portfolio/suite.mp4',
    frames: [],
    description: { en: 'Wardrobe lighting and bedside details', ar: 'إضاءة الخزائن وتفاصيل جانب السرير' },
  },
];
