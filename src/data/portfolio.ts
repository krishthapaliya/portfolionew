export interface StatItem {
  id: number;
  value: string;
  label: string;
  sublabel: string;
  iconKey: "cube" | "spark" | "layout" | "terminal";
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  slug: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  repoUrl: string;
  liveUrl: string;
  accent: string;
  highlights: string[];
  codeSnippet: string;
  darkImage: string;
  lightImage?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  current?: boolean;
}

export interface TestimonialItem {
  id: number;
  content: string;
  author: string;
  role: string;
  handle: string;
  platform: "github" | "tweet" | "linkedin";
  profileUrl: string;
}

export const DEVELOPER = {
  name: "Krish Thapaliya",
  handle: "KRISH.DEV",
  domain: "krishthapaliya.com.np",
  website: "https://krishthapaliya.com.np",
  email: "ramthapaliya8888@gmail.com",
  phone: "+977 9806810904",
  phoneRaw: "9806810904",
  role: "Full Stack Developer & Digital Craftsman",
  location: "Nepal // UTC+5:45",
  availability: "Open to full-stack engineering roles & product builds",
  github: "https://github.com/krishthapaliya",
  linkedin: "https://www.linkedin.com/in/krish-thapaliya-083853250/",
  facebook: "https://www.facebook.com/ram.thapaliya.5283/",
  leetcode: "https://leetcode.com/krishthapaliya",
};

export const ROTATING_HERO_WORDS = [
  "web apps",
  "interfaces",
  "APIs",
  "experiences",
] as const;

export const HERO_HIGHLIGHTS = [
  "3+ Years Experience",
  "React & Next.js",
  "Based in Nepal",
] as const;

export const STATS_DATA: StatItem[] = [
  {
    id: 1,
    value: "3+",
    label: "Years Building",
    sublabel: "Startups, enterprise & studios",
    iconKey: "terminal",
  },
  {
    id: 2,
    value: "95%",
    label: "Tailwind Mastery",
    sublabel: "Responsive & accessible UI",
    iconKey: "layout",
  },
  {
    id: 3,
    value: "14+",
    label: "Core Technologies",
    sublabel: "React, Next.js, Node & DBs",
    iconKey: "cube",
  },
  {
    id: 4,
    value: "100%",
    label: "User-Centric",
    sublabel: "Clean architecture & testing",
    iconKey: "spark",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ecommerce-platform",
    index: "01",
    name: "Full-Stack E-Commerce",
    slug: "E-COMMERCE",
    category: "COMMERCE & PAYMENTS",
    year: "2025",
    tagline:
      "End-to-end online storefront with product discovery, cart state, auth, and Stripe checkout.",
    description:
      "Engineered a scalable commerce application pairing a responsive React storefront with an Express and MongoDB backend, complete with JWT authentication and Stripe webhook verification.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe API"],
    metrics: [
      { label: "Checkout Flow", value: "Stripe" },
      { label: "Auth Layer", value: "JWT" },
      { label: "Database", value: "MongoDB" },
    ],
    repoUrl: "https://github.com/krishthapaliya",
    liveUrl: "https://krishthapaliya.com.np",
    accent: "#a3ff12",
    highlights: [
      "Persistent shopping cart, inventory validation & order history",
      "Secure Stripe PaymentIntent integration with webhook sync",
      "RESTful Express API with role-based admin catalog controls",
    ],
    codeSnippet: `app.post("/api/checkout", requireAuth, async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: mapCartItems(req.body.items),
  });
  res.json({ url: session.url });
});`,
    darkImage: "/projects/ecommerce.jpg",
  },
  {
    id: "school-management",
    index: "02",
    name: "School Management System",
    slug: "SCHOOL-APP",
    category: "EDTECH WORKFLOWS",
    year: "2025",
    tagline:
      "Interactive administrative & academic workspace built with TypeScript, Redux, and Firebase.",
    description:
      "Built a structured portal to streamline student records, attendance analytics, timetable grids, and drag-and-drop classroom organization with real-time synchronization.",
    stack: ["TypeScript", "React", "Redux", "Firebase", "React DnD"],
    metrics: [
      { label: "Type Safety", value: "Strict TS" },
      { label: "Realtime Sync", value: "Firebase" },
      { label: "Scheduling", value: "Drag & Drop" },
    ],
    repoUrl: "https://github.com/krishthapaliya",
    liveUrl: "https://krishthapaliya.com.np",
    accent: "#38bdf8",
    highlights: [
      "Centralized Redux Toolkit state for rosters, grades & attendance",
      "Drag-and-drop timetable & classroom assignment via React DnD",
      "Instant Firestore listeners for live administrative updates",
    ],
    codeSnippet: `const [, dropRef] = useDrop(() => ({
  accept: "STUDENT_CARD",
  drop: (item: StudentDragItem) =>
    dispatch(assignToSection({ id: item.id, section })),
}));`,
    darkImage: "/projects/school-management.jpg",
    lightImage: "/projects/light/school-management.jpg",
  },
  {
    id: "billing-software",
    index: "03",
    name: "Billing & Invoicing SaaS",
    slug: "BILLING",
    category: "FINTECH & TAXATION",
    year: "2025",
    tagline:
      "Automated invoicing engine with GST/tax breakdowns, revenue charts, and payout tracking.",
    description:
      "Designed a financial operations dashboard for generating compliant invoices, reconciling tax slabs, and monitoring paid, pending, and overdue collections in real time.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Tax Engine", value: "GST / VAT" },
      { label: "Database", value: "PostgreSQL" },
      { label: "Exports", value: "PDF / CSV" },
    ],
    repoUrl: "https://github.com/krishthapaliya",
    liveUrl: "https://krishthapaliya.com.np",
    accent: "#a3ff12",
    highlights: [
      "Automated CGST / SGST / IGST invoice calculation & ledger",
      "Interactive revenue collections chart & overdue reminders",
      "Role-based client billing portals with instant PDF receipts",
    ],
    codeSnippet: `const invoice = await billing.createInvoice({
  clientId,
  taxScheme: "GST_18",
  items: lineItems,
  autoRemindOverdue: true,
});`,
    darkImage: "/projects/billing-software.jpg",
  },
  {
    id: "pos-terminal",
    index: "04",
    name: "Point of Sale (POS)",
    slug: "POS-SYSTEM",
    category: "RETAIL & CHECKOUT",
    year: "2025",
    tagline:
      "Touch-optimized retail terminal with barcode search, live order receipt, and split payments.",
    description:
      "Built a fast browser-based POS workspace supporting keyboard shortcuts, SKU barcode scanning, split tender checkout, and instant thermal receipt printing.",
    stack: ["React", "TypeScript", "Express", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Lookup", value: "Ctrl+K SKU" },
      { label: "Payments", value: "Split / NFC" },
      { label: "Sync", value: "Offline-First" },
    ],
    repoUrl: "https://github.com/krishthapaliya",
    liveUrl: "https://krishthapaliya.com.np",
    accent: "#38bdf8",
    highlights: [
      "Instant barcode & SKU filtering with keyboard shortcuts",
      "Live itemized order queue with hold, clear & split tender",
      "Real-time stock deduction & end-of-shift register reports",
    ],
    codeSnippet: `await pos.chargeOrder({
  registerId: "REG-04",
  tenders: [{ type: "CARD", amount: 25.0 }, { type: "CASH", amount: 14.78 }],
});`,
    darkImage: "/projects/pos-system.jpg",
    lightImage: "/projects/light/pos-system.jpg",
  },
  {
    id: "travel-agency",
    index: "05",
    name: "Travel Agency Portal",
    slug: "TRAVEL-AGENCY",
    category: "BOOKING & TOURISM",
    year: "2024",
    tagline:
      "Curated expedition & flight booking platform built for Himalayan tour operators.",
    description:
      "Crafted a high-converting travel booking experience featuring multi-tab package/flight search, itinerary showcases, and guest booking management.",
    stack: ["Next.js", "Tailwind CSS", "Motion", "Node.js", "MongoDB"],
    metrics: [
      { label: "Search", value: "Multi-Tab" },
      { label: "Packages", value: "Dynamic" },
      { label: "UI Motion", value: "60 FPS" },
    ],
    repoUrl: "https://github.com/krishthapaliya",
    liveUrl: "https://krishthapaliya.com.np",
    accent: "#a3ff12",
    highlights: [
      "Unified search bar across Packages, Flights, and Alpine Stays",
      "Editorial destination cards with dynamic pricing & availability",
      "SEO-optimized Next.js landing pages for Himalayan treks",
    ],
    codeSnippet: `const trips = await searchExpeditions({
  region: "Himalayas, Nepal",
  guests: 2,
  dateRange: ["2026-10-14", "2026-10-24"],
});`,
    darkImage: "/projects/travel-agency.jpg",
    lightImage: "/projects/light/travel-agency.jpg",
  },
  {
    id: "news-portal",
    index: "06",
    name: "Editorial News Portal",
    slug: "NEWS-PORTAL",
    category: "DIGITAL PUBLISHING",
    year: "2024",
    tagline:
      "High-speed publishing platform with breaking ticker, category feeds, and custom CMS.",
    description:
      "Developed a responsive digital newsroom featuring server-rendered article pages, live breaking tickers, trending sidebars, and an editorial publishing CMS.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "REST API"],
    metrics: [
      { label: "Rendering", value: "SSR / ISR" },
      { label: "Editorial", value: "Custom CMS" },
      { label: "SEO Score", value: "100/100" },
    ],
    repoUrl: "https://github.com/krishthapaliya",
    liveUrl: "https://krishthapaliya.com.np",
    accent: "#f59e0b",
    highlights: [
      "Breaking news marquee & real-time markets sidebar widget",
      "Multi-column editorial grid with instant category filtering",
      "Custom rich-text CMS workflow for journalists & editors",
    ],
    codeSnippet: `export async function generateStaticParams() {
  const articles = await cms.getLatestSlugs({ limit: 100 });
  return articles.map((slug) => ({ slug }));
}`,
    darkImage: "/projects/news-portal.jpg",
    lightImage: "/projects/light/news-portal.jpg",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "Startup & Product Teams",
    period: "2023 — PRESENT",
    summary:
      "Shipping fast, accessible React & Next.js web applications backed by Node.js, PostgreSQL, and MongoDB.",
    current: true,
  },
  {
    role: "Software Engineer",
    company: "Enterprise Web Systems",
    period: "2022 — 2023",
    summary:
      "Collaborated across large corporate teams building tested REST/GraphQL APIs with Jest and React Testing Library.",
  },
  {
    role: "Frontend & UI Engineer",
    company: "Student-Led Design Studio",
    period: "2021 — 2022",
    summary:
      "Translated Figma prototypes into pixel-accurate Tailwind CSS interfaces and motion-driven portfolios.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    content:
      "Krish brings sharp UI instincts together with clean full-stack execution. Our React & Node delivery velocity jumped immediately.",
    author: "Kiran Thapaliya",
    role: "Co-Creator, AgroConnect",
    handle: "@kiran_dev",
    platform: "github",
    profileUrl: "https://github.com/krishthapaliya",
  },
  {
    id: 2,
    content:
      "Thoughtful component structure, strong TypeScript discipline, and great eye for responsive Tailwind layouts.",
    author: "Rupesh Thapaliya",
    role: "Project Collaborator",
    handle: "@rupesh_t",
    platform: "github",
    profileUrl: "https://github.com/krishthapaliya",
  },
  {
    id: 3,
    content:
      "From Figma wireframes to Stripe checkout and MongoDB APIs, Krish owns features end to end with zero friction.",
    author: "Aarav Sharma",
    role: "Product Lead",
    handle: "@aarav_builds",
    platform: "linkedin",
    profileUrl: "https://krishthapaliya.com.np",
  },
  {
    id: 4,
    content:
      "The School Management workspace handled complex Redux state and drag-and-drop scheduling effortlessly.",
    author: "Nisha Adhikari",
    role: "Frontend Engineer",
    handle: "@nisha_ui",
    platform: "tweet",
    profileUrl: "https://krishthapaliya.com.np",
  },
  {
    id: 5,
    content:
      "Reliable collaborator across both fast startup sprints and structured codebases with thorough Jest test coverage.",
    author: "Suman Gurung",
    role: "Senior Software Engineer",
    handle: "@sumang_sys",
    platform: "linkedin",
    profileUrl: "https://krishthapaliya.com.np",
  },
];
