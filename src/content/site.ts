/**
 * Site copy and configuration — prefer editing here over components.
 *
 * Architecture:
 * - `pages` is the page registry: real routes, nav labels, and page metadata.
 * - `navigation` is derived from the registry (never from homepage sections).
 * - `homepageSections` holds homepage overview copy and contextual CTAs.
 * - Canonical data arrays (`audiobooks`, `demoSamples`, `testimonials`) are
 *   shared by the homepage and full pages; the homepage selects subsets.
 */

export type SEO = {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
};

export type SiteMeta = {
  name: string;
  siteName: string;
  url: string;
  defaultSeo: SEO;
};

/* ------------------------------------------------------------------ */
/* Page registry and navigation                                        */
/* ------------------------------------------------------------------ */

/**
 * Defines page identity, metadata, and navigation visibility.
 * Page content remains in dedicated content models.
 *
 * The registry must NOT own layout, hero config, sections, rendering,
 * component selection, or page composition — only destinations and SEO.
 */

/** Real site destinations. App Router remains the source of truth for routes. */
export type SiteRoute =
  | "/"
  | "/audiobooks"
  | "/demos"
  | "/about"
  | "/contact";

export type PageDefinition = {
  id: "home" | "audiobooks" | "demos" | "about" | "contact";
  path: SiteRoute;
  navLabel: string;
  title: string;
  description: string;
  showInNavigation: boolean;
};

export const pages: PageDefinition[] = [
  {
    id: "home",
    path: "/",
    navLabel: "Home",
    title: "Cari Fukura | Christian Fiction Audiobook Narrator",
    description:
      "Warm, thoughtful audiobook narration for Christian fiction and inspirational stories.",
    showInNavigation: true,
  },
  {
    id: "audiobooks",
    path: "/audiobooks",
    navLabel: "Audiobooks",
    title: "Audiobooks Narrated by Cari Fukura",
    description:
      "Published audiobook narration by Cari Fukura in Christian fiction and inspirational storytelling.",
    showInNavigation: true,
  },
  {
    id: "demos",
    path: "/demos",
    navLabel: "Demos",
    title: "Narration Demos | Cari Fukura",
    description:
      "Listen to audiobook narration demos featuring Christian inspirational, fiction dialogue, historical fiction, and nonfiction work by Cari Fukura.",
    showInNavigation: true,
  },
  {
    id: "about",
    path: "/about",
    navLabel: "About",
    title: "About Cari Fukura | Audiobook Narrator",
    description:
      "Learn about Cari Fukura’s narration background, storytelling approach, and home studio.",
    showInNavigation: true,
  },
  {
    id: "contact",
    path: "/contact",
    navLabel: "Contact",
    title: "Contact Cari Fukura",
    description:
      "Contact Cari Fukura about audiobook narration for Christian fiction and inspirational stories.",
    showInNavigation: true,
  },
];

export function getPageDefinition(id: PageDefinition["id"]): PageDefinition {
  const page = pages.find((item) => item.id === id);
  if (!page) {
    throw new Error(`Unknown page definition: ${id}`);
  }
  return page;
}

export type NavItem = {
  id: PageDefinition["id"];
  label: string;
  href: SiteRoute;
};

export const navigation: NavItem[] = pages
  .filter((page) => page.showInNavigation)
  .map((page) => ({
    id: page.id,
    label: page.navLabel,
    href: page.path,
  }));

/* ------------------------------------------------------------------ */
/* Homepage overview sections                                          */
/* ------------------------------------------------------------------ */

export type HomepageSectionLink = {
  label: string;
  href: string;
};

export type HomepageSectionsContent = {
  featuredAudiobooks: {
    heading: string;
    description?: string;
    cta: HomepageSectionLink;
  };
  demos: {
    heading: string;
    description?: string;
    cta: HomepageSectionLink;
  };
  about: {
    heading: string;
    description?: string;
    cta: HomepageSectionLink;
  };
};

export const homepageSections: HomepageSectionsContent = {
  featuredAudiobooks: {
    heading: "Featured Audiobooks",
    description: "Published narration in Christian and inspirational fiction.",
    cta: {
      label: "View all audiobooks",
      href: "/audiobooks",
    },
  },
  demos: {
    heading: "Featured Narration Demo",
    description:
      "A sample of warm, reflective narration for faith-centered and inspirational material.",
    cta: {
      label: "Listen to all demos",
      href: "/demos",
    },
  },
  about: {
    heading: "A voice grounded in story",
    description:
      "An audiobook narrator with formal training and a deep love for Christian fiction and inspirational storytelling.",
    cta: {
      label: "Read more about Cari",
      href: "/about",
    },
  },
};

/* ------------------------------------------------------------------ */
/* Content models                                                      */
/* ------------------------------------------------------------------ */

export type Cta = {
  label: string;
  href: string;
};

export type HeroContent = {
  heading: string;
  subheading: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type AudiobookStatus = "published" | "in-production" | "coming-soon";

export type AudiobookItem = {
  id: string;
  title: string;
  author: string;
  status: AudiobookStatus;
  publisher?: string;
  genre?: string;
  description: string;
  coverImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  audioSampleSrc?: string;
  /** Label for the in-card audio player (e.g. "Listen to a sample"). */
  listenLabel?: string;
  links: {
    label: string;
    href: string;
  }[];
  featured?: boolean;
  themes?: string[];
  narrationStyle?: string[];
  publishedDate?: string;
  runtime?: string;
};

export type AudiobookPortfolioGrowthContent = {
  heading: string;
  description: string;
};

export type DemoCategory =
  | "fiction-dialogue"
  | "historical-fiction"
  | "christian-inspirational"
  | "nonfiction";

/** Capability groups for the /demos portfolio page (non-featured samples). */
export type DemoPortfolioGroupId = "fiction-dialogue" | "nonfiction";

export type SampleItem = {
  id: string;
  /** Card heading — the narration style or performance being demonstrated. */
  displayTitle: string;
  /** Audio player label — identifies the actual recording. */
  playerLabel: string;
  /** When set, the demo renders a real audio player. */
  audioSrc?: string;
  /** Shown on the placeholder row when `audioSrc` is omitted. */
  progressLabel?: string;
  /** What the listener is about to hear. */
  description: string;
  demoCategory: DemoCategory;
  /** Featured demos appear in the homepage overview. */
  featured?: boolean;
  /** Optional eyebrow override for the portfolio featured sample. */
  portfolioEyebrow?: string;
  /** Optional static duration before metadata loads. */
  durationLabel?: string;
  /** What the sample demonstrates — limit to three. */
  highlights?: string[];
  /** Project types where this narration style fits well. */
  bestFor?: string[];
};

export type TestimonialItem = {
  id: string;
  quote: string;
  name: string;
  role?: string;
  organization?: string;
};

export type TestimonialsContent = {
  heading: string;
  description?: string;
};

export type StudioSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type StudioContent = {
  heading: string;
  intro: string;
  sections: StudioSection[];
};

export type AboutContent = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type AboutPageContent = {
  approach: {
    heading: string;
    paragraphs: string[];
  };
};

/** Visible page-intro copy (metadata lives in the page registry). */
export type PageIntroContent = {
  eyebrow?: string;
  heading: string;
  description?: string;
  supportingNote?: string;
};

export type AuditionCtaContent = {
  heading: string;
  description: string;
  button: Cta;
};

export type ContactPageSection = {
  heading: string;
  items: string[];
};

export type ContactPageContent = {
  eyebrow: string;
  heading: string;
  intro: string;
  sections: ContactPageSection[];
  email: string;
  emailCtaLabel: string;
  linkedInLabel: string;
  /** Set when a real response-time expectation is established. */
  responseNote?: string;
};

export type ContactCtaContent = {
  eyebrow: string;
  heading: string;
  description: string;
  button: Cta;
};

export type ServiceIconId = "book" | "camera" | "mic";

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconId;
  href: string;
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
};

export type ServicesContent = {
  eyebrow: string;
  heading: string;
  items: ServiceItem[];
};

export type SocialLink = {
  label: string;
  /** Replace TODO placeholders before launch. */
  href: string;
};

export type FooterLink = {
  label: string;
  /** Route or deep link (e.g. `/about#studio`). */
  href: string;
};

export type FooterContent = {
  brand: string;
  tagline: string;
  navHeading: string;
  links: FooterLink[];
  contactHeading: string;
  contact: {
    email: string;
    phone?: string;
    location?: string;
  };
  socialLinks: SocialLink[];
  copyright: string;
};

export type PersonSchemaContent = {
  name: string;
  jobTitle: string;
  email?: string;
  url: string;
  image?: string;
  sameAs?: string[];
};

export type StructuredDataContent = {
  person: PersonSchemaContent;
};

/* ------------------------------------------------------------------ */
/* Site content                                                        */
/* ------------------------------------------------------------------ */

export const siteMeta: SiteMeta = {
  name: "Cari Fukura",
  siteName: "Cari Fukura",
  url: "https://carifukura.com",
  defaultSeo: {
    title: getPageDefinition("home").title,
    description: getPageDefinition("home").description,
    canonicalPath: "/",
    ogImage: "/images/cari-hero.webp",
  },
};

export const hero: HeroContent = {
  heading: "Audiobook Narrator for Christian Fiction & Inspirational Stories",
  subheading:
    "Warm, thoughtful narration for stories of faith, hope, and emotional depth — bringing characters and meaningful moments to life for listeners.",
  primaryCta: { label: "Listen to demos", href: "#samples" },
  secondaryCta: { label: "Get in touch", href: "/contact" },

  image: {
    src: "/images/cari-hero.webp",
    alt: "Cari Fukura outdoors in warm golden-hour light, welcoming and approachable",
    width: 1920,
    height: 1080,
  },
};

export const audiobooks: AudiobookItem[] = [
  {
    id: "what-the-heart-carries",
    title: "What the Heart Carries",
    author: "TODO",
    status: "published",
    genre: "Christian Fiction / Inspirational Fiction",
    description:
      "A published narration in Christian and inspirational fiction — recorded with warmth, emotional honesty, and respect for the story’s quiet, faith-centered heart.",
    coverImage: {
      src: "/images/audiobooks/what-the-heart-carries.webp",
      alt: "Cover art for What the Heart Carries audiobook",
      width: 800,
      height: 1200,
    },
    listenLabel: "Listen to a sample",
    // audioSampleSrc: TODO — add path when sample is ready
    // links: TODO — add Audible URL when available, e.g. { label: "Available on Audible", href: "..." }
    links: [],
    featured: true,
  },
];

export const demoSamples: SampleItem[] = [
  {
    id: "christian-devotional",
    displayTitle: "Faith-Centered Storytelling",
    playerLabel: "Christian Devotional Sample",
    audioSrc: "/audio/christian-devotional-reflection.mp3",
    description:
      "Warm, reflective narration with gentle pacing — drawn from memoir material with an intimate, grounded tone.",
    demoCategory: "christian-inspirational",
    featured: true,
    portfolioEyebrow: "Specialty",
    highlights: ["Reflective delivery", "Gentle pacing", "Intimate tone"],
    bestFor: [
      "Devotionals",
      "Faith-centered nonfiction",
      "Inspirational memoir",
    ],
  },
  {
    id: "fiction-dialog",
    displayTitle: "Contemporary Character Dialogue",
    playerLabel: "Fiction Dialogue Sample",
    audioSrc: "/audio/fiction-dialogue.mp3",
    description:
      "A conversational exchange between two characters with distinct voices and emotionally grounded interaction.",
    demoCategory: "fiction-dialogue",
    featured: true,
    highlights: [
      "Character differentiation",
      "Natural pacing",
      "Emotional interaction",
    ],
    bestFor: [
      "Character-driven fiction",
      "Women’s fiction",
      "Contemporary inspirational fiction",
    ],
  },
  {
    id: "historical-fiction-dialog",
    displayTitle: "Historical Character Dialogue",
    playerLabel: "Historical Fiction Sample",
    audioSrc: "/audio/historicalfiction-dialogue.mp3",
    description:
      "Character dialogue with a gentle Midwestern influence, shaped for a historical setting.",
    demoCategory: "historical-fiction",
    highlights: [
      "Period-appropriate tone",
      "Distinct character voices",
      "Regional vocal influence",
    ],
    bestFor: [
      "Historical novels",
      "Family sagas",
      "Character-driven stories",
    ],
  },
  {
    id: "nonfiction-informative",
    displayTitle: "Informative Nonfiction",
    playerLabel: "Travel & Culture Sample",
    audioSrc: "/audio/nonfiction-informative.mp3",
    description:
      "Clear, approachable narration with conversational pacing and steady information delivery.",
    demoCategory: "nonfiction",
    highlights: [
      "Clear information delivery",
      "Conversational pacing",
      "Accessible tone",
    ],
    bestFor: [
      "Travel & culture",
      "Educational nonfiction",
      "Lifestyle and reference content",
    ],
  },
];

export const demoPortfolioGroups: {
  id: DemoPortfolioGroupId;
  heading: string;
}[] = [
  { id: "fiction-dialogue", heading: "Fiction & Dialogue" },
  { id: "nonfiction", heading: "Nonfiction" },
];

/** Empty until real testimonials are ready — sections stay hidden. */
export const testimonials: TestimonialItem[] = [];

export const testimonialsContent: TestimonialsContent = {
  heading: "What clients say",
  description: "Kind words from authors, publishers, and collaborators.",
};

export const audiobooksPage: PageIntroContent = {
  eyebrow: "Audiobooks",
  heading: "Published Work",
  description:
    "Every finished audiobook is a shared effort — author, publisher, narrator, and listener. These are the published titles I’ve had the privilege to help bring to life, beginning with stories in Christian and inspirational fiction.",
};

export const audiobooksPortfolioGrowth: AudiobookPortfolioGrowthContent = {
  heading: "A growing collection",
  description:
    "More narration projects are in development. As new titles reach listeners, they’ll join this page — each one representing a collaboration built on warmth, clarity, and care for the author’s voice.",
};

export const workTogetherAudiobooksCta: AuditionCtaContent = {
  heading: "Have a story that needs a voice?",
  description:
    "Whether you’re preparing a first audiobook or expanding an existing list, I welcome conversations with authors and publishers about upcoming narration projects.",
  button: { label: "Get in touch", href: "/contact" },
};

export const demosPage: PageIntroContent = {
  eyebrow: "Listen",
  heading: "Narration Portfolio",
  description:
    "Professionally produced samples spanning reflective inspirational narration, character dialogue, and clear nonfiction delivery.",
  supportingNote:
    "Looking for something specific? I’m happy to provide a short custom audition for the right project.",
};

export const customAuditionCta: AuditionCtaContent = {
  heading: "Need something specific?",
  description:
    "If you’re evaluating Cari for a project and would like to hear a particular tone, character style, or passage, she’s happy to provide a short custom audition.",
  button: { label: "Request a custom audition", href: "/contact" },
};

export const about: AboutContent = {
  eyebrow: "About",
  heading: "An audiobook narrator with a passion for storytelling",
  paragraphs: [
    "I'm an audiobook narrator with formal vocal training and a deep love for bringing written words to life. Christian fiction and inspirational stories are where I feel most at home — work that asks for warmth, emotional honesty, and respect for the author's voice.",
    "My goal is simple: to honor your story and connect with listeners in a way that feels genuine, warm, and human.",
  ],
  image: {
    src: "/images/cari-headshot.webp",
    alt: "Cari Fukura portrait with soft natural light",
    width: 800,
    height: 900,
  },
};

export const aboutPage: AboutPageContent = {
  approach: {
    heading: "Narration approach",
    paragraphs: [
      "Narration starts with respect for the story. Before recording, I spend time with the manuscript to understand its characters, pacing, and emotional arc, so the performance feels true to what the author intended.",
      "In the booth, my focus is warmth and honesty: natural, distinct character voices, steady pacing, and a tone that serves the story rather than performing over it.",
    ],
  },
};

export const studio: StudioContent = {
  heading: "Studio",
  intro:
    "A dedicated home studio for audiobook narration, built for clarity, consistency, and professional delivery.",
  sections: [
    {
      id: "home-studio",
      heading: "Home Studio",
      paragraphs: [
        "Recording from a purpose-built home studio designed for long-form audiobook narration.",
        "TODO — Add details about studio treatment, recording environment, and noise isolation when confirmed.",
      ],
    },
    {
      id: "equipment",
      heading: "Equipment",
      paragraphs: [
        "TODO — List microphone, interface, headphones, and software once confirmed.",
        "Equipment is chosen for clean, consistent capture suited to fiction and inspirational narration.",
      ],
    },
    {
      id: "recording-capabilities",
      heading: "Recording Capabilities",
      paragraphs: [
        "Long-form fiction and non-fiction audiobook narration.",
        "Character-driven storytelling with attention to pacing, tone, and emotional nuance.",
        "Source-Connect sessions available upon request — TODO: confirm availability and scheduling.",
      ],
    },
    {
      id: "production-standards",
      heading: "Production Standards",
      paragraphs: [
        "Deliverables prepared to meet ACX and publisher audiobook requirements.",
        "TODO — Confirm exact technical specs (sample rate, bit depth, noise floor) before publishing.",
        "Files delivered clean, consistently leveled, and ready for post-production or direct upload.",
      ],
    },
    {
      id: "turnaround",
      heading: "Turnaround",
      paragraphs: [
        "Turnaround varies by project length and schedule.",
        "TODO — Add typical per-finished-hour or weekly pace expectations once established.",
        "Rush timelines discussed on a project-by-project basis.",
      ],
    },
  ],
};

export const contactPage: ContactPageContent = {
  eyebrow: "Contact",
  heading: "Let’s talk about your audiobook",
  intro:
    "If you’re an author, publisher, or rights holder with a Christian fiction or inspirational title, I’d love to hear from you. A short note about your book is enough to start the conversation.",
  sections: [
    {
      heading: "Projects I welcome",
      items: [
        "Christian fiction and inspirational fiction audiobooks",
        "Faith-based memoir and devotional narration",
        "Publisher and rights-holder audiobook inquiries",
      ],
    },
    {
      heading: "Helpful details to include",
      items: [
        "A brief description of the book and its genre",
        "Approximate word count or finished length",
        "Your timeline or production schedule",
        "Whether you’d like a custom audition sample",
      ],
    },
  ],
  email: "hello@carifukura.com",
  emailCtaLabel: "Email hello@carifukura.com",
  linkedInLabel: "Connect on LinkedIn",
  // responseNote: TODO — add expected response time once established.
};

export const contactCta: ContactCtaContent = {
  eyebrow: "Contact",
  heading: "Have a project in mind?",
  description:
    "I’d love to hear about your project and explore how my narration can help bring your story to life.",
  button: { label: "Get in touch", href: "/contact" },
};

/**
 * Broader voice-over services. Not currently surfaced on the homepage
 * (audiobook-first positioning); kept for a potential services page.
 */
export const services: ServicesContent = {
  eyebrow: "Voice work",
  heading:
    "Voice over services for audiobooks, training, and custom storytelling projects",
  items: [
    {
      id: "audiobook",
      title: "Audiobook Narration",
      description:
        "Fiction and non-fiction audiobook narration with warmth, clarity, and emotional depth that brings stories to life.",
      icon: "book",
      href: "/audiobook-narration",
      slug: "audiobook-narration",
      seoTitle: "Audiobook Narrator",
      seoDescription:
        "Warm, thoughtful audiobook narration for fiction and non-fiction titles.",
    },
    {
      id: "elearning",
      title: "Training & Education",
      description:
        "Clear, engaging voice over for corporate training, online courses, and educational content that keeps learners focused.",
      icon: "camera",
      href: "/e-learning",
      slug: "e-learning",
      seoTitle: "E-Learning and Training Voice Over",
      seoDescription:
        "Clear, engaging voice over for online courses, corporate training, and educational content.",
    },
    {
      id: "custom",
      title: "Custom Voice Projects",
      description:
        "Voice over for commercials, promotional content, podcast narration, and character-driven creative projects.",
      icon: "mic",
      href: "/custom-projects",
      slug: "custom-projects",
      seoTitle: "Custom Voice Over Projects",
      seoDescription:
        "Warm, versatile voice over for commercials, podcasts, promotional work, and creative projects.",
    },
  ],
};

export const structuredData: StructuredDataContent = {
  person: {
    name: "Cari Fukura",
    jobTitle: "Audiobook Narrator",
    email: "hello@carifukura.com",
    url: "https://carifukura.com",
    image: "/images/cari-voice-artist-headshot.webp",
    sameAs: ["https://www.linkedin.com/in/cari-fukura"],
  },
};

export const footer: FooterContent = {
  brand: "Cari Fukura",
  tagline:
    "Audiobook narrator for Christian fiction and inspirational stories — warm, thoughtful narration for published work.",
  navHeading: "Explore",
  links: [
    ...navigation.map((item) => ({ label: item.label, href: item.href })),
    { label: "Studio", href: "/about#studio" },
  ],
  contactHeading: "Get in touch",
  contact: {
    email: "hello@carifukura.com",
  },
  socialLinks: [
    {
      label: "/in/cari-fukura",
      href: "https://www.linkedin.com/in/cari-fukura",
    },
  ],
  copyright: "© 2026 Cari Fukura. All rights reserved.",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function getHomepageFeaturedDemo(): SampleItem | undefined {
  return demoSamples.find((sample) => sample.id === "christian-devotional");
}

export function getFeaturedAudiobooks(): AudiobookItem[] {
  return audiobooks.filter((book) => book.featured);
}

export function getPortfolioFeaturedAudiobook(): AudiobookItem | undefined {
  return (
    audiobooks.find((book) => book.featured && book.status === "published") ??
    audiobooks.find((book) => book.status === "published")
  );
}

export function getAdditionalPublishedAudiobooks(
  featuredId: string,
): AudiobookItem[] {
  return audiobooks.filter(
    (book) => book.id !== featuredId && book.status === "published",
  );
}

export function getFeaturedSamples(): SampleItem[] {
  return demoSamples.filter((sample) => sample.featured);
}

export function getPortfolioFeaturedSample(): SampleItem {
  const sample = demoSamples.find(
    (item) => item.demoCategory === "christian-inspirational",
  );
  if (!sample) {
    throw new Error("Portfolio featured sample not found");
  }
  return sample;
}

export function getSamplesByPortfolioGroup(
  groupId: DemoPortfolioGroupId,
): SampleItem[] {
  return demoSamples.filter((sample) => {
    if (sample.demoCategory === "christian-inspirational") return false;
    if (groupId === "fiction-dialogue") {
      return (
        sample.demoCategory === "fiction-dialogue" ||
        sample.demoCategory === "historical-fiction"
      );
    }
    return sample.demoCategory === "nonfiction";
  });
}

export function isExternalLink(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}
