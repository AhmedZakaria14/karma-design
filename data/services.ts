import type { LocalizedText } from './site';

export interface ServiceItem {
  id: string;
  number: string;
  title: LocalizedText;
  shortLine: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  previewImage: string;
}

/**
 * Editable Studio Services Module
 * Proposed architectural & interior design disciplines — easily editable for studio confirmation.
 */
export const services: ServiceItem[] = [
  {
    id: 'interior-design',
    number: '01',
    title: {
      en: 'Interior Design',
      ar: 'التصميم الداخلي',
    },
    shortLine: {
      en: 'Complete residential and commercial spatial atmospheres.',
      ar: 'صياغة فراغات سكنية وتجارية متكاملة بهوية هادئة.',
    },
    description: {
      en: 'Holistic interior architecture shaping proportion, lighting layers, custom millwork, and curated finishes into calm, enduring environments tailored to each client.',
      ar: 'تصميم داخلي شامل يصيغ النسب وطبقات الإضاءة والنجارة الخاصة والتشطيبات المنتقاة لخلق بيئات راقية ومستدامة تعكس شخصية كل مشروع.',
    },
    deliverables: [
      { en: 'Concept & Mood Architecture', ar: 'المفهوم المعماري والهوية البصرية' },
      { en: 'Lighting & Ceiling Design', ar: 'تصميم الإضاءة والأسقف' },
      { en: 'Custom Joinery & Wall Elevations', ar: 'تفاصيل النجارة والواجهات الداخلية' },
    ],
    previewImage: '/portfolio/vanity.jpg',
  },
  {
    id: 'space-planning',
    number: '02',
    title: {
      en: 'Space Planning',
      ar: 'تخطيط الفراغات',
    },
    shortLine: {
      en: 'Precision zoning, circulation logic, and architectural flow.',
      ar: 'توزيع وظيفي دقيق وانسيابية مدروسة لمسارات الحركة.',
    },
    description: {
      en: 'Reimagining floor plans to maximize daylight, unlock visual continuity, and balance private retreats with open social volumes before construction begins.',
      ar: 'إعادة قراءة المخططات المعمارية لتعظيم الإضاءة الطبيعية وتحقيق الامتداد البصري والموازنة بين الخصوصية وفراغات الاستقبال.',
    },
    deliverables: [
      { en: 'Architectural Zoning Studies', ar: 'دراسات تقسيم المناطق الوظيفية' },
      { en: 'Furniture & Circulation Layouts', ar: 'مخططات توزيع الأثاث والحركة' },
      { en: 'Demolition & Partition Plans', ar: 'مخططات التعديل المعماري والقواطع' },
    ],
    previewImage: '/assets/aistudio/FB_IMG_1796167425153_c34fb360.jpg',
  },
  {
    id: 'architectural-design',
    number: '03',
    title: {
      en: 'Architectural Design',
      ar: 'التصميم المعماري',
    },
    shortLine: {
      en: 'Cohesive exterior massing, stone facades, and interior dialogue.',
      ar: 'تكوين الواجهات والكتل الخارجية بتناغم مع الداخل.',
    },
    description: {
      en: 'Bridging exterior elevation geometry, natural stone cladding, structural apertures, and interior spatial rhythm so the building reads as one unified work.',
      ar: 'ربط هندسة الواجهات الخارجية وتجاليد الحجر الطبيعي والفتحات المعمارية مع إيقاع الفراغ الداخلي ليظهر المبنى كعمل واحد متكامل.',
    },
    deliverables: [
      { en: 'Facade & Massing Studies', ar: 'دراسات الكتل والواجهات الخارجية' },
      { en: 'Architectural Metalwork & Gates', ar: 'تفاصيل الأعمال المعدنية والمداخل' },
      { en: 'Exterior Material Specification', ar: 'توصيف خامات الواجهات الخارجية' },
    ],
    previewImage: '/portfolio/garden-facade.jpg',
  },
  {
    id: '3d-visualization',
    number: '04',
    title: {
      en: '3D Visualization',
      ar: 'التصور ثلاثي الأبعاد',
    },
    shortLine: {
      en: 'Photorealistic architectural perspectives prior to site build.',
      ar: 'مناظير واقعية دقيقة تستكشف الخامات والإضاءة قبل التنفيذ.',
    },
    description: {
      en: 'High-fidelity spatial imagery allowing clients to experience natural daylight, nocturnal illumination, stone veining, and custom joinery with complete certainty before execution.',
      ar: 'إخراج معماري ثلاثي الأبعاد عالي الدقة يتيح للعميل معايشة الإضاءة النهارية والليلية وتعريقات الحجر والنجارة الخاصة بوضوح تام قبل بدء الأعمال.',
    },
    deliverables: [
      { en: 'High-Resolution Interior Perspectives', ar: 'لقطات داخلية عالية الدقة' },
      { en: 'Day & Night Lighting Scenarios', ar: 'سيناريوهات الإضاءة النهارية والليلية' },
      { en: 'Detail Close-Ups for Millwork & Wet Zones', ar: 'لقطات تفصيلية للنجارة والحمامات' },
    ],
    previewImage: '/assets/aistudio/FB_IMG_1796167408159_6a6481e3.jpg',
  },
  {
    id: 'finishing-execution',
    number: '05',
    title: {
      en: 'Finishing & Execution',
      ar: 'التشطيبات والتنفيذ',
    },
    shortLine: {
      en: 'Disciplined turnkey delivery and direct site engineering.',
      ar: 'تنفيذ متكامل وإشراف هندسي مباشر في الموقع.',
    },
    description: {
      en: 'End-to-end site coordination spanning MEP rough-ins, plasterwork, marble installation, custom cabinetry, and lighting commissioning under Karma Ahmed’s supervision.',
      ar: 'إدارة وتنفيذ كافة مراحل التشطيب بدءاً من التأسيسات الكهروميكانيكية والبياض والرخام وصولاً إلى النجارة الخاصة وضبط الإضاءة تحت الإشراف المباشر.',
    },
    deliverables: [
      { en: 'Technical Shop Drawings', ar: 'الرسومات التنفيذية التفصيلية' },
      { en: 'On-Site Quality Supervision', ar: 'الإشراف الميداني وضبط الجودة' },
      { en: 'Turnkey Handover Management', ar: 'إدارة المشروع حتى التسليم النهائي' },
    ],
    previewImage: '/portfolio/dining-table.jpg',
  },
  {
    id: 'furniture-material-selection',
    number: '06',
    title: {
      en: 'Furniture & Material Selection',
      ar: 'اختيار الأثاث والخامات',
    },
    shortLine: {
      en: 'Curated tactile palettes, bespoke furniture, and stone finishes.',
      ar: 'انتقاء مدروس للخامات والأثاث واللمسات الملمسية.',
    },
    description: {
      en: 'Selecting architectural stones, timber veneers, textiles, sanitary ware, lighting fixtures, and sculptural furniture that age gracefully and elevate spatial serenity.',
      ar: 'انتقاء الأحجار المعمارية وقشور الأخشاب والمنسوجات والأطقم الصحية ووحدات الإضاءة وقطع الأثاث المنحوتة لتحقيق اتساق بصري وملمسي متكامل.',
    },
    deliverables: [
      { en: 'Complete Finish & Stone Schedules', ar: 'جداول التشطيبات والأحجار' },
      { en: 'Bespoke Furniture & Textile Curation', ar: 'تنسيق الأثاث الخاص والمنسوجات' },
      { en: 'Architectural Lighting & Hardware Selection', ar: 'اختيار وحدات الإضاءة والإكسسوارات' },
    ],
    previewImage: '/portfolio/emerald-seating.jpg',
  },
  {
    id: 'design-consultation',
    number: '07',
    title: {
      en: 'Design Consultation',
      ar: 'الاستشارات التصميمية',
    },
    shortLine: {
      en: 'Focused architectural review for ongoing or planned builds.',
      ar: 'توجيه معماري وهندسي متخصص للمشاريع القائمة أو المخطط لها.',
    },
    description: {
      en: 'Targeted advisory sessions evaluating property layouts, material direction, lighting improvements, and execution feasibility for private residences and commercial spaces.',
      ar: 'جلسات استشارية متخصصة لتقييم المخططات واختيار اتجاه الخامات وتطوير الإضاءة ودراسة جدوى التنفيذ للمشاريع السكنية والتجارية.',
    },
    deliverables: [
      { en: 'Spatial & Plan Critique', ar: 'مراجعة وتطوير المخططات الفراغية' },
      { en: 'Material & Lighting Guidance', ar: 'توجيه الخامات والإضاءة' },
      { en: 'Execution Roadmap Advice', ar: 'توصيات مراحل التنفيذ' },
    ],
    previewImage: '/portfolio/green-kitchen.jpg',
  },
];
