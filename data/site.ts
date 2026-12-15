export type Locale = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export const BRAND_ASSETS = {
  /** Official KA architectural monogram & wordmark — background removed, original geometry preserved */
  logo: '/karma/ka.svg',
  /** Official portrait of Karma Ahmed — preserved unaltered */
  founderPortrait: '/karma/portrait.webp',
  /** Real site & project editorial photography featuring Karma Ahmed */
  sitePortraits: {
    suiteInspection: '/karma/media-wall.webp',
    dressingRoom: '/karma/interior.webp',
    lounge: '/karma/lounge.jpeg',
  },
} as const;

export interface HeroSlide {
  id: string;
  image: string;
  projectSlug: string;
  caption: LocalizedText;
  status: LocalizedText;
  objectPosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/assets/aistudio/FB_IMG_1796167417277_2fc3c6ed.jpg',
    projectSlug: 'horizon-open-plan-residence',
    caption: { en: 'Open-plan living and dining', ar: 'المعيشة والسفرة في مساحة مفتوحة' },
    status: { en: '3D visualization', ar: 'تصور ثلاثي الأبعاد' },
  },
  {
    id: 'slide-2',
    image: '/portfolio/staircase.jpg',
    projectSlug: 'living-and-dining',
    caption: { en: 'The staircase and entrance', ar: 'الدرج والمدخل' },
    status: { en: 'Completed project', ar: 'مشروع منفذ' },
  },
  {
    id: 'slide-3',
    image: '/portfolio/salon-reception.jpg',
    projectSlug: 'salon-interior',
    caption: { en: 'Salon reception', ar: 'استقبال الصالون' },
    status: { en: '3D visualization', ar: 'تصور ثلاثي الأبعاد' },
  },
  {
    id: 'slide-4',
    image: '/portfolio/garden-pool.jpg',
    projectSlug: 'private-limestone-villa',
    caption: { en: 'Pool and garden', ar: 'المسبح والحديقة' },
    status: { en: 'Photo collection', ar: 'مجموعة صور' },
  },
];

export interface PhilosophyPillar {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    number: '01',
    title: {
      en: 'Spatial Clarity',
      ar: 'وضوح الفراغ',
    },
    description: {
      en: 'Every commission begins with proportion, circulation, and natural sightlines — resolving how a space breathes before a single surface is chosen.',
      ar: 'يبدأ كل مشروع بدراسة النسب ومسارات الحركة وخطوط الرؤية الطبيعية؛ لنمنح الفراغ اتزانه ووضوحه قبل اختيار أي خامة أو تفصيل.',
    },
  },
  {
    number: '02',
    title: {
      en: 'Material Honesty',
      ar: 'صدق الخامات',
    },
    description: {
      en: 'Natural stone, warm walnut veneer, fluted timber, smoked glass, and brushed architectural metals composed for tactile permanence rather than fleeting trend.',
      ar: 'الحجر الطبيعي، قشرة خشب الجوز الدافئ، الأخشاب المضلعة، الزجاج المدخن، والمعادن المعمارية المصاغة بدقة لتمنح المكان عمراً جمالياً يتجاوز الصيحات العابرة.',
    },
  },
  {
    number: '03',
    title: {
      en: 'Disciplined Execution',
      ar: 'انضباط التنفيذ',
    },
    description: {
      en: 'Design intent is only as strong as its realization on site. Direct engineering supervision ensures concealed lighting, joinery tolerances, and finishes align faithfully.',
      ar: 'قيمة التصميم تكتمل بدقة تنفيذه على أرض الواقع؛ عبر الإشراف الهندسي المباشر الذي يضمن تطابق الإضاءة المخفية والنجارة والتشطيبات مع الرؤية الأصلية.',
    },
  },
];

export interface ProcessStep {
  number: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverable: LocalizedText;
}

export const DESIGN_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: {
      en: 'Discovery & Architectural Brief',
      ar: 'الاستكشاف ودراسة المتطلبات',
    },
    summary: {
      en: 'Site assessment, lifestyle dialogue, functional priorities, and spatial constraints established with clarity from the outset.',
      ar: 'معاينة الموقع والحوار حول أسلوب الحياة والأولويات الوظيفية والقيود المعمارية لبناء تصور واضح منذ البداية.',
    },
    deliverable: {
      en: 'Site Survey & Spatial Program',
      ar: 'رفع مساحي وبرنامج وظيفي',
    },
  },
  {
    number: '02',
    title: {
      en: 'Space Planning & Concept',
      ar: 'تخطيط الفراغات والمفهوم التصميمي',
    },
    summary: {
      en: 'Architectural zoning, furniture layouts, circulation flow, and a cohesive material and tonal direction tailored to the space.',
      ar: 'توزيع المناطق الوظيفية والأثاث ومسارات الحركة مع صياغة لوحة خامات وألوان متناغمة تلائم طبيعة المشروع.',
    },
    deliverable: {
      en: '2D Plans & Material Direction',
      ar: 'مخططات التوزيع وتوجه الخامات',
    },
  },
  {
    number: '03',
    title: {
      en: '3D Architectural Visualization',
      ar: 'التصور المعماري ثلاثي الأبعاد',
    },
    summary: {
      en: 'Photorealistic interior perspectives exploring daylight, artificial lighting scenes, joinery geometry, and material transitions.',
      ar: 'لقطات ثلاثية الأبعاد عالية الواقعية تستعرض الإضاءة الطبيعية والصناعية وتفاصيل النجارة وانتقالات الخامات قبل التنفيذ.',
    },
    deliverable: {
      en: 'Full Photorealistic Perspectives',
      ar: 'مناظير واقعية متكاملة للفراغات',
    },
  },
  {
    number: '04',
    title: {
      en: 'Technical Drawings & Specification',
      ar: 'الرسومات التنفيذية والتوصيف',
    },
    summary: {
      en: 'Detailed shop drawings for ceilings, lighting circuits, MEP coordination, bespoke millwork, stone cutting, and finish schedules.',
      ar: 'مخططات تنفيذية دقيقة للأسقف والإضاءة وتنسيق الأعمال الكهروميكانيكية والنجارة الخاصة وتقطيع الحجر وجداول التشطيبات.',
    },
    deliverable: {
      en: 'Construction & Joinery Package',
      ar: 'حزمة الرسومات التنفيذية والنجارة',
    },
  },
  {
    number: '05',
    title: {
      en: 'Execution & Site Supervision',
      ar: 'التنفيذ والإشراف الميداني',
    },
    summary: {
      en: 'On-site technical follow-up, craftsmanship verification, furniture curation, and final styling through turnkey handover.',
      ar: 'متابعة هندسية دقيقة في الموقع وفحص جودة التنفيذ وتنسيق الأثاث واللمسات النهائية حتى تسليم المشروع متكاملاً.',
    },
    deliverable: {
      en: 'Turnkey Realization',
      ar: 'تسليم متكامل وفق التصميم',
    },
  },
];

export interface TransformationStudy {
  id: string;
  projectSlug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  /** Real project image used for realized / material side */
  afterImage: string;
  /** Optional dedicated before site photograph when uploaded in CMS; defaults to architectural wireframe/draft tone of the realized frame */
  beforeImage?: string;
  mode: 'draft-to-realization' | 'site-to-completion';
  note: LocalizedText;
}

export const TRANSFORMATION_STUDIES: TransformationStudy[] = [
  {
    id: 'study-master-suite',
    projectSlug: 'private-master-suite',
    title: {
      en: 'Private Master Suite — Millwork & Lighting',
      ar: 'الجناح الرئيسي الخاص — النجارة والإضاءة',
    },
    subtitle: {
      en: 'From Architectural Elevation Study to Realized Atmosphere',
      ar: 'من دراسة الواجهة المعمارية إلى الأجواء المنفذة على الواقع',
    },
    beforeLabel: {
      en: 'Architectural Study',
      ar: 'الدراسة المعمارية',
    },
    afterLabel: {
      en: 'Completed Execution',
      ar: 'التنفيذ المكتمل',
    },
    afterImage: '/assets/aistudio/FB_IMG_1796167369429_34fd4ebe.jpg',
    mode: 'draft-to-realization',
    note: {
      en: 'Drag horizontally to examine proportion lines, recessed wall mouldings, and warm under-console grazing light.',
      ar: 'اسحب أفقياً لاستعراض خطوط النسب والبانوهات الجدارية والإضاءة المخفية أسفل وحدة التلفاز.',
    },
  },
  {
    id: 'study-horizon-lounge',
    projectSlug: 'horizon-open-plan-residence',
    title: {
      en: 'Open-plan apartment',
      ar: 'شقة بتصميم مفتوح',
    },
    subtitle: {
      en: 'Spatial Composition & Warm Material Layering',
      ar: 'التكوين الفراغي وتدرج الخامات الدافئة',
    },
    beforeLabel: {
      en: 'Spatial Wireframe',
      ar: 'الهيكل الفراغي',
    },
    afterLabel: {
      en: '3D Material Realization',
      ar: 'التصور النهائي للخامات',
    },
    afterImage: '/assets/aistudio/FB_IMG_1796167442852_85686c51.jpg',
    mode: 'draft-to-realization',
    note: {
      en: 'Compare the fireplace outline with its finished surfaces.',
      ar: 'قارن خطوط المدفأة بتفاصيل التشطيب.',
    },
  },
];
