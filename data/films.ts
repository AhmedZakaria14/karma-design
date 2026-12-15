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

export const films: FilmItem[] = [];
