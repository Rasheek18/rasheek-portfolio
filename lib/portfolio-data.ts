export type ProjectMedia = {
  src: string;
  alt: string;
  type: "image" | "video";
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  client: string;
  tag: string;
  description: string;
  longDescription: string;
  image: string;
  year: string;
  stack: string[];
  overview: string[];
  deliverables: string[];
  tools: string[];
  gallery: ProjectMedia[];
  videos: ProjectMedia[];
  keywords: string[];
};

export const featuredProjects: Project[] = [
  {
    slug: "zugo",
    title: "ZUGO Campaign",
    shortTitle: "ZUGO",
    client: "ZUGO",
    tag: "Brand Storytelling",
    description:
      "High-energy social campaign direction with bold visual language and conversion-first compositions.",
    longDescription:
      "A bold rollout for ZUGO built around punchy layouts, sharp product framing, and motion-led storytelling designed for social-first brand recall.",
    image: "/assets/projects/zugo/Zugo Poster 1.jpg",
    year: "2026",
    stack: ["Creative Direction", "Social Design", "Motion"],
    overview: [
      "Developed a premium campaign language that balances contrast, energy, and product prominence.",
      "Created a cohesive visual system across posters and motion assets to maintain consistency at every touchpoint.",
      "Designed compositions to feel immediate on mobile while staying polished enough for high-end brand presentation.",
    ],
    deliverables: [
      "Campaign key visuals",
      "Social poster set",
      "Motion-led promotional video",
      "Brand rollout art direction",
    ],
    tools: ["Photoshop", "Illustrator", "After Effects", "Figma"],
    keywords: ["ZUGO", "campaign design", "brand storytelling", "motion creative"],
    gallery: [
      { src: "/assets/projects/zugo/Zugo Poster 1.jpg", alt: "ZUGO poster hero", type: "image" },
      { src: "/assets/projects/zugo/Zugo Back.jpg", alt: "ZUGO back poster", type: "image" },
      { src: "/assets/projects/zugo/Poster 5.jpg", alt: "ZUGO campaign poster five", type: "image" },
      { src: "/assets/projects/zugo/Poster 6.jpg", alt: "ZUGO campaign poster six", type: "image" },
    ],
    videos: [{ src: "https://res.cloudinary.com/lpwqe2kj/video/upload/v1783667940/Zugo_k3zhvx.mp4", alt: "ZUGO campaign video", type: "video" }],
  },
  {
    slug: "eagle-wood",
    title: "Eagle Wood Launch",
    shortTitle: "Eagle Wood",
    client: "Eagle Wood",
    tag: "Luxury Branding",
    description:
      "Premium launch visuals balancing architectural framing, texture depth, and high-end material storytelling.",
    longDescription:
      "A luxury-focused visual campaign for Eagle Wood, translating the brand into immersive imagery and refined motion that highlights scale, texture, and credibility.",
    image: "/assets/projects/eagle-wood/1.jpg",
    year: "2026",
    stack: ["Brand Design", "Art Direction", "Production"],
    overview: [
      "Built a high-end launch direction centered on material richness, space, and elevated composition.",
      "Used large-format campaign imagery to emphasize premium finishes and architectural confidence.",
      "Extended the still design language into motion for a cinematic introduction to the brand.",
    ],
    deliverables: [
      "Launch campaign art direction",
      "Large-format visual assets",
      "Motion presentation film",
      "Brand communication design",
    ],
    tools: ["Photoshop", "After Effects", "Premiere Pro", "Figma"],
    keywords: ["Eagle Wood", "luxury branding", "launch visuals", "architectural campaign"],
    gallery: [
      { src: "/assets/projects/eagle-wood/1.jpg", alt: "Eagle Wood campaign visual one", type: "image" },
      { src: "/assets/projects/eagle-wood/2e.jpg", alt: "Eagle Wood campaign visual two", type: "image" },
      { src: "/assets/projects/eagle-wood/3e.jpg", alt: "Eagle Wood campaign visual three", type: "image" },
      { src: "/assets/projects/eagle-wood/4e.jpg", alt: "Eagle Wood campaign visual four", type: "image" },
      { src: "/assets/projects/eagle-wood/6x3.jpg", alt: "Eagle Wood billboard format visual", type: "image" },
      { src: "/assets/projects/eagle-wood/Nano Tamil.jpg", alt: "Eagle Wood regional campaign visual", type: "image" },
    ],
    videos: [
      { src: "https://res.cloudinary.com/lpwqe2kj/video/upload/v1783667927/Eagle_Final_012_fsucid.mp4", alt: "Eagle Wood launch film", type: "video" },
    ],
  },
  {
    slug: "raga-foods",
    title: "Raga Foods",
    shortTitle: "Raga Foods",
    client: "Raga Foods",
    tag: "Product Marketing",
    description:
      "Content system for food-first advertising focused on appetite appeal and regional audience resonance.",
    longDescription:
      "A food campaign built around appetite, clarity, and local familiarity, using rich color, ingredient emphasis, and product-focused compositions for strong retail attention.",
    image: "/assets/projects/raga/Post 1.jpg",
    year: "2026",
    stack: ["Ad Creative", "Typography", "Visual Campaign"],
    overview: [
      "Designed a campaign language for packaged food products that feels warm, clear, and instantly craveable.",
      "Balanced product packaging, ingredient storytelling, and cultural relevance in a compact social-first format.",
      "Created multiple poster variations to support retail visibility and digital promotion.",
    ],
    deliverables: [
      "Food campaign posters",
      "Product storytelling visuals",
      "Social media marketing creatives",
      "Regional advertising artwork",
    ],
    tools: ["Photoshop", "Illustrator", "Lightroom", "Figma"],
    keywords: ["Raga Foods", "food marketing", "product poster", "regional ad design"],
    gallery: [
      { src: "/assets/projects/raga/Post 1.jpg", alt: "Raga Foods key poster", type: "image" },
      { src: "/assets/projects/raga/Post 1 (1).jpg", alt: "Raga Foods alternate product poster", type: "image" },
      { src: "/assets/projects/raga/Puttu.jpg", alt: "Raga Foods puttu poster", type: "image" },
      { src: "/assets/projects/raga/Penut Flour Poster.jpg", alt: "Raga Foods peanut flour poster", type: "image" },
    ],
    videos: [],
  },
  {
    slug: "black-fitness",
    title: "Black Fitness",
    shortTitle: "Black Fitness",
    client: "Black Fitness",
    tag: "Fitness Branding",
    description:
      "High-contrast fitness campaign visual designed for impact, energy, and instant recall.",
    longDescription:
      "A bold single-frame campaign asset for Black Fitness built around strength, performance, and attention-grabbing contrast for fitness-first branding.",
    image: "/assets/projects/black-fitness/Black Fitness.jpg",
    year: "2026",
    stack: ["Fitness Campaign", "Poster Design", "Brand Visual"],
    overview: [
      "Created a punchy brand visual with a strong black-led palette and high-impact composition.",
      "Focused on immediate audience attention and clear communication for promotional use.",
      "Built the artwork to feel energetic, premium, and campaign-ready across digital placements.",
    ],
    deliverables: [
      "Fitness promotional poster",
      "Brand-led campaign artwork",
      "Digital ad visual",
    ],
    tools: ["Photoshop", "Illustrator", "Figma"],
    keywords: ["Black Fitness", "fitness branding", "poster design", "marketing creative"],
    gallery: [
      {
        src: "/assets/projects/black-fitness/Black Fitness.jpg",
        alt: "Black Fitness campaign poster",
        type: "image",
      },
    ],
    videos: [],
  },
  {
    slug: "size-shoez",
    title: "Size Shoez",
    shortTitle: "Size Shoez",
    client: "Size Shoez",
    tag: "Retail Visual",
    description:
      "Retail-first footwear campaign poster designed for product emphasis and quick visual recognition.",
    longDescription:
      "A clean retail campaign visual for Size Shoez, centered on product clarity, brand visibility, and a contemporary fashion-forward presence.",
    image: "/assets/projects/size-shoez/Size.png",
    year: "2026",
    stack: ["Retail Creative", "Product Poster", "Fashion Visual"],
    overview: [
      "Designed a retail-ready poster that keeps the product front and center while preserving brand personality.",
      "Balanced layout simplicity with enough visual energy for quick discovery in social and campaign placements.",
      "Created a composition that supports both digital display and promotional storytelling.",
    ],
    deliverables: [
      "Footwear promotional poster",
      "Retail campaign visual",
      "Digital product artwork",
    ],
    tools: ["Photoshop", "Illustrator", "Figma"],
    keywords: ["Size Shoez", "retail creative", "shoe campaign", "product poster"],
    gallery: [
      {
        src: "/assets/projects/size-shoez/Size.png",
        alt: "Size Shoez campaign poster",
        type: "image",
      },
    ],
    videos: [],
  },
];

export const projectsBySlug = Object.fromEntries(
  featuredProjects.map((project) => [project.slug, project]),
) as Record<string, Project>;

export function getProjectBySlug(slug: string) {
  return projectsBySlug[slug];
}

export function getProjectSiblings(slug: string) {
  const index = featuredProjects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };

  const previous = featuredProjects[(index - 1 + featuredProjects.length) % featuredProjects.length];
  const next = featuredProjects[(index + 1) % featuredProjects.length];
  return { previous, next };
}

export const skills = [
  "UI/UX Design",
  "Creative Direction",
  "Visual Storytelling",
  "Motion Graphics",
  "Brand Identity",
  "Social Media Ads",
  "Web Design",
  "Performance Marketing Creatives",
];

export const projectArchive = [
  {
    title: "Black Fitness",
    category: "Fitness Branding",
    image: "/assets/projects/black-fitness/Black Fitness.jpg",
  },
  {
    title: "Size Shoez",
    category: "Retail Visual",
    image: "/assets/projects/size-shoez/Size.png",
  },
];

export const motionReels = [
  {
    title: "Chennai Silks",
    src: "/assets/videos/Chennai Silks.mp4",
  },
  {
    title: "The Chennai Silks Warrior",
    src: "https://res.cloudinary.com/lpwqe2kj/video/upload/v1783667962/The_Chennai_Silks_Warrior_zpv7tk.mp4",
  },
  {
    title: "Video 2",
    src: "https://res.cloudinary.com/lpwqe2kj/video/upload/v1783666915/Video_2_j6jj0m.mp4",
  },
  {
    title: "Video 3",
    src: "https://res.cloudinary.com/lpwqe2kj/video/upload/v1783666927/Video_3_end5iw.mp4",
  },
];
