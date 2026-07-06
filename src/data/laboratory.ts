export interface GalleryItem {
  title?: string;
  category?: string;
  year?: string;
  description?: string;
  thumbnail?: string;
  fullImage?: string;
  tools?: string[];
  projectLink?: string;
  featured?: boolean;
}

export interface ExhibitionData {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  overview?: string;
  philosophy?: string;
  gallery: GalleryItem[];
}

export const EXHIBITIONS: ExhibitionData[] = [
  {
    slug: "ui-ux",
    title: "UI / UX Design",
    subtitle: "Dashboards • SaaS • Mobile Applications",
    description: "A collection of interfaces designed for usability, clarity, scalable systems and modern digital products.",
    overview: "Digital products must balance complex functionality with intuitive interactions. This exhibition explores interfaces that prioritize user clarity, systematic design language, and seamless navigation across dashboards, mobile applications, and enterprise SaaS platforms.",
    philosophy: "Great interfaces should be invisible. They exist entirely to bridge the gap between human intention and systemic execution. By establishing rigorous design tokens, predictable layouts, and logical hierarchies, we reduce cognitive load and empower users.",
    gallery: [
      {
        title: "Enterprise Analytics Dashboard",
        category: "SaaS",
        year: "2025",
        featured: true,
        tools: ["Figma", "Design Systems"],
      },
      {
        title: "FinTech Mobile Application",
        category: "Mobile",
        year: "2024",
      }
    ]
  },
  {
    slug: "brand-identity",
    title: "Brand Identity",
    subtitle: "Logos • Identity Systems • Brand Guidelines",
    description: "Brand systems built through typography, color, visual hierarchy and strategic design thinking.",
    overview: "A brand is more than a logo; it is the structural foundation of a company's visual communication. This collection highlights comprehensive identity systems built upon rigorous typographic choices, scalable color theories, and cohesive brand guidelines.",
    philosophy: "Brands must function flawlessly across every medium. Whether scaled down to a 16px favicon or printed on a massive billboard, the core identity must remain unmistakable, flexible, and fundamentally true to the product's vision.",
    gallery: [
      {
        title: "Tech Startup Identity",
        category: "Branding",
        year: "2025",
        featured: true,
        tools: ["Illustrator", "Typography"],
      },
      {
        title: "Open Source Logo System",
        category: "Logomark",
        year: "2024",
      }
    ]
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    subtitle: "Editorial • Posters • Marketing Creatives",
    description: "A curated archive of posters, promotional creatives and editorial compositions exploring typography and visual storytelling.",
    overview: "Exploring the intersection of type, imagery, and layout. This archive is a curated selection of posters, editorial spreads, and promotional creatives that prioritize visual storytelling and typographic precision.",
    philosophy: "Graphic design is the organization of information through aesthetics. Every grid line, font weight, and negative space is a deliberate choice guiding the viewer's eye exactly where it needs to go.",
    gallery: [
      {
        title: "Architecture Conference Poster",
        category: "Print",
        year: "2024",
        featured: true,
        tools: ["InDesign", "Photoshop"],
      },
      {
        title: "Magazine Spread",
        category: "Editorial",
        year: "2023",
      }
    ]
  },
  {
    slug: "creative-experiments",
    title: "Creative Experiments",
    subtitle: "Typography • Layout • Visual Systems",
    description: "Personal explorations in visual communication, editorial layouts and experimental interface design.",
    overview: "An unconstrained space for pushing boundaries. These creative experiments explore non-traditional layouts, experimental typography, generative art, and conceptual visual systems that challenge standard design conventions.",
    philosophy: "Experimentation is the engine of innovation. By stepping away from rigid product requirements and exploring visual extremes, we discover new patterns and interactions that ultimately inform and elevate our structured design work.",
    gallery: [
      {
        title: "Generative Typography",
        category: "Exploration",
        year: "2025",
        featured: true,
        tools: ["Processing", "WebGL"],
      },
      {
        title: "Brutalist Layout Study",
        category: "UI Concept",
        year: "2024",
      }
    ]
  }
];
