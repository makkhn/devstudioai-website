import { publicSiteHostname } from "@/lib/public-site";

// ─── Brand ────────────────────────────────────────────────────────────────────
export const brandName = "devstudioai";
export const fullBrandName = "devstudioai";
export const brandTagline = "AI Studio";

export const siteDescription =
  "AI automation systems, custom software, workflow tools, and AI assistants built for real businesses.";

// ─── Navigation ───────────────────────────────────────────────────────────────
export const navigation = [
  { label: "What we build", href: "/#services" },
  { label: "Products", href: "/#products" },
  { label: "Custom builds", href: "/#custom" },
] as const;

export const primaryCtaLabel = "Start a project";
export const primaryCtaHref = "mailto:info@mydevstudio.co.uk";

// ─── Hero ─────────────────────────────────────────────────────────────────────
export const heroContent = {
  eyebrow: "AI Studio",
  titleLine1: "We build the AI",
  titleLine2: "your business runs on.",
  sub: "Automation tools, custom software, and AI assistants — purpose-built for businesses that can't afford to stand still.",
  primaryCta: { label: "Start a project", href: "mailto:info@mydevstudio.co.uk" },
  secondaryCta: { label: "See our work", href: "#products" },
} as const;

// ─── Demo / Showcase ──────────────────────────────────────────────────────────
export const demoContent = {
  eyebrow: "In action",
  title: "Ready to stop wasting time on manual document sorting?",
  sub: "If you or your team are still manually organising invoices, contracts, reports, videos, images, spreadsheets or incoming files — we can fix that.",
} as const;

// ─── Services / What we build ─────────────────────────────────────────────────
export const servicesContent = {
  eyebrow: "Capabilities",
  title: "What we build.",
} as const;

export const servicesList = [
  {
    number: "01",
    title: "AI Automation",
    description:
      "Intelligent workflows that eliminate repetitive work and scale your operations without scaling headcount.",
  },
  {
    number: "02",
    title: "Custom Software",
    description:
      "Bespoke tools built exactly for how your business works — not a template, not a workaround.",
  },
  {
    number: "03",
    title: "AI Agents",
    description:
      "Autonomous agents that know your business, execute tasks, and take action on your behalf — 24/7.",
  },
  {
    number: "04",
    title: "Workflow Tools",
    description:
      "Internal platforms that connect your team, data, and processes into one smooth operation.",
  },
  {
    number: "05",
    title: "Custom Apps",
    description:
      "Full-stack web and mobile applications designed around your users and shipped to production fast.",
  },
] as const;

// ─── Outcomes ─────────────────────────────────────────────────────────────────
export const outcomesContent = {
  eyebrow: "Results",
  title: "What changes.",
} as const;

export const outcomesList = [
  { metric: "10×", label: "Faster processes", sub: "Workflows that took hours, done in seconds." },
  { metric: "40%", label: "Cost reduction", sub: "Automation that replaces manual work at scale." },
  { metric: "In seconds", label: "Avg. delivery", sub: "From brief to live — not months, seconds." },
  { metric: "100%", label: "Custom built", sub: "Every system tailored to your exact requirements." },
] as const;

// ─── Products ─────────────────────────────────────────────────────────────────
export const productsContent = {
  eyebrow: "Selected builds",
  title: "What we've shipped.",
  lead: "From AI products to bespoke client systems — real software built for real businesses.",
} as const;

export const sortoAiProduct = {
  category: "Flagship product",
  title: "SortoAI",
  subtitle: "Apple-notarised file automation for busy teams",
  summary:
    "SortoAI helps businesses organise incoming documents, media, folders, and support files through one approval-first desktop workflow with rules, audit history, duplicates, cleanup, and built-in AI assistance.",
  detailHref: "/products/sortoai",
  screenshot: "/images/sorto-tour/sorto-dashboard-real.png",
  trustBadges: [
    "Apple notarised",
    "Apple Developer Program enrolled",
    "Android store ready",
    "Signed releases",
    "Secure release preparation",
    "Safety-certified delivery",
  ],
  homepagePoints: [
    "Approval-first file automation",
    "Rules, cleanup, duplicates, and audit visibility",
    "AI assistant built directly into the workflow",
  ],
} as const;

export type ProjectPage = {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  status: string;
  availability: string;
  pricing?: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  tags: string[];
  outcomes: string[];
  promoSections: Array<{
    title: string;
    body: string;
  }>;
  accent: "default" | "gold" | "cyan";
  appStoreReady?: boolean;
  heroImage?: string;
  icon?: string;
  articleHref?: string;
  promoVideo?: string;
  storeListings?: Array<{
    label: string;
    title: string;
    href?: string;
  }>;
  screenshots?: Array<{
    src: string;
    alt: string;
    caption?: string;
    width: number;
    height: number;
  }>;
};

export const projectPages = [
  {
    slug: "signal",
    category: "AI chart intelligence",
    title: "SIGNAL",
    subtitle: "AI trading analysis with signals, risk, and journal workflows",
    summary:
      "SIGNAL brings market analysis, trade signals, position planning, and trade journaling into one focused product experience for active traders.",
    status: "Completed build",
    availability: "Subscription product",
    pricing: "£4.99 per month",
    primaryCta: { label: "Enquire about SIGNAL", href: "mailto:info@mydevstudio.co.uk" },
    secondaryCta: { label: "Start a similar build", href: "mailto:info@mydevstudio.co.uk" },
    tags: ["AI analysis", "Live data", "Risk tools", "Journal"],
    outcomes: [
      "AI-assisted chart and trade context analysis",
      "Signal workflow designed around decision speed",
      "Risk calculation and journal capture in one place",
      "Premium subscription-ready product structure",
    ],
    promoSections: [
      {
        title: "Built for faster trading decisions",
        body: "The product is structured around the moments traders repeat every day: read the chart, understand the setup, calculate risk, record the result, and improve the next decision.",
      },
      {
        title: "Ready for product-led marketing",
        body: "This subpage gives SIGNAL room for screenshots, pricing, demo clips, feature sections, and conversion copy without crowding the devstudioai homepage.",
      },
    ],
    accent: "gold",
  },
  {
    slug: "estateos",
    category: "Estate agent app",
    title: "EstateOS",
    subtitle: "A command centre for modern estate agency teams",
    summary:
      "EstateOS gives estate agents a purpose-built operating layer for CRM, viewing management, tasks, pipeline visibility, and day-to-day client follow-up.",
    status: "Completed build",
    availability: "Bespoke client system",
    primaryCta: { label: "Discuss EstateOS", href: "mailto:info@mydevstudio.co.uk" },
    secondaryCta: { label: "Build a CRM", href: "mailto:info@mydevstudio.co.uk" },
    tags: ["CRM", "Pipeline", "Viewings", "Tasks"],
    outcomes: [
      "Centralised property and client workflow",
      "Viewing and task management for busy teams",
      "Sales pipeline designed for quick scanning",
      "Admin experience tailored to agency operations",
    ],
    promoSections: [
      {
        title: "Built around agency workflow",
        body: "Instead of forcing teams into a generic CRM, EstateOS keeps the core estate agency jobs visible: leads, properties, appointments, next actions, and sales progress.",
      },
      {
        title: "A better home for detailed promotion",
        body: "Feature walkthroughs, interface screenshots, client outcomes, and sales copy can live here while the homepage remains a sharp overview of the studio's work.",
      },
    ],
    accent: "default",
  },
  {
    slug: "mot-garage",
    category: "Automotive service app",
    title: "MOT GARAGE",
    subtitle: "Booking and customer workflow software for garages",
    summary:
      "MOT GARAGE connects customer booking, push notifications, WhatsApp workflows, and admin operations for automotive service teams.",
    status: "Completed build",
    availability: "Bespoke app system",
    primaryCta: { label: "Discuss MOT GARAGE", href: "mailto:info@mydevstudio.co.uk" },
    secondaryCta: { label: "Build a service app", href: "mailto:info@mydevstudio.co.uk" },
    tags: ["Booking", "Notifications", "WhatsApp", "Admin"],
    outcomes: [
      "Customer booking flow for service and MOT jobs",
      "Push notifications for timely updates",
      "WhatsApp-connected communication workflow",
      "Admin layer for managing incoming requests",
    ],
    promoSections: [
      {
        title: "Less admin, clearer customer updates",
        body: "The app is designed to reduce back-and-forth by making booking, reminders, and customer communication feel like one connected workflow.",
      },
      {
        title: "Room for garage-specific proof",
        body: "This page can hold screenshots, process videos, booking demos, testimonials, and local service messaging without overwhelming the main site.",
      },
    ],
    accent: "default",
  },
  {
    slug: "storynook-ai",
    category: "Live app",
    title: "StoryNook AI",
    subtitle: "Kids bedtime story app",
    summary:
      "StoryNook AI is a live app-store product for families, using AI-generated bedtime stories, child-friendly reading flows, offline illustrations, and a premium subscription experience.",
    status: "Live on app stores",
    availability: "Consumer app",
    pricing: "£4.99 per month",
    primaryCta: { label: "Add store links", href: "mailto:info@mydevstudio.co.uk" },
    secondaryCta: { label: "Request promo assets", href: "mailto:info@mydevstudio.co.uk" },
    tags: ["App Store", "Google Play", "Bedtime stories", "Ages 1-10"],
    outcomes: [
      "AI-generated bedtime stories for children",
      "Premium reading experience for families",
      "Offline illustration support",
      "Store-ready subscription positioning",
    ],
    promoSections: [
      {
        title: "A dedicated app-store campaign page",
        body: "StoryNook AI now has its own landing page ready for app screenshots, store badges, demo videos, parent-facing benefits, and subscription messaging.",
      },
      {
        title: "Built for family-friendly promotion",
        body: "The copy keeps the product clear and gentle while leaving space for proper app-store links and promotional material once those assets are added.",
      },
    ],
    accent: "cyan",
    appStoreReady: true,
  },
  {
    slug: "clinicos",
    category: "Clinic app",
    title: "ClinicOS",
    subtitle: "Patient booking and branded clinic admin",
    summary:
      "ClinicOS gives clinics a patient-facing PWA for bookings, branded communication, push notifications, and admin workflows.",
    status: "Completed build",
    availability: "Bespoke clinic system",
    primaryCta: { label: "Discuss ClinicOS", href: "mailto:info@mydevstudio.co.uk" },
    secondaryCta: { label: "Build a clinic app", href: "mailto:info@mydevstudio.co.uk" },
    tags: ["Booking", "Notifications", "Admin", "PWA"],
    outcomes: [
      "Patient-facing booking workflow",
      "Branded clinic experience",
      "Push notifications for appointments and updates",
      "Admin tools for clinic operations",
    ],
    promoSections: [
      {
        title: "Made for service-led clinics",
        body: "ClinicOS focuses on the practical clinic workflow: booking, communicating, managing demand, and giving patients a smoother digital experience.",
      },
      {
        title: "A page for demos and vertical-specific copy",
        body: "This page can expand with screenshots, patient journeys, booking examples, and industry-specific messaging while keeping the homepage compact.",
      },
    ],
    accent: "default",
  },
  {
    slug: "osteopath-clinic",
    category: "Clinic app",
    title: "Osteopath Clinic",
    subtitle: "Booking, intake, and session management for an osteopath practice",
    summary:
      "Osteopath Clinic is a practice-focused app covering bookings, client intake, appointment preparation, and session management.",
    status: "Completed build",
    availability: "Bespoke practice app",
    primaryCta: { label: "Discuss this build", href: "mailto:info@mydevstudio.co.uk" },
    secondaryCta: { label: "Build a practice app", href: "mailto:info@mydevstudio.co.uk" },
    tags: ["Booking", "Intake", "Sessions", "Practice management"],
    outcomes: [
      "Booking workflow for treatment sessions",
      "Client intake capture before appointments",
      "Session management for practitioners",
      "Practice-specific interface and admin flow",
    ],
    promoSections: [
      {
        title: "A focused app for a focused practice",
        body: "The build keeps the patient journey and practitioner workflow close together, reducing scattered admin around bookings and session preparation.",
      },
      {
        title: "Ready for case-study expansion",
        body: "The subpage gives the project its own home for screenshots, booking-flow demos, practice outcomes, and service-specific promotion.",
      },
    ],
    accent: "default",
  },
  {
    slug: "trading-bot",
    category: "Trading automation",
    title: "Trading Bot",
    subtitle: "React dashboard, VPS automation, and specialist API execution",
    summary:
      "A trading automation system covering dashboard control, VPS deployment, and API execution across crypto, forex, stocks, and shares.",
    status: "Completed build",
    availability: "Specialist automation",
    primaryCta: { label: "Discuss automation", href: "mailto:info@mydevstudio.co.uk" },
    secondaryCta: { label: "Start a specialist build", href: "mailto:info@mydevstudio.co.uk" },
    tags: ["Crypto", "Forex", "Stocks", "Shares", "VPS"],
    outcomes: [
      "React dashboard for control and monitoring",
      "VPS automation for always-on execution",
      "Specialist exchange and broker API workflows",
      "Multi-market automation architecture",
    ],
    promoSections: [
      {
        title: "Automation that stays operational",
        body: "The project combines an operator-facing dashboard with the infrastructure needed for repeatable automated execution.",
      },
      {
        title: "A better place for technical detail",
        body: "This page can carry architecture notes, workflow visuals, dashboard screenshots, and risk disclaimers without cluttering the studio homepage.",
      },
    ],
    accent: "gold",
  },
] satisfies ProjectPage[];

export const products = [
  {
    category: "AI chart intelligence",
    title: "SIGNAL",
    copy: "AI analysis, trade signals, risk calculations, and a journal in one workflow.",
    tags: ["AI analysis", "Live data", "Journal"],
    price: "£4.99",
    priceNote: "Per month",
    cta: "View project",
    href: "/products/signal",
    tone: "gold" as const,
  },
  {
    category: "Estate agent app",
    title: "EstateOS",
    copy: "Estate agent command centre with CRM, viewings, tasks, and a modern sales pipeline.",
    tags: ["CRM", "Pipeline", "Viewings"],
    cta: "View project",
    href: "/products/estateos",
    tone: "default" as const,
  },
  {
    category: "App",
    title: "MOT GARAGE",
    copy: "Automotive service app with booking, push notifications, and WhatsApp-connected workflows.",
    tags: ["Booking", "Notifications", "Admin"],
    cta: "View project",
    href: "/products/mot-garage",
    tone: "default" as const,
  },
  {
    category: "App",
    title: "StoryNook AI",
    subtitle: "Kids Bedtime Story App",
    copy: "AI-generated bedtime stories for children with offline illustrations and a premium reading experience.",
    tags: ["Bedtime stories", "Offline", "Ages 1-10"],
    price: "£4.99",
    priceNote: "Per month",
    cta: "View live app",
    href: "/products/storynook-ai",
    tone: "cyan" as const,
  },
  {
    category: "App",
    title: "ClinicOS",
    copy: "Patient-facing clinic PWA with booking, push notifications, and branded admin.",
    tags: ["Booking", "Notifications", "Admin"],
    cta: "View project",
    href: "/products/clinicos",
    tone: "default" as const,
  },
  {
    category: "App",
    title: "Osteopath Clinic",
    copy: "Clinic app for an osteopath practice with booking, intake, and session management.",
    tags: ["Booking", "Intake", "Sessions"],
    cta: "View project",
    href: "/products/osteopath-clinic",
    tone: "default" as const,
  },
  {
    category: "App",
    title: "Trading Bot",
    copy: "Trading bot with React dashboard, VPS automation, and specialist API execution across crypto, forex, stocks, and shares.",
    tags: ["Crypto", "Forex", "Stocks", "Shares"],
    cta: "View project",
    href: "/products/trading-bot",
    tone: "gold" as const,
  },
  {
    category: "Custom build",
    title: "Your build.",
    copy: "Need something bespoke? We build apps, automation systems, internal tools, and full-stack products to spec.",
    tags: ["Full stack", "Automation", "Fast delivery"],
    price: "From £500",
    priceNote: "Project-based pricing",
    cta: "Start a project",
    href: "mailto:info@mydevstudio.co.uk",
    tone: "cyan" as const,
  },
] as const;

// ─── Custom / Bespoke ─────────────────────────────────────────────────────────
export const customContent = {
  eyebrow: "Bespoke builds",
  titleLead: "Your idea.",
  titleAccent: " Our execution.",
  sub: "Every business has a problem no off-the-shelf tool can solve. We build the thing that doesn't exist yet.",
} as const;

export const customFeatureList = [
  "Private AI models trained on your proprietary data",
  "Custom automation for your exact workflow",
  "Internal tools your team actually wants to use",
  "CRM integrations, dashboards, and APIs",
  "Ongoing development and support",
] as const;

// ─── Final CTA ────────────────────────────────────────────────────────────────
export const finalCtaContent = {
  eyebrow: "Let's build",
  title: "Ready to build?",
  copy: "Tell us what you need. We'll handle the rest.",
  primaryCta: { label: "Start a project", href: "mailto:info@mydevstudio.co.uk" },
  secondaryCta: { label: "Book a call", href: "mailto:info@mydevstudio.co.uk" },
} as const;

// ─── Footer ───────────────────────────────────────────────────────────────────
export const footerBrandStatement =
  "AI systems built for businesses that mean business.";
export const footerCommercialLine = "UK-based. Remote-first. Results-focused.";

export const footerContactLinks = [
  { label: "info@mydevstudio.co.uk", href: "mailto:info@mydevstudio.co.uk" },
] as const;

export const footerColumns = [
  {
    title: "Build",
    links: [
      { label: "AI Automation", href: "/#services" },
      { label: "Custom Software", href: "/#services" },
      { label: "AI Assistants", href: "/#services" },
      { label: "Workflow Tools", href: "/#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "SortoAI", href: "/products/sortoai" },
      { label: "StoryNook AI", href: "/products/storynook-ai" },
      { label: "Products", href: "/#products" },
      { label: "Custom builds", href: "/#custom" },
      { label: "Start a project", href: "mailto:info@mydevstudio.co.uk" },
    ],
  },
] as const;

export const footerMeta = {
  copyright: `© ${new Date().getFullYear()} devstudioai. All rights reserved.`,
  domain: publicSiteHostname,
} as const;
