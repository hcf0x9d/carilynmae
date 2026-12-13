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

export type AuthorTestimonialContent = { quote: string } & (
  | { attribution: string }
  | { name: string; role: string; bookTitle: string }
);

export type SEO = {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage: string;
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
export type SiteRoute = "/" | "/audiobooks/" | "/voice-work/" | "/about/" | "/contact/" | "/privacy/";

export type PageDefinition = {
  id: "home" | "voice-work" | "about" | "contact" | "privacy";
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
    title: "Christian Fiction Audiobook Narrator | Cari Fukura",
    description:
      "I'm Cari Fukura, an audiobook narrator of fiction and nonfiction with a special love for Christian fiction. Listen to my samples and explore my published work.",
    showInNavigation: true,
  },
  {
    id: "voice-work",
    path: "/audiobooks/",
    navLabel: "Audiobooks",
    title: "Audiobook Narration & Voice Samples | Cari Fukura",
    description:
      "Listen to my audiobook narration samples, explore my published titles, and learn about working with me on fiction and nonfiction audiobooks.",
    showInNavigation: true,
  },
  {
    id: "about",
    path: "/about/",
    navLabel: "About",
    title: "About Cari Fukura | Audiobook Narrator & Voice Artist",
    description:
      "I'm Cari Fukura, an audiobook narrator and voice artist. Get to know my background, how I approach narration, and my recording studio.",
    showInNavigation: true,
  },
  {
    id: "contact",
    path: "/contact/",
    navLabel: "Contact",
    title: "Contact Cari Fukura",
    description:
      "Have an audiobook in the works? I'd love to hear about your book and talk about whether my voice is a good fit.",
    showInNavigation: true,
  },
  {
    id: "privacy",
    path: "/privacy/",
    navLabel: "Privacy",
    title: "Privacy Policy | Cari Fukura",
    description: "How my website uses analytics and cookies, what happens when you email me, and how to contact me about privacy.",
    showInNavigation: false,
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
    description: "Explore my published narration in Christian and inspirational fiction.",
    cta: {
      label: "View all audiobooks",
      href: "/audiobooks/",
    },
  },
  demos: {
    heading: "Recent samples",
    description: undefined,
    cta: {
      label: "Listen to all demos",
      href: "/audiobooks/",
    },
  },
  about: {
    heading: "A voice grounded in story",
    description:
      "I'm an audiobook narrator with formal training and a deep love for Christian fiction and inspirational storytelling.",
    cta: {
      label: "Get in touch",
      href: "/contact/",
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

export type AudiobookStatus = "published" | "preorder" | "in-production" | "coming-soon";

export type AudiobookItem = {
  /** Historical book milestone, shown only on the full featured card. */
  milestone?: { emphasis: string; text: string; sourceUrl: string; observedOn: string };
  listenerReview?: { quote: string; attribution: string; rating: number };
  tagline?: string;
  subtitle?: string;
  narrators: string[];
  id: string;
  title: string;
  author: string;
  authorId: string;
  /** Editorial status, changed explicitly when the audiobook is released. */
  status: AudiobookStatus;
  /** Layout-preview entry; replace with confirmed book details before launch. */
  isPlaceholder?: boolean;
  publisher?: string;
  genre?: string;
  description: string;
  /** Shorter blurb for homepage / list cards when `description` is the full synopsis. */
  summary?: string;
  coverImage: {
    /** Book edition used for this cover artwork. */
    sourceUrl?: string;
    avifWidths?: number[];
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

export type AboutBackgroundColumn = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type AboutPageContent = {
  approach: { eyebrow: string; heading: string; paragraphs: string[] };
  background: { eyebrow: string; heading: string; columns: AboutBackgroundColumn[] };
  cta: ContactCtaContent;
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

export type ContactPageContent = {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  email: string;
  emailCtaLabel: string;
  profiles: (Cta & { icon: "acx" | "linkedin" })[];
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
  /** Route or deep link (e.g. `/about/#studio`). */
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
  heading: "Audiobook narration for stories with heart.",
  subheading:
    "Hi, I'm Cari! I narrate fiction and nonfiction, with a special love for Christian fiction and inspirational stories.",
  primaryCta: { label: "Listen to samples", href: "#samples" },
  secondaryCta: { label: "Let's talk", href: "/contact/" },

  image: {
    src: "/images/design/hero.avif",
    alt: "Cari Fukura outdoors in warm golden-hour light, welcoming and approachable",
    width: 1509,
    height: 800,
  },
};

export const audiobooks: AudiobookItem[] = [
  {
    "id": "where-shall-i-flee",
    "tagline": "Emotionally rich historical storytelling with nuanced character voices.",
    "title": "Where Shall I Flee?",
    "subtitle": "",
    "author": "Anne Clare",
    "authorId": "anne-clare",
    "narrators": [siteMeta.name],
    "publisher": "Self-Published",
    "publishedDate": "Nov 1, 2021",
    "runtime": "10h 22m",
    "description": "Historical fiction demands more than reading the words on the page. It calls for distinct character voices, emotional restraint, and the ability to convey both the intimacy of personal struggle and the weight of a larger historical moment. In Where Shall I Flee?, I bring those elements together through nuanced character work and emotionally grounded storytelling, balancing the courage, fear, faith, and uncertainty of wartime life.",
    "status": "published",
    "featured": false,
    "coverImage": {
      "src": "/images/audiobooks/where-shall-i-flee-book.jpg",
      "avifWidths": [144, 256],
      "alt": "Book cover for Where Shall I Flee?",
      "width": 333,
      "height": 500,
      "sourceUrl": "https://www.amazon.com/dp/B09HMLGC4X"
    },
    "links": [{ "label": "Listen to the audiobook", "href": "https://www.audible.com/pd/B0HVSTNDP9" }]
  },
  {
    "id": "heir-apparently",
    "milestone": {
      "emphasis": "Top 20",
      "text": "in its first week on Audible's U.S. Contemporary Audiobooks bestseller chart.",
      "sourceUrl": "https://www.audible.com/charts/best/contemporary-audiobooks/18580623011",
      "observedOn": "2026-12-06"
    },
    "listenerReview": {
      "quote": "“The performance is enthralling… The narrator does a great job with voice variations, especially during conversations.”",
      "attribution": "5-star listener review",
      "rating": 5
    },
    "tagline": "Distinctive characters, playful wit, and expressive ensemble narration.",
    "title": "Heir, Apparently",
    "subtitle": "The Crimson Code, Book 1",
    "author": "Kristen Painter",
    "authorId": "kristen-painter",
    "narrators": [siteMeta.name],
    "publisher": "Sugar Skull Books LLC",
    "publishedDate": "November 30, 2026",
    "runtime": "7h 50m",
    "description": "A lively ensemble cast, sharp humor, and a heroine with plenty of personality make this a wonderful showcase for character-driven narration.",
    "status": "published",
    "featured": true,
    "coverImage": {
      "src": "/images/audiobooks/heir-apparently-book.jpg",
      "avifWidths": [144, 256],
      "alt": "Book cover for Heir, Apparently",
      "width": 333,
      "height": 500,
      "sourceUrl": "https://www.amazon.com/dp/B0HGMVDZ8Q"
    },
    "links": [
      {
        "label": "Listen to the audiobook",
        "href": "https://www.audible.com/pd/B0HMJKPS17"
      }
    ]
  },
  {
    "id": "bad-heir-day",
    "tagline": "Familiar voices, evolving characters, and lively series storytelling.",
    "title": "Bad Heir Day",
    "subtitle": "The Crimson Code, Book 2",
    "author": "Kristen Painter",
    "authorId": "kristen-painter",
    "narrators": [siteMeta.name],
    "publisher": "Sugar Skull Books LLC",
    "publishedDate": "December 31, 2026",
    "runtime": "8h 01m",
    "description": "Returning characters require consistency, familiarity, and room for development. In this second Crimson Code installment, I continue the established character voices while allowing the relationships and personalities to evolve. This performance highlights my ability to sustain character continuity across a series while delivering humor, lively dialogue, and an engaging ensemble performance.",
    "status": "preorder",
    "featured": false,
    "coverImage": {
      "src": "/images/audiobooks/bad-heir-day-book.jpg",
      "avifWidths": [144, 256],
      "alt": "Book cover for Bad Heir Day",
      "width": 333,
      "height": 500,
      "sourceUrl": "https://www.amazon.com/dp/B0HGMTP13M"
    },
    "links": [
      {
        "label": "Preorder the audiobook",
        "href": "https://www.audible.com/pd/B0HRMTJ9P4"
      }
    ]
  },
  {
    "id": "north",
    "tagline": "Dual-narration storytelling with emotional depth and suspense.",
    "title": "North",
    "subtitle": "The Hunt for Alan Martin, Book 1",
    "author": "Susan May Warren",
    "authorId": "susan-may-warren",
    "narrators": ["Mason Yi", siteMeta.name],
    "publisher": "SDG Publishing",
    "publishedDate": "August 12, 2026",
    "runtime": "5h 55m",
    "description": "Dual narration requires a collaborative approach to storytelling, with each narrator contributing a distinct perspective to a unified listening experience. This Christian romantic suspense production demonstrates my experience working within a dual-narrator format, bringing emotional depth, character perspective, and dramatic momentum to my portion of the story.",
    "status": "published",
    "featured": false,
    "coverImage": {
      "src": "/images/audiobooks/north-book.jpg",
      "avifWidths": [144, 256],
      "alt": "Book cover for North",
      "width": 324,
      "height": 500,
      "sourceUrl": "https://www.amazon.com/dp/B0GLLBFH3K"
    },
    "links": [
      {
        "label": "Listen to the audiobook",
        "href": "https://www.audible.com/pd/B0HDZQBX1K"
      }
    ]
  },
  {
    "id": "what-the-heart-carries",
    "tagline": "Warm, heartfelt narration that honors faith, family, and redemption.",
    "title": "What the Heart Carries",
    "subtitle": "One Secret, Two Lives",
    "author": "Susan Appel",
    "authorId": "susan-appel",
    "narrators": [siteMeta.name],
    "publisher": "Lucid Books",
    "publishedDate": "July 7, 2026",
    "runtime": "5h 55m",
    "description": "Some stories call for a quieter kind of performance—one that allows emotion to unfold without overwhelming it. In this faith-centered story of family, loss, and redemption, I focused on warmth, sincerity, and emotional honesty. This narration highlights my ability to handle sensitive material with nuance while honoring the heart of an inspirational story.",
    "status": "published",
    "featured": false,
    "coverImage": {
      "src": "/images/audiobooks/what-the-heart-carries-book.jpg",
      "avifWidths": [144, 256],
      "alt": "Book cover for What the Heart Carries",
      "width": 324,
      "height": 500,
      "sourceUrl": "https://www.amazon.com/dp/163296967X"
    },
    "links": [
      {
        "label": "Listen to the audiobook",
        "href": "https://www.audible.com/pd/B0H7SW2DFN"
      }
    ]
  },
  {
    "id": "experience-the-florida-keys",
    "tagline": "Clear, engaging nonfiction narration with an inviting conversational style.",
    "title": "Experience the Florida Keys",
    "subtitle": "Island Drives, Coral Reefs & Tropical Sunsets",
    "author": "Brian Armstrong",
    "authorId": "brian-armstrong",
    "narrators": [siteMeta.name],
    "publisher": "Indie",
    "publishedDate": "May 15, 2026",
    "runtime": "3h 38m",
    "description": "Nonfiction narration calls for clarity, natural pacing, and an engaging delivery that makes information easy to absorb. In this travel guide, I bring an approachable, conversational quality to practical information and destination details, helping listeners stay engaged while exploring the history, landscapes, and experiences of the Florida Keys.",
    "status": "published",
    "featured": false,
    "coverImage": {
      "src": "/images/audiobooks/experience-the-florida-keys-book.jpg",
      "avifWidths": [144, 256],
      "alt": "Book cover for Experience the Florida Keys",
      "width": 322,
      "height": 500,
      "sourceUrl": "https://www.amazon.com/dp/B0GTX8JHCR"
    },
    "links": [
      {
        "label": "Listen to the audiobook",
        "href": "https://www.audible.com/pd/B0H1S8GHV5"
      }
    ]
  }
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
      "I bring a warm, reflective tone and gentle pacing to this memoir excerpt.",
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
      "I give each character a distinct voice while keeping this exchange conversational and emotionally grounded.",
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
      "I bring a gentle Midwestern influence to this character dialogue, shaping the voices for a historical setting.",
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
      "I use a clear, conversational delivery to make this nonfiction excerpt easy to follow.",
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
      "I specialize in Christian fiction, inspirational memoir, and faith-centered storytelling. I record from my professional, purpose-built home studio, bringing acoustic warmth and emotional honesty that honors the heart of your message.",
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
      "Listen to my samples of reflective inspirational narration, character dialogue, and clear nonfiction delivery.",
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
    button: { label: "Get in touch", href: "/contact/" },
  },
};

export const audiobooksPortfolioGrowth: AudiobookPortfolioGrowthContent = {
  heading: "A growing collection",
  description:
    "I'm working on more narration projects. I'll share new titles here as they reach listeners, each one a collaboration shaped by care for the author's voice.",
};

export const customAuditionCta: AuditionCtaContent = {
  heading: "Need something specific?",
  description:
    "If you’re considering me for a project and would like to hear a particular tone, character style, or passage, I’m happy to provide a short custom audition.",
  button: { label: "Request a custom audition", href: "/contact/" },
};
export const about: AboutContent = {
  eyebrow: "A LITTLE ABOUT ME",
  heading: "Hi, I'm Cari.",
  paragraphs: [
    "I'm an audiobook narrator with a particular love for Christian fiction and stories filled with interesting people, complicated relationships, and a little bit of everything life throws at us. I've always loved a good story, but there's something especially fun about getting to be the person who tells it.",
    "As a narrator, I get to spend time with characters, figure out how they speak, and find the rhythm of a story as it unfolds. And while I love the recording side of things, what keeps me interested is the story itself.",
  ],
  image: {
    src: "/images/design/about-portrait.avif",
    alt: "Cari Fukura standing outdoors among trees",
    width: 366,
    height: 365,
  },
};

export const aboutPage: AboutPageContent = {
  approach: {
    eyebrow: "THE WORK",
    heading: "How I Approach a Book",
    paragraphs: [
      "Before I record, I want to understand the people in the story. Who's speaking? What's happening in the scene? And what might the characters be leaving unsaid?",
      "Those details help shape my choices about pacing, tone, and dialogue. If I've done my job well, listeners won't be thinking about my performance. They'll be caught up in the story.",
    ],
  },
  background: {
    eyebrow: "BACKGROUND & RECORDING",
    heading: "A Little About My Work.",
    columns: [
      {
        id: "performance-background",
        heading: "Performance Background",
        paragraphs: ["I have a B.A. in Vocal Performance, and my background includes stage acting, educational public speaking, and voice coaching."],
      },
      {
        id: "voice-work",
        heading: "Voice Work",
        paragraphs: ["Beyond audiobooks, I've provided narration for educational and training videos, product announcements, and other voice-over projects."],
      },
      {
        id: "studio",
        heading: "Recording & Production",
        paragraphs: [
          "From my home studio, I handle recording, editing, proofing, and mastering. I'm also happy to collaborate with an existing production team.",
        ],
      },
    ],
  },
  cta: {
    eyebrow: "LET'S WORK TOGETHER",
    heading: "I'd Love to Hear About Your Book",
    description: "If you're working on an audiobook and think my voice might be a good fit, let's talk.",
    button: { label: "Get in Touch", href: "/contact/" },
  },
};

export const studio: StudioContent = {
  heading: "Studio",
  intro:
    "I record in my dedicated home studio, with a focus on clarity, consistency, and professional delivery.",
  sections: [
    {
      id: "home-studio",
      heading: "Home Studio",
      paragraphs: [
        "I record from a purpose-built home studio designed for long-form audiobook narration.",
        "TODO — Add details about studio treatment, recording environment, and noise isolation when confirmed.",
      ],
    },
    {
      id: "equipment",
      heading: "Equipment",
      paragraphs: [
        "TODO — List microphone, interface, headphones, and software once confirmed.",
        "I choose my equipment for clean, consistent capture suited to fiction and inspirational narration.",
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
        "I prepare deliverables to meet ACX and publisher audiobook requirements.",
        "TODO — Confirm exact technical specs (sample rate, bit depth, noise floor) before publishing.",
        "I deliver clean, consistently leveled files ready for post-production or direct upload.",
      ],
    },
    {
      id: "turnaround",
      heading: "Turnaround",
      paragraphs: [
        "Turnaround varies by project length and schedule.",
        "TODO — Add typical per-finished-hour or weekly pace expectations once established.",
        "I'm happy to discuss rush timelines for individual projects.",
      ],
    },
  ],
};

export const contactPage: ContactPageContent = {
  eyebrow: "CONTACT",
  heading: "Let's talk.",
  paragraphs: [
    "Have an audiobook or voice-over project in mind? I'd love to hear about it.",
    "If you're reaching out about a book, it's helpful to include the genre, approximate word count, and your timeline. Don't worry if you don't have all the details figured out yet.",
  ],
  email: "hello@carifukura.com",
  emailCtaLabel: "Email me",
  profiles: [
    { label: "Cari Fukura on ACX", href: "https://www.acx.com/narrator?p=A17LWQRXFCIBK", icon: "acx" },
    { label: "Cari Fukura on LinkedIn", href: "https://www.linkedin.com/in/cari-fukura", icon: "linkedin" },
  ],
};

export const contactCta: ContactCtaContent = {
  eyebrow: "Contact",
  heading: "Have a project in mind?",
  description:
    "I’d love to hear about your project and explore how my narration can help bring your story to life.",
  button: { label: "Get in touch", href: "/contact/" },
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
        "I narrate fiction and nonfiction, bringing characters and stories to life with emotional depth and authenticity.",
      icon: "book",
      href: "/audiobooks/",
      slug: "audiobook-narration",
      seoTitle: "Audiobook Narrator",
      seoDescription:
        "I bring warm, thoughtful narration to fiction and nonfiction audiobooks.",
    },
    {
      id: "elearning",
      title: "E-Learning & Training Content",
      description:
        "I bring clear, engaging narration to corporate training, online courses, and educational materials to help keep learners focused.",
      icon: "camera",
      href: "/contact/",
      slug: "e-learning",
      seoTitle: "E-Learning and Training Voice Over",
      seoDescription:
        "I provide clear, engaging voice-over for online courses, corporate training, and educational content.",
    },
    {
      id: "custom",
      title: "Custom Voice Projects",
      description:
        "I also lend my voice to commercials, promotional content, podcasts, and character work.",
      icon: "mic",
      href: "/contact/",
      slug: "custom-projects",
      seoTitle: "Custom Voice Over Projects",
      seoDescription:
        "I bring a warm, versatile voice to commercials, podcasts, promotional work, and creative projects.",
    },
  ],
};

export const structuredData: StructuredDataContent = {
  person: {
    name: siteMeta.name,
    jobTitle: "Audiobook Narrator",
    url: siteMeta.url,
    image: new URL(about.image.src, siteMeta.url).href,
    sameAs: contactPage.profiles.map(profile => profile.href),
  },
};

export const privacyPage = {
  heading: "Privacy Policy",
  sections: [
    {
      heading: "Visiting this site",
      text: "DigitalOcean hosts my site, and Cloudflare helps deliver and protect it. They process information such as your IP address and the files your browser requests. Cloudflare may use cookies to distinguish visitors from automated traffic.",
    },
    {
      heading: "Analytics and cookies",
      text: "I use Google Analytics 4 to see which pages people visit, how far they scroll, which samples they play, and when they click an Audible or email link. Google Analytics may store cookies in your browser to recognize repeat visits. You can block or delete cookies in your browser settings.",
    },
    {
      heading: "Samples and outside links",
      text: "You can play samples directly on this site. If you follow a link to Audible, ACX, or LinkedIn, that site’s privacy policy applies.",
    },
    {
      heading: "Email and privacy questions",
      text: "The email button opens your email app. Analytics records the click without seeing your message. If you send an email, I receive your email address and the details you share so I can respond. You're welcome to contact me with any privacy questions.",
    },
  ],
};

export const notFoundPage = {
  eyebrow: "404",
  heading: "Page not found",
  message: "I couldn’t find that page. You can head home or explore my audiobooks.",
};

export const footer: FooterContent = {
  brand: "Cari Fukura",
  tagline:
    "I narrate fiction and nonfiction, with a special love for Christian fiction and inspirational stories.",
  navHeading: "Explore",
  links: pages.map(page => ({ label: page.navLabel, href: page.path })),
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
  copyright: "Copyright 2026 Carilyn Fukura. All rights reserved.",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function getHomepageFeaturedDemo(): SampleItem | undefined {
  return demoSamples.find((sample) => sample.id === homePage.samples.featuredSampleId);
}

export function getFeaturedAudiobooks(): AudiobookItem[] {
  return audiobooks.filter((book) => book.featured && book.status === "published");
}

export function getPortfolioFeaturedAudiobook(): AudiobookItem | undefined {
  return (
    audiobooks.find((book) => book.featured && book.status === "published") ??
    audiobooks.find((book) => book.status === "published")
  );
}

export function getAdditionalAudiobooks(
  featuredId: string,
): AudiobookItem[] {
  return audiobooks.filter(
    (book) => book.id !== featuredId && (book.status === "published" || book.status === "preorder"),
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

/** Shared UI copy; no page-specific strings live in reusable cards/controls. */
export const interfaceCopy = {
 skipToContent: "Skip to main content",
 home: "home", primaryNavigation: "Primary", mobileNavigation: "Mobile", footerNavigation: "Footer",
 openMenu: "Menu", closeMenu: "Close", headerCta: { label: "Let’s talk", href: "/contact/" },
 featuredBook: "Featured audiobook", writtenBy: "Written by", narratedBy: "Narrated by",
 publisher: "Publisher", release: "Release date", runtime: "Estimated length", newTab: " (opens in a new tab)",
 play: "Play", pause: "Pause", replay: "Replay", seek: "Seek", of: "of",
 audioError: "This sample could not be played. Please try again.", retry: "Retry",
};
export const designAssets = { ctaBackground: "/images/design/cta-background.webp" };
export const homePage = {
 authorTestimonial: {
  eyebrow: "KIND WORDS FROM AN AUTHOR",
  quote: "“Her pacing is thoughtful, and her shifts in tone feel effortless and true to the characters. Cari doesn’t just narrate the book — she gives it breath.”",
  name: "Susan Appel",
  role: "Author of",
  bookTitle: "What the Heart Carries",
 },
 samples: {
  featuredSampleId: "christian-devotional",
  // Replaces the lorem ipsum heading; editorial wording remains reviewable here.
  eyebrow: "Hear my work", heading: "Narration samples",
  description: "Here are a few samples of my narration, from character dialogue to quieter moments and nonfiction.",
  cta: { label: "Additional samples", href: "/audiobooks/#demos" },
 },
 about: {
  eyebrow: "A little about me", heading: "The person behind the microphone",
  paragraphs: [
   "I'm an audiobook narrator with a love for good stories and the people in them. When I'm narrating, I pay attention to the little things—how characters speak, the rhythm of a conversation, and the moments that need a little room to breathe.",
   "Christian fiction is especially close to my heart, but I also narrate nonfiction and take on other voice-over projects, including e-learning and training.",
  ],
  image: { src: "/images/design/portrait.webp", avifWidths: [480, 800], alt: "Cari Fukura standing outdoors among trees", width: 1000, height: 800 },
  links: [{ label: "More about me", href: "/about/" }, { label: "Other voice-over services", href: "/contact/" }],
 },
 cta: { eyebrow: "Let's work together", heading: "Bring your story to life.", description: "Have a book in the works? I'd love to hear about it.", button: { label: "Let’s talk", href: "/contact/" } },
};

export type FaqItem = { id: string; question: string; answer: string | { text: string; href?: string }[]; isDraft?: boolean };
export const audiobookPage = {
  hero: {
    eyebrow: "AUDIOBOOK NARRATION", heading: "Let's talk audiobooks.",
    paragraphs: [
      "I narrate fiction and nonfiction, from Christian fiction and fantasy to devotionals and travel guides. I love the variety, and how each book brings something a little different.",
      "If you're an author or publisher with an audiobook in the works, I'd love to hear about it.",
    ],
    primaryCta: { label: "Listen to samples", href: "#demos" },
    secondaryCta: { label: "Let's talk", href: "/contact/" },
  },
  publishedLabel: "Audiobooks",
  samples: { eyebrow: "VOICE WORK", heading: "Voice over services tailored to your project" },
  process: {
    eyebrow: "FOR AUTHORS & PUBLISHERS", heading: "How do we get started?",
    description: "You don't need to have every detail figured out before reaching out. A few basics will help me understand what you're looking for.",
    steps: [
      { id: "book", heading: "Tell me about your book", description: "Send me the title, genre, approximate word count, and a short synopsis. If you have a particular tone or performance style in mind, I'd love to know that too." },
      { id: "details", heading: "We'll talk about the details", description: "I'll review the information and we can discuss the project, your timeline, and whether my voice is a good fit." },
      { id: "next-steps", heading: "We'll figure out the next steps", description: "If we decide to work together, we'll confirm the scope, schedule, and production expectations before getting started." },
    ],
    testimonial: {
      quote: "“She took time to understand my novel's characters and then gave them each a unique voice that enhanced their personalities.”",
      attribution: "Anne Clare, Author",
    },
    invitation: "If you're considering me for your audiobook, I'd love to learn a little about it.",
    button: { label: "Ask about availability", href: "/contact/" },
  },
  faq: {
    eyebrow: "GOOD TO KNOW", heading: "A Few Common Questions",
    image: { src: "/images/design/faq-portrait.avif", alt: "Cari Fukura outdoors among trees", width: 521, height: 686 },
    items: [
      { id: "authors", question: "Do you work with independent authors?", answer: "Yes. I welcome inquiries from independent authors as well as publishing teams. Send me a little information about your book, and we can talk about whether my voice is a good fit." },
      { id: "services", question: "What's included in your audiobook narration services?", answer: "I can handle the entire audiobook production process, from narration through editing, proofing, and mastering, and deliver finished audio ready for distribution.\n\nIf you're already working with a producer or production team, I'm happy to collaborate with them, too. We can figure out the best approach for your project." },
      { id: "listen", question: "Where can I hear your narration?", answer: [{ text: "You can listen to the " }, { text: "narration samples", href: "#demos" }, { text: " on this page and follow the " }, { text: "published-book links", href: "#published-audiobooks" }, { text: " to explore my audiobook work." }] },
      { id: "audition", question: "Can I request a custom audition?", answer: "Absolutely! I'm happy to provide a custom audition so you can hear how my voice fits your story. Just let me know when you reach out." },
      { id: "romance", question: "Do you narrate romance novels?", answer: "Yes! I'm happy to consider closed-door romance, including stories with plenty of chemistry, romantic tension, and affection, but without explicit sexual scenes. I don't narrate explicit sexual content, so if you're unsure whether your book is a good match, feel free to reach out." },
      { id: "inquiry", question: "What should I include in my inquiry?", answer: "Please share the title, genre, approximate word count, and a short synopsis. If you have a timeline or a particular performance style in mind, include that too." },
      { id: "timeline", question: "How do we plan the recording schedule?", answer: "We'll discuss your timeline and the scope of the project together, then confirm the schedule and production expectations before recording begins." },
      { id: "involvement", question: "How involved can I be in the narration process?", answer: "I welcome input during preparation, including character descriptions, voice preferences, and pronunciation notes.\n\nEarly in the project, I'll provide a recording of the first 15 minutes so you can hear the character voices and overall approach. Once that's approved, I'll take the creative lead for the rest of the book.\n\nAfter recording is complete, the rights holder will have an opportunity to review the finished work and provide feedback." },
    ] satisfies FaqItem[],
  },
  cta: { eyebrow: "LET'S WORK TOGETHER", heading: "Have a manuscript in mind?", description: "I'd love to hear what you're working on.", button: { label: "Let’s talk", href: "/contact/" } },
};

/** Public GA4 configuration; only the production domains collect analytics. */
export const analytics = {
  measurementId: "G-REKCKRSQGG",
  hostnames: ["carifukura.com", "www.carifukura.com"],
};
