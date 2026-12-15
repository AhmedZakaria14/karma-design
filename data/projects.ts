import type { LocalizedText } from './site';

export type ProjectCategoryId =
  | 'residential'
  | 'villas'
  | 'apartments'
  | 'commercial'
  | 'offices'
  | 'hospitality'
  | 'interior-details';

export type ProjectStatus = 'completed' | 'collection' | 'visualization';

export interface ProjectImage {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
  orientation: 'landscape' | 'portrait' | 'square';
}

export interface ProjectMaterial {
  name: LocalizedText;
  application: LocalizedText;
  swatchHex: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  primaryCategory: ProjectCategoryId;
  categories: ProjectCategoryId[];
  status: ProjectStatus;
  featured: boolean;
  heroImage: string;
  coverOrientation: 'landscape' | 'portrait';
  location?: LocalizedText;
  area?: LocalizedText;
  scope: LocalizedText;
  concept: LocalizedText[];
  architecturalNotes: LocalizedText[];
  materials: ProjectMaterial[];
  gallery: ProjectImage[];
  /** Optional walkthrough video URL (MP4/WebM) for CMS upload; falls back to curated storyboard walkthrough */
  videoUrl?: string;
  /** Optional dedicated before-and-after site comparison photos */
  beforeAfter?: {
    beforeImage?: string;
    afterImage: string;
    beforeLabel: LocalizedText;
    afterLabel: LocalizedText;
    caption: LocalizedText;
  };
}

export const CATEGORY_LABELS: Record<ProjectCategoryId, LocalizedText> = {
  residential: { en: 'Residential', ar: 'سكني' },
  villas: { en: 'Villas', ar: 'فيلات' },
  apartments: { en: 'Apartments', ar: 'شقق سكنية' },
  commercial: { en: 'Commercial', ar: 'تجاري' },
  offices: { en: 'Offices', ar: 'مكاتب' },
  hospitality: { en: 'Hospitality', ar: 'ضيافة' },
  'interior-details': { en: 'Interior Details', ar: 'تفاصيل داخلية' },
};

export const STATUS_LABELS: Record<ProjectStatus, LocalizedText> = {
  completed: { en: 'Completed Project', ar: 'مشروع منفذ' },
  collection: { en: 'Photo collection', ar: 'مجموعة صور' },
  visualization: { en: '3D Visualization', ar: 'تصور ثلاثي الأبعاد' },
};

/**
 * Editable CMS-Ready Project Archive
 * Real completed photographs, site execution records, and 3D architectural visualizations
 * are explicitly separated by `status` so visitors always see honest project provenance.
 */
export const projects: ProjectItem[] = [
  {
    slug: 'private-master-suite',
    number: '01',
    title: { en: 'Bedroom and dressing area', ar: 'غرفة النوم والملابس' },
    subtitle: { en: 'Dark glass and warm lighting', ar: 'زجاج داكن وإضاءة دافئة' },
    primaryCategory: 'residential',
    categories: ['residential', 'interior-details'],
    status: 'completed',
    featured: true,
    heroImage: '/portfolio/bedroom.jpg',
    coverOrientation: 'portrait',
    scope: { en: 'Bedroom and dressing area', ar: 'غرفة النوم والملابس' },
    concept: [{ en: 'A ring pendant marks the transition from the bed to the wardrobes.', ar: 'تفصل وحدة الإضاءة الدائرية بصريًا بين السرير وخزائن الملابس.' }],
    architecturalNotes: [{ en: 'Floating TV console', ar: 'وحدة تلفاز معلّقة' }],
    materials: [
      { name: { en: 'Dark glass', ar: 'زجاج داكن' }, application: { en: 'Illuminated wardrobe', ar: 'خزانة ملابس مضاءة' }, swatchHex: '#43342b' },
    ],
    gallery: [
      { src: '/assets/aistudio/FB_IMG_1796167369429_34fd4ebe.jpg', alt: { en: 'Floating TV console', ar: 'وحدة تلفاز معلّقة' }, orientation: 'square' },
      { src: '/assets/aistudio/FB_IMG_1796167371713_6750d353.jpg', alt: { en: 'Illuminated wardrobe', ar: 'خزانة ملابس مضاءة' }, orientation: 'portrait' },
    ],
  },
  {
    slug: 'horizon-open-plan-residence',
    number: '02',
    title: { en: 'Open-plan apartment', ar: 'شقة بتصميم مفتوح' },
    subtitle: { en: 'Living, dining and kitchen', ar: 'المعيشة والسفرة والمطبخ' },
    primaryCategory: 'apartments',
    categories: ['apartments', 'residential'],
    status: 'visualization',
    featured: true,
    heroImage: '/assets/aistudio/FB_IMG_1796167418909_822796c8.jpg',
    coverOrientation: 'landscape',
    scope: { en: 'Open-plan apartment', ar: 'شقة بتصميم مفتوح' },
    concept: [{ en: 'The dining table sits between the lounge and the kitchen, with daylight reaching both spaces.', ar: 'تتوسط طاولة الطعام المسافة بين الجلسة والمطبخ، ويصل ضوء النوافذ إلى المساحتين.' }],
    architecturalNotes: [{ en: 'Dining area beside the window', ar: 'ركن الطعام بجوار النافذة' }],
    materials: [
      { name: { en: 'Pale cabinetry', ar: 'خزائن فاتحة' }, application: { en: 'Kitchen island and dark appliances', ar: 'جزيرة المطبخ والأجهزة الداكنة' }, swatchHex: '#ccc1ad' },
    ],
    gallery: [
      { src: '/assets/aistudio/FB_IMG_1796167415735_1494e6d4.jpg', alt: { en: 'Dining area beside the window', ar: 'ركن الطعام بجوار النافذة' }, orientation: 'landscape' },
      { src: '/assets/aistudio/FB_IMG_1796167426998_374a5805.jpg', alt: { en: 'Seating around the fireplace', ar: 'جلسة أمام المدفأة' }, orientation: 'landscape' },
      { src: '/assets/aistudio/FB_IMG_1796167442852_85686c51.jpg', alt: { en: 'Linear fireplace', ar: 'مدفأة خطية' }, orientation: 'landscape' },
      { src: '/assets/aistudio/FB_IMG_1796167441033_8084cafa.jpg', alt: { en: 'Kitchen island and dark appliances', ar: 'جزيرة المطبخ والأجهزة الداكنة' }, orientation: 'landscape' },
    ],
  },
  {
    slug: 'salon-interior',
    number: '03',
    title: { en: 'Salon interior', ar: 'تصميم صالون' },
    subtitle: { en: 'Reception, waiting area and styling stations', ar: 'الاستقبال والانتظار ومحطات التصفيف' },
    primaryCategory: 'commercial',
    categories: ['commercial'],
    status: 'visualization',
    featured: true,
    heroImage: '/portfolio/salon.jpg',
    coverOrientation: 'landscape',
    scope: { en: 'Salon interior', ar: 'تصميم صالون' },
    concept: [{ en: 'Arched mirrors repeat along the styling stations. The reception desk follows the same rounded profile.', ar: 'تتكرر المرايا المقوّسة على امتداد محطات التصفيف، وتظهر الانحناءات نفسها في مكتب الاستقبال.' }],
    architecturalNotes: [{ en: 'Backlit reception desk', ar: 'مكتب استقبال بإضاءة خلفية' }],
    materials: [
      { name: { en: 'Green upholstery', ar: 'تنجيد أخضر' }, application: { en: 'Waiting chairs and wall relief', ar: 'مقاعد الانتظار والزخرفة الجدارية' }, swatchHex: '#365951' },
    ],
    gallery: [
      { src: '/portfolio/salon-reception.jpg', alt: { en: 'Backlit reception desk', ar: 'مكتب استقبال بإضاءة خلفية' }, orientation: 'landscape' },
      { src: '/portfolio/waiting-area.jpg', alt: { en: 'Waiting chairs and wall relief', ar: 'مقاعد الانتظار والزخرفة الجدارية' }, orientation: 'landscape' },
    ],
  },
  {
    slug: 'private-limestone-villa',
    number: '04',
    title: { en: 'Villas and terraces', ar: 'فيلات وتراسات' },
    subtitle: { en: 'Garden and pool views', ar: 'إطلالات الحديقة والمسبح' },
    primaryCategory: 'villas',
    categories: ['villas', 'residential'],
    status: 'collection',
    featured: true,
    heroImage: '/portfolio/garden-facade.jpg',
    coverOrientation: 'portrait',
    scope: { en: 'Villas and terraces', ar: 'فيلات وتراسات' },
    concept: [{ en: 'Daylight reveals the garden edges. In the evening view, the pool reflects the facade lighting.', ar: 'تظهر حدود الحديقة في ضوء النهار، وفي اللقطة الليلية تنعكس إضاءة الواجهة على المسبح.' }],
    architecturalNotes: [{ en: 'Pool bordered by palms', ar: 'مسبح تحيط به أشجار النخيل' }],
    materials: [
      { name: { en: 'Blue tones', ar: 'درجات الأزرق' }, application: { en: 'Facade and pool at night', ar: 'الواجهة والمسبح ليلًا' }, swatchHex: '#294b83' },
    ],
    gallery: [
      { src: '/portfolio/roof-terrace.jpg', alt: { en: 'Rooftop seating at dusk', ar: 'جلسة على السطح وقت الغروب' }, orientation: 'landscape' },
      { src: '/portfolio/garden-pool.jpg', alt: { en: 'Pool bordered by palms', ar: 'مسبح تحيط به أشجار النخيل' }, orientation: 'landscape' },
      { src: '/portfolio/pool-night.jpg', alt: { en: 'Facade and pool at night', ar: 'الواجهة والمسبح ليلًا' }, orientation: 'portrait' },
    ],
  },
  {
    slug: 'living-and-dining',
    number: '05',
    title: { en: 'Living and dining', ar: 'المعيشة والسفرة' },
    subtitle: { en: 'Seating, dining and the staircase', ar: 'الجلسة والسفرة والدرج' },
    primaryCategory: 'residential',
    categories: ['residential'],
    status: 'collection',
    featured: false,
    heroImage: '/portfolio/corner-sofa.jpg',
    coverOrientation: 'landscape',
    scope: { en: 'Living and dining', ar: 'المعيشة والسفرة' },
    concept: [{ en: 'A mirrored divider frames the corner sofa while keeping the dining table in view.', ar: 'يحدّد الفاصل العاكس طرف الجلسة ويترك طاولة الطعام ظاهرة من غرفة المعيشة.' }],
    architecturalNotes: [{ en: 'Staircase with gold-toned rails', ar: 'درج بدرابزين ذهبي اللون' }],
    materials: [
      { name: { en: 'Ivory finish', ar: 'لون عاجي' }, application: { en: 'Entrance console and mirrors', ar: 'كونسول المدخل والمرايا' }, swatchHex: '#ede3d2' },
    ],
    gallery: [
      { src: '/portfolio/staircase.jpg', alt: { en: 'Staircase with gold-toned rails', ar: 'درج بدرابزين ذهبي اللون' }, orientation: 'landscape' },
      { src: '/portfolio/dining-table.jpg', alt: { en: 'Dining table and curved chairs', ar: 'طاولة طعام ومقاعد منحنية' }, orientation: 'landscape' },
      { src: '/portfolio/entry-mirrors.jpg', alt: { en: 'Entrance console and mirrors', ar: 'كونسول المدخل والمرايا' }, orientation: 'landscape' },
    ],
  },
  {
    slug: 'monolithic-stone-walnut-bath',
    number: '06',
    title: { en: 'Bathroom details', ar: 'تفاصيل الحمّام' },
    subtitle: { en: 'Shower and freestanding bath', ar: 'الدش وحوض الاستحمام' },
    primaryCategory: 'interior-details',
    categories: ['interior-details', 'residential'],
    status: 'visualization',
    featured: false,
    heroImage: '/assets/aistudio/FB_IMG_1796167460645_1481a5b4.jpg',
    coverOrientation: 'landscape',
    scope: { en: 'Bathroom details', ar: 'تفاصيل الحمّام' },
    concept: [{ en: 'The glass partition lets daylight pass through the shower area.', ar: 'يسمح الفاصل الزجاجي بمرور الضوء الطبيعي إلى منطقة الدش.' }],
    architecturalNotes: [{ en: 'Glass shower enclosure', ar: 'فاصل الدش الزجاجي' }],
    materials: [
      { name: { en: 'Pale blue', ar: 'أزرق فاتح' }, application: { en: 'Bath beneath the window', ar: 'حوض استحمام أسفل النافذة' }, swatchHex: '#98babc' },
    ],
    gallery: [
      { src: '/assets/aistudio/FB_IMG_1796167463218_47cdad74.jpg', alt: { en: 'Glass shower enclosure', ar: 'فاصل الدش الزجاجي' }, orientation: 'landscape' },
      { src: '/assets/aistudio/FB_IMG_1796167473331_6b3e29af.jpg', alt: { en: 'Bath beneath the window', ar: 'حوض استحمام أسفل النافذة' }, orientation: 'portrait' },
    ],
  },
  {
    slug: 'family-villa-junior-suites',
    number: '07',
    title: { en: 'Children’s bedrooms', ar: 'غرف الأطفال' },
    subtitle: { en: 'Blue and blush colour schemes', ar: 'درجات الأزرق والوردي' },
    primaryCategory: 'residential',
    categories: ['residential'],
    status: 'visualization',
    featured: false,
    heroImage: '/assets/aistudio/FB_IMG_1796167476699_8a49f1f6.jpg',
    coverOrientation: 'portrait',
    scope: { en: 'Children’s bedrooms', ar: 'غرف الأطفال' },
    concept: [{ en: 'The blue scheme frames the bed with an arch. The pink scheme uses a cluster of small pendants.', ar: 'يحيط قوس بالسرير في التصميم الأزرق، وتتوزع وحدات إضاءة صغيرة فوق السرير في التصميم الوردي.' }],
    architecturalNotes: [{ en: 'Blue bedroom and desk', ar: 'غرفة زرقاء مع مكتب' }],
    materials: [
      { name: { en: 'Blush', ar: 'وردي هادئ' }, application: { en: 'Blush bedroom with pendant lights', ar: 'غرفة وردية بإضاءة معلّقة' }, swatchHex: '#dbbfc1' },
    ],
    gallery: [
      { src: '/assets/aistudio/FB_IMG_1796167479103_f4decdd7.jpg', alt: { en: 'Blue bedroom and desk', ar: 'غرفة زرقاء مع مكتب' }, orientation: 'portrait' },
      { src: '/assets/aistudio/FB_IMG_1796167516715_f28ece02.jpg', alt: { en: 'Blush bedroom with pendant lights', ar: 'غرفة وردية بإضاءة معلّقة' }, orientation: 'square' },
    ],
  },
];

/** Returns ONLY categories that are actively supported by uploaded projects */
export function getActiveCategories(projects = originalProjects): ProjectCategoryId[] {
  const present = new Set<ProjectCategoryId>();
  projects.forEach((p) => {
    p.categories.forEach((cat) => present.add(cat));
  });
  const ordered: ProjectCategoryId[] = [
    'residential',
    'villas',
    'apartments',
    'commercial',
    'offices',
    'hospitality',
    'interior-details',
  ];
  return ordered.filter((c) => present.has(c));
}

export function getProjectBySlug(slug: string, projects = originalProjects): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string, projects = originalProjects): {
  previous: ProjectItem;
  next: ProjectItem;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next };
}

const originalProjects = projects;
