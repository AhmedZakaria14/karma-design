import { FILM_CATEGORY_LABELS, films } from "./films";
import { CATEGORY_LABELS, STATUS_LABELS, projects } from "./projects";
import { STUDIO_CONTACT, STUDIO_MATERIAL_LIBRARY } from "./contact";
import {
  BRAND_ASSETS,
  HERO_SLIDES,
  PHILOSOPHY_PILLARS,
  DESIGN_PROCESS,
  TRANSFORMATION_STUDIES,
} from "./site";
import { services } from "./services";
import {
  ctaImage,
  MENU_ITEMS,
  DISCIPLINES,
  SCOPE_OPTIONS,
  MOOD_OPTIONS,
  additionalText,
} from "./extras";
import { DICTIONARY } from "./translations";
export const defaults = {
  projects,
  services,
  films,
  HERO_SLIDES,
  BRAND_ASSETS,
  PHILOSOPHY_PILLARS,
  DESIGN_PROCESS,
  TRANSFORMATION_STUDIES,
  STUDIO_CONTACT,
  STUDIO_MATERIAL_LIBRARY,
  DICTIONARY,
  CATEGORY_LABELS,
  STATUS_LABELS,
  FILM_CATEGORY_LABELS,
  MENU_ITEMS,
  DISCIPLINES,
  SCOPE_OPTIONS,
  MOOD_OPTIONS,
  ctaImage,
  additionalText,
};
export type Content = typeof defaults;

// Discard obsolete editor hints from existing snapshots and restored revisions.
export function siteContent(saved: Partial<Content>): Content {
  const content = structuredClone({ ...defaults, ...saved });
  // Saved revisions can still point at retired local media.
  const retired = (src?: string) =>
    /^\/(?:portfolio\/(?:bedroom|suite|living)\.(?:jpg|mp4)|assets\/aistudio\/FB_IMG_1796167369429_.*)/.test(src ?? '');
  content.films = content.films.filter(film => !retired(film.poster) && !retired(film.videoUrl)
    && !film.frames.some(frame => retired(frame.src)));
  for (const project of content.projects) {
    const gallery = project.gallery.filter(image => !retired(image.src));
    if (retired(project.heroImage) || gallery.length !== project.gallery.length) {
      const replacement = defaults.projects.find(item => item.slug === 'private-master-suite')!;
      project.heroImage = retired(project.heroImage) ? replacement.heroImage : project.heroImage;
      project.gallery = gallery.filter(image => image.src !== project.heroImage);
      if (!project.gallery.length) project.gallery = structuredClone(replacement.gallery);
    }
  }
  for (const item of content.MENU_ITEMS) {
    if (retired(item.preview)) item.preview = content.projects[0]?.heroImage ?? defaults.BRAND_ASSETS.founderPortrait;
  }
  for (const study of content.TRANSFORMATION_STUDIES) {
    if (retired(study.afterImage)) Object.assign(study, structuredClone(defaults.TRANSFORMATION_STUDIES[0]));
  }
  for (const lang of ['ar', 'en'] as const) {
    const { contactPage, servicesPage, sections } = content.DICTIONARY[lang];
    Reflect.deleteProperty(contactPage, 'directChannelsNote');
    Reflect.deleteProperty(contactPage, 'notConfiguredYet');
    Reflect.deleteProperty(servicesPage, 'pendingNote');
    Object.assign(sections, { expertiseSubtitle: sections.expertiseSubtitle
      .replace(/^Proposed Studio Disciplines/, 'Studio Disciplines')
      .replace(/^تخصصات الاستوديو المقترحة/, 'تخصصات الاستوديو') });
  }
  for (const channel of content.STUDIO_CONTACT.channels) {
    Reflect.deleteProperty(channel, 'placeholderNote');
  }
  return content;
}
