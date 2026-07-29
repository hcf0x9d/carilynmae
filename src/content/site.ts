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
export type SiteRoute = "/" | "/voice-work" | "/about" | "/contact";

export type PageDefinition = {
  id: "home" | "voice-work" | "about" | "contact";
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
    id: "voice-work",
    path: "/voice-work",
    navLabel: "Voice work",
    title: "Voice Work | Cari Fukura",
    description:
      "Published audiobook narration and curated demos by Cari Fukura — Christian fiction, inspirational memoir, and faith-centered storytelling.",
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
      href: "/voice-work",
    },
  },
  demos: {
    heading: "Recent samples",
    description: undefined,
    cta: {
      label: "Listen to all demos",
      href: "/voice-work",
    },
  },
  about: {
    heading: "A voice grounded in story",
    description:
      "An audiobook narrator with formal training and a deep love for Christian fiction and inspirational storytelling.",
    cta: {
      label: "Get in touch",
      href: "/contact",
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
  /** Shorter blurb for homepage / list cards when `description` is the full synopsis. */
  summary?: string;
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
  /** Compact-card category eyebrow (falls back to demoCategoryLabels). */
  portfolioEyebrow?: string;
  /** Optional 64px-style thumbnail for compact demo cards. */
  thumbnail?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /** Optional static duration before metadata loads. */
  durationLabel?: string;
  /** What the sample demonstrates — limit to three. */
  highlights?: string[];
  /** Project types where this narration style fits well. */
  bestFor?: string[];
};

/** Default compact-card eyebrows by demo category. */
export const demoCategoryLabels: Record<DemoCategory, string> = {
  "christian-inspirational": "Reflective Memoir",
  "fiction-dialogue": "Fiction Dialogue",
  "historical-fiction": "Historical Fiction",
  nonfiction: "Nonfiction",
};

export type VoiceWorkHeroContent = {
  eyebrow: string;
  /** Plain heading text before the accent span. */
  heading: string;
  /** Accented closing phrase (e.g. "thoughtful voice."). */
  headingAccent: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type BehindTheMicStat = {
  value: string;
  label: string;
};

export type BehindTheMicContent = {
  eyebrow: string;
  quote: string;
  description: string;
  stats: BehindTheMicStat[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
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

export type VoiceWorkPageContent = {
  hero: VoiceWorkHeroContent;
  publishedWork: {
    eyebrow: string;
    heading: string;
  };
  demos: {
    heading: string;
    description: string;
  };
  behindTheMic: BehindTheMicContent;
  cta: ContactCtaContent;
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
    "Warm, thoughtful narration for stories of faith, hope, and emotional depth—bringing characters and meaningful moments to life for listeners.",
  primaryCta: { label: "Listen to samples", href: "#samples" },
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
    author: "Susan Appel",
    status: "published",
    publisher: "Hearthstone Audio",
    genre: "Christian Fiction / Inspirational Fiction",
    summary:
      "A published narration in Christian and inspirational fiction — recorded with warmth, emotional honesty, and respect for the story’s quiet, faith-centered heart.",
    description:
      "One secret. Two lives forever changed.\n\nStephanie grew up cherished yet haunted by questions no one would answer. Carmine’s life, in contrast, was marked by tumult, loss, and an unrelenting search for belonging. They lived as strangers, unaware of each other’s existence—until fate, and a single phone call, brought the truth crashing in. Their discovery binds them in an instant—and alters everything. What the Heart Carries traces their breathtaking discovery and the devastating tragedy that followed.",
    coverImage: {
      src: "/images/audiobooks/what-the-heart-carries.webp",
      alt: "Cover art for What the Heart Carries audiobook",
      width: 880,
      height: 1360,
    },
    publishedDate: "Autumn 2026",
    runtime: "9h 15m",
    listenLabel: "Listen to a sample",
    // audioSampleSrc: TODO — add path when sample is ready
    links: [
      {
        label: "Listen on Audible",
        href: "https://www.audible.com/pd/B0H7SW2DFN/?source_code=AUDFPWS0223189MWU-BK-ACX0-519123&ref=acx_bty_BK_ACX0_519123_pd_us",
      },
    ],
    featured: true,
  },
];

const demoThumb = {
  src: "/images/demos/demo-thumb.webp",
  alt: "Open book with a sprig of lavender",
  width: 256,
  height: 256,
};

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
    portfolioEyebrow: "Reflective Memoir",
    thumbnail: demoThumb,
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
    thumbnail: demoThumb,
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
    thumbnail: demoThumb,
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
    thumbnail: demoThumb,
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

/** Empty until real testimonials are ready — sections stay hidden. */
export const testimonials: TestimonialItem[] = [];

export const testimonialsContent: TestimonialsContent = {
  heading: "What clients say",
  description: "Kind words from authors, publishers, and collaborators.",
};

export const voiceWorkPage: VoiceWorkPageContent = {
  hero: {
    eyebrow: "Audiobook Narration Portfolio",
    heading: "Giving sacred words a",
    headingAccent: "thoughtful voice.",
    description:
      "I specialize in Christian fiction, inspirational memoir, and faith-centered storytelling. Recordings are completed from my professional, purpose-built home studio, delivering acoustic warmth and emotional honesty that honors the heart of your message.",
    image: {
      src: "/images/voice-work/hero-desk.webp",
      alt: "Headphones resting on a stack of books beside a plant on a sunlit desk",
      width: 3600,
      height: 1499,
    },
  },
  publishedWork: {
    eyebrow: "Published Work",
    heading: "Featured Audiobook Release",
  },
  demos: {
    heading: "Curated Narration Demos",
    description:
      "Professionally produced samples spanning reflective inspirational narration, character dialogue, and clear nonfiction delivery.",
  },
  behindTheMic: {
    eyebrow: "Behind the Mic",
    quote:
      "Every finished audiobook is a sacred trust between author and listener.",
    description:
      "With formal vocal training and a deep love for bringing written words to life, I view narration as a dedicated service to the text — focusing on character truth, steady natural pacing, and the quiet spaces of your story.",
    stats: [
      { value: "100%", label: "Punch & Roll Broadcast Quality" },
      {
        value: "Studio",
        label: "Acoustically treated, ultra-low noise floor",
      },
    ],
    image: {
      src: "/images/voice-work/behind-the-mic.webp",
      alt: "Cari Fukura portrait with soft natural light outdoors",
      width: 1000,
      height: 800,
    },
  },
  cta: {
    eyebrow: "Contact",
    heading: "Have a story that needs a voice?",
    description:
      "Whether you’re preparing a first audiobook or expanding an existing list, I welcome conversations with authors and publishers about upcoming narration projects.",
    button: { label: "Get in touch", href: "/contact" },
  },
};

export const audiobooksPortfolioGrowth: AudiobookPortfolioGrowthContent = {
  heading: "A growing collection",
  description:
    "More narration projects are in development. As new titles reach listeners, they’ll join this page — each one representing a collaboration built on warmth, clarity, and care for the author’s voice.",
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
 * Broader voice-over services — surfaced on the homepage under Voice work.
 */
export const services: ServicesContent = {
  eyebrow: "Voice work",
  heading: "Voice over services tailored to your project",
  items: [
    {
      id: "audiobook",
      title: "Audiobook Narration",
      description:
        "Fiction and non-fiction narration with emotional depth and authenticity. Bringing characters and stories to life for listeners.",
      icon: "book",
      href: "/voice-work",
      slug: "audiobook-narration",
      seoTitle: "Audiobook Narrator",
      seoDescription:
        "Warm, thoughtful audiobook narration for fiction and non-fiction titles.",
    },
    {
      id: "elearning",
      title: "E-Learning & Training Content",
      description:
        "Clear, engaging narration for corporate training, online courses, and educational materials that keeps learners focused.",
      icon: "camera",
      href: "/contact",
      slug: "e-learning",
      seoTitle: "E-Learning and Training Voice Over",
      seoDescription:
        "Clear, engaging voice over for online courses, corporate training, and educational content.",
    },
    {
      id: "custom",
      title: "Custom Voice Projects",
      description:
        "Commercials, promotional content, podcast narration, and character voices—versatile work for diverse creative needs.",
      icon: "mic",
      href: "/contact",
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

/** All demos with playable audio for the Voice work compact grid. */
export function getVoiceWorkDemos(): SampleItem[] {
  return demoSamples.filter((sample) => Boolean(sample.audioSrc));
}

export function getDemoEyebrow(sample: SampleItem): string {
  return sample.portfolioEyebrow ?? demoCategoryLabels[sample.demoCategory];
}

/** First external link on an audiobook (e.g. Audible), if any. */
export function getAudiobookExternalHref(
  item: AudiobookItem,
): string | undefined {
  return item.links.find((link) => isExternalLink(link.href))?.href;
}

export function isExternalLink(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}