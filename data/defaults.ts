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
