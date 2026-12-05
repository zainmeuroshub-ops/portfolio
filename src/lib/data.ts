/**
 * Single source of truth for all portfolio content.
 * Everything here is taken from Zain's real background — the UI, the SEO
 * metadata and the AI assistant's knowledge base all read from this file.
 * Edit here, and every section updates.
 */

import type { LogoKey } from "@/components/ui/TechLogo";

export const profile = {
  name: "Zain Mehmood",
  firstName: "Zain",
  title: "Full Stack Software Engineer",
  tagline: "Senior Web Developer at EurosHub",
  summary:
    "I build complete web applications, from React and Next.js interfaces to Python, FastAPI and Node.js backends, plus Shopify and WordPress sites when a business needs a store or a CMS.",
  email: "zainmehmood986@gmail.com",
  location: "Islamabad, Pakistan",
  // Confirm these two URLs — taken from Zain's existing resume text.
  github: "https://github.com/zain-mehmood",
  linkedin: "https://www.linkedin.com/in/zain-mehmood-a42213277",
  cv: {
    href: "/resume/Zain_Mehmood_Full_Stack_Developer_CV.pdf",
    fileName: "Zain_Mehmood_Full_Stack_Developer_CV.pdf",
  },
  photo: "/images/zain-mehmood.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zainmehmood.dev",
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "ai-lab", label: "AI Lab" },
  { id: "ai-hub", label: "AI Knowledge Hub" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  intro: [
    "I'm a full stack software engineer with more than three years of professional experience. Today I work as a Senior Web Developer at EurosHub. Before that, I spent close to three years at Pixako Technologies working across the whole stack, from React interfaces to Node.js, GraphQL and Amazon S3.",
    "I like building things other developers can reuse, such as shared components and form engines, and APIs that send only the data a screen needs. Lately I've also been exploring how AI can make web apps more useful.",
  ],
  highlights: [
    "Senior Web Developer at EurosHub",
    "Production apps used across multiple sites",
    "Scalable frontend and backend systems",
    "Reusable architecture and fast performance",
  ],
};

/** Every figure below comes from real, shipped work. */
export const stats = [
  { value: 3, suffix: "+", label: "Years of experience", detail: "Professional software development since 2023" },
  { value: 10000, suffix: "+", label: "Documents managed", detail: "Amazon S3-backed document management" },
  { value: 15, suffix: "+", label: "Sites with access control", detail: "Multi-site permission model" },
  { value: 8, suffix: "+", label: "Dynamic field types", detail: "Reusable form framework" },
  { value: 40, prefix: "~", suffix: "%", label: "Fewer duplicate templates", detail: "Reduced duplicate template creation" },
  { value: 25, prefix: "~", suffix: "%", label: "Smaller API payloads", detail: "Improved API payload size" },
] as const;

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Python"
  | "Databases & Cloud"
  | "E-commerce & CMS"
  | "Tools & DevOps"
  | "AI & Emerging"
  | "Competencies";

export interface Skill {
  name: string;
  category: SkillCategory;
  /** key into components/ui/TechLogo — an official Simple Icons mark, or a neutral icon */
  logo: LogoKey;
}

export const skills: Skill[] = [
  { name: "React.js", category: "Frontend", logo: "react" },
  { name: "Next.js", category: "Frontend", logo: "nextjs" },
  { name: "TypeScript", category: "Frontend", logo: "typescript" },
  { name: "JavaScript", category: "Frontend", logo: "javascript" },
  { name: "Redux", category: "Frontend", logo: "redux" },
  { name: "Material UI", category: "Frontend", logo: "mui" },
  { name: "Tailwind CSS", category: "Frontend", logo: "tailwind" },
  { name: "HTML5", category: "Frontend", logo: "html5" },
  { name: "CSS3", category: "Frontend", logo: "css" },
  { name: "Bootstrap", category: "Frontend", logo: "bootstrap" },

  { name: "Node.js", category: "Backend", logo: "nodejs" },
  { name: "Express.js", category: "Backend", logo: "express" },
  { name: "Python", category: "Backend", logo: "python" },
  { name: "REST APIs", category: "Backend", logo: "rest" },
  { name: "GraphQL", category: "Backend", logo: "graphql" },
  { name: "Apollo Client", category: "Backend", logo: "apollo" },

  { name: "FastAPI", category: "Python", logo: "fastapi" },
  { name: "Pydantic", category: "Python", logo: "pydantic" },
  { name: "SQLAlchemy", category: "Python", logo: "sqlalchemy" },
  { name: "Alembic", category: "Python", logo: "migrations" },
  { name: "Pandas", category: "Python", logo: "pandas" },
  { name: "NumPy", category: "Python", logo: "numpy" },
  { name: "Python REST APIs", category: "Python", logo: "pyrest" },
  { name: "Data Processing", category: "Python", logo: "dataproc" },
  { name: "Authentication (JWT)", category: "Python", logo: "jwt" },

  { name: "MongoDB", category: "Databases & Cloud", logo: "mongodb" },
  { name: "PostgreSQL", category: "Databases & Cloud", logo: "postgresql" },
  { name: "Supabase", category: "Databases & Cloud", logo: "supabase" },
  { name: "SQL", category: "Databases & Cloud", logo: "sql" },
  { name: "Mongoose", category: "Databases & Cloud", logo: "mongoose" },
  { name: "NoSQL", category: "Databases & Cloud", logo: "nosql" },
  { name: "Amazon S3", category: "Databases & Cloud", logo: "s3" },

  { name: "Shopify", category: "E-commerce & CMS", logo: "shopify" },
  { name: "Shopify Liquid", category: "E-commerce & CMS", logo: "liquid" },
  { name: "WordPress", category: "E-commerce & CMS", logo: "wordpress" },
  { name: "WooCommerce", category: "E-commerce & CMS", logo: "woocommerce" },
  { name: "CMS Development", category: "E-commerce & CMS", logo: "cms" },
  { name: "Admin Panel Development", category: "E-commerce & CMS", logo: "admin" },

  { name: "Git", category: "Tools & DevOps", logo: "git" },
  { name: "GitHub", category: "Tools & DevOps", logo: "github" },
  { name: "npm", category: "Tools & DevOps", logo: "npm" },
  { name: "Webpack", category: "Tools & DevOps", logo: "webpack" },
  { name: "Docker", category: "Tools & DevOps", logo: "docker" },
  { name: "Postman", category: "Tools & DevOps", logo: "postman" },
  { name: "VS Code", category: "Tools & DevOps", logo: "vscode" },
  { name: "AWS", category: "Tools & DevOps", logo: "aws" },
  { name: "Vercel", category: "Tools & DevOps", logo: "vercel" },

  { name: "Generative AI", category: "AI & Emerging", logo: "genai" },
  { name: "LLM API Integration", category: "AI & Emerging", logo: "llm" },
  { name: "AI Chatbots", category: "AI & Emerging", logo: "chatbot" },
  { name: "AI-powered Applications", category: "AI & Emerging", logo: "aiapps" },
  { name: "Prompt Engineering", category: "AI & Emerging", logo: "prompt" },
  { name: "Three.js", category: "AI & Emerging", logo: "threejs" },
  { name: "React Three Fiber", category: "AI & Emerging", logo: "r3f" },

  { name: "PWA", category: "Competencies", logo: "pwa" },
  { name: "Offline synchronization", category: "Competencies", logo: "offline" },
  { name: "Access control", category: "Competencies", logo: "access" },
  { name: "UI/UX optimization", category: "Competencies", logo: "uiux" },
  { name: "Performance optimization", category: "Competencies", logo: "perf" },
];

export const skillCategories: SkillCategory[] = [
  "Frontend",
  "Backend",
  "Python",
  "Databases & Cloud",
  "E-commerce & CMS",
  "Tools & DevOps",
  "AI & Emerging",
  "Competencies",
];

/**
 * Skills shown on the stylised CV preview. Deliberately fixed to what the real CV
 * lists — new portfolio technologies are not added to the CV automatically.
 */
export const cvSkills = [
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Redux",
  "Material UI",
  "Bootstrap",
  "HTML5",
  "CSS3",
  "Node.js",
  "Express.js",
  "GraphQL",
] as const;

/** Python / FastAPI backend architecture, as shown in the Skills section. */
export const pythonArchitecture: { layer: string; detail: string; logo: LogoKey }[] = [
  { layer: "API routes", detail: "FastAPI routers, REST + CRUD endpoints", logo: "fastapi" },
  { layer: "Docs", detail: "Auto-generated OpenAPI schema & Swagger UI", logo: "swagger" },
  { layer: "Auth", detail: "JWT verification as a route dependency", logo: "jwt" },
  { layer: "Validation", detail: "Pydantic request & response models", logo: "pydantic" },
  { layer: "Services", detail: "Business logic, Pandas / NumPy processing", logo: "pandas" },
  { layer: "ORM", detail: "SQLAlchemy models & sessions", logo: "sqlalchemy" },
  { layer: "Database", detail: "PostgreSQL, schema versioned with Alembic", logo: "postgresql" },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
  type?: string;
  current?: boolean;
  /** official company website — only set when real */
  website?: string;
  /** optional path to a company logo in /public; a monogram is shown otherwise */
  logo?: string;
  summary: string;
  highlights: string[];
  /** names matching a skill in `skills` render with that skill's logo */
  stack: string[];
}

/** Newest first. */
export const experience: Experience[] = [
  {
    role: "Senior Web Developer",
    company: "EurosHub",
    website: "https://www.euroshub.net/",
    period: "14 September 2026 to Present",
    location: "Saddar, Rawalpindi, Pakistan",
    current: true,
    summary:
      "I build full stack web applications with Python and FastAPI backends and Next.js and React frontends, along with Shopify stores and WordPress sites.",
    highlights: [
      "Full stack web application development",
      "Python backend development",
      "FastAPI REST API development",
      "Shopify store development and customization",
      "WordPress website development",
      "Next.js application development",
      "React.js frontend development",
      "API integration",
      "Database management",
      "Backend architecture",
      "E-commerce development",
      "CMS development",
      "Responsive UI/UX development",
      "Performance optimization",
      "Admin panel and content management system development",
    ],
    stack: ["Python", "FastAPI", "Next.js", "React.js", "Shopify", "WordPress", "REST APIs", "Admin Panel Development"],
  },
  {
    role: "Associate Software Engineer",
    company: "Pixako Technologies (Pvt.) Ltd.",
    period: "May 2024 to 30 August 2026",
    location: "Islamabad, Pakistan",
    summary:
      "Built production features used every day, from user onboarding and document management to offline PWA workflows.",
    highlights: [
      "User invitation and onboarding workflows",
      "Amazon S3 document management supporting 10,000+ documents",
      "Multi-site document sharing with access control across 15+ sites",
      "Permission-based template management",
      "Offline-first PWA functionality",
      "Dynamic reusable form framework with 8+ field types",
      "GraphQL integration with a Node.js backend",
    ],
    stack: ["GraphQL", "Node.js", "Amazon S3", "PWA", "Access control"],
  },
  {
    role: "Web Development Intern",
    company: "Pixako Technologies (Pvt.) Ltd.",
    period: "November 2023 to May 2024",
    summary: "Built responsive React.js interfaces and integrated them with REST APIs.",
    highlights: [
      "Responsive React.js interfaces",
      "REST API integration",
      "Cross-browser development",
    ],
    stack: ["React.js", "REST APIs", "Responsive UI"],
  },
  {
    role: "Intern Developer",
    company: "DevArx",
    period: "August 2023 to August 2025",
    type: "Part-time",
    summary: "Built reusable UI and API integrations as part of an agile team.",
    highlights: [
      "Reusable UI components",
      "JavaScript development",
      "API integrations",
      "Agile team collaboration",
    ],
    stack: ["JavaScript", "API integrations", "Agile"],
  },
];

export type ProjectCategory = "Full Stack" | "AI" | "SaaS" | "E-commerce" | "CMS" | "Chrome Extensions";
export type ProjectStatus = "Completed" | "In Progress" | "Concept";

export const projectCategories: ProjectCategory[] = ["Full Stack", "AI", "SaaS", "E-commerce", "CMS", "Chrome Extensions"];

export interface Project {
  id: string;
  title: string;
  /** short descriptor shown after the title, e.g. "Shopify E-commerce" */
  subtitle?: string;
  stackLabel: string;
  description: string;
  details: string;
  features: string[];
  tech: string[];
  /** Only set when a real, public URL exists. Never invent one. */
  demoUrl?: string;
  repoUrl?: string;
  accent: [string, string];
  visual: "jobs" | "rides" | "crud" | "stocks" | "laptops" | "editor" | "invoice" | "tabs" | "tabinfo" | "cms";
  categories: ProjectCategory[];
  /** Only set where the status is known. Left out rather than guessed. */
  status?: ProjectStatus;
  /** e.g. "Team project", "Client work" */
  context?: string;
  /** bento tile size */
  size: "lg" | "md" | "sm";
  architecture?: { overview?: string; frontend?: string[]; backend?: string[]; database?: string[] };
  challenges?: { challenge: string; solution: string }[];
  /** scope that is designed but not built yet — always labelled as planned */
  plannedFeatures?: string[];
  /** disclaimer shown prominently in the case study */
  note?: string;
  /** sample catalogue for e-commerce demos — clearly labelled as sample data */
  sampleCatalog?: { name: string; segment: string; specs: string }[];
}

export const projects: Project[] = [
  {
    id: "psl-stock-lab",
    title: "PSL: Pakistan Stock Lab",
    subtitle: "Financial analytics platform",
    stackLabel: "Next.js, FastAPI, PostgreSQL",
    description:
      "A stock-market analytics platform for the Pakistan Stock Exchange with company research, screeners, ratio analysis and portfolio tracking, backed by a Python indicator engine.",
    details:
      "PSL is a financial analytics platform built as a team project. A Next.js + TypeScript frontend gives investors a market dashboard, company profiles with financial statements and ratio analysis, a stock screener, side-by-side comparison and a portfolio tracker. A separate FastAPI service computes technical indicators from historical price data with Pandas and NumPy and stores them in PostgreSQL, while a headless CMS powers the admin side. It is an analytics software project and does not give investment advice.",
    features: [
      "Market dashboard and company profiles with financial statements",
      "Ratio analysis and a stock screener with CSV export",
      "Compare up to four companies side by side",
      "Portfolio tracker with CSV / XLSX / PDF import",
      "Watchlists, dividends, alerts and investment calculators",
      "Rule-based stock scoring with transparent formulas and no external AI APIs",
      "News feed with sentiment tagging",
      "Admin panel for managing content",
    ],
    tech: ["Next.js", "TypeScript", "Material UI", "Supabase", "FastAPI", "Python", "Pandas", "NumPy", "SQLAlchemy", "PostgreSQL", "Docker"],
    accent: ["#22C55E", "#2563EB"],
    visual: "stocks",
    categories: ["Full Stack", "SaaS"],
    status: "In Progress",
    context: "Team project",
    size: "lg",
    architecture: {
      overview:
        "Three parts: a Next.js web app, a FastAPI indicator engine and a headless CMS. They share PostgreSQL, with Supabase handling authentication.",
      frontend: ["Next.js + TypeScript", "Material UI", "TanStack Query & Table", "Recharts", "Zustand", "Zod"],
      backend: ["FastAPI (Python)", "Pandas & NumPy indicator engine", "Pydantic 2 settings & schemas", "JWT verification of Supabase tokens", "APScheduler daily jobs", "Rate limiting", "Dockerised, CI with pytest / ruff / mypy"],
      database: ["PostgreSQL", "SQLAlchemy 2", "Supabase Auth & user data"],
    },
    challenges: [
      {
        challenge: "Computing indicators over roughly 2.5 million daily price rows without running out of memory or losing progress on a crash.",
        solution:
          "Process one symbol at a time in batches of 25 and commit per symbol, so a run is crash-safe and resumable. Calculations are versioned, so a formula change recomputes cleanly.",
      },
      {
        challenge: "Keeping the daily update fast across 860+ listed symbols.",
        solution: "The scheduled job recomputes only the symbols affected by new data instead of the whole market.",
      },
      {
        challenge: "Avoiding formula drift between screens.",
        solution: "Indicator and ratio formulas live in a single source of truth in the backend, and every screen reads from it.",
      },
    ],
    note: "Software project, not financial advice. Charts and figures in these visuals are illustrative, not live market data.",
  },
  {
    id: "creative-studio",
    title: "Creative Studio",
    subtitle: "Canva-inspired design editor",
    stackLabel: "Next.js, Fabric.js, Supabase",
    description:
      "A browser-based design editor with a multi-page canvas, real-time collaboration, AI-assisted tools and multi-format export. Inspired by tools like Canva; original UI and assets.",
    details:
      "Creative Studio is a design editor that runs entirely in the browser. Designs are multi-page canvases of shapes, text, images, video, charts and tables, edited with undo/redo and saved automatically. Teams can edit together in real time, leave comments and restore earlier versions. An AI Magic Studio connects to image-generation and background-removal providers through server-side adapters. The interface and assets are original. It is inspired by tools like Canva, not a copy of them.",
    features: [
      "Multi-page editor: shapes, text, images, video, audio, charts, tables, frames and drawing",
      "Undo / redo history and autosave",
      "Real-time multiplayer editing",
      "Comments and version history",
      "AI Magic Studio: image generation and background removal via server-side adapters",
      "Export to PNG, JPG, SVG, PDF, PPTX, GIF and MP4",
      "Presentation mode, share and embed links",
      "Teams and an admin console",
    ],
    tech: ["Next.js", "TypeScript", "Material UI", "Fabric.js", "Supabase", "Zustand", "Yjs", "TanStack Query", "Zod"],
    accent: ["#8B5CF6", "#EC4899"],
    visual: "editor",
    categories: ["Full Stack", "AI", "SaaS"],
    status: "In Progress",
    size: "md",
    architecture: {
      overview: "A Next.js app with typed API routes, Supabase for data, auth, storage and realtime, and a Fabric.js canvas engine on the client.",
      frontend: ["Next.js 14 + TypeScript", "Material UI", "Fabric.js canvas", "Zustand + zundo (undo/redo)", "Yjs over Supabase Realtime", "TanStack Query"],
      backend: ["~50 API routes on one typed route helper", "Zod validation on every route", "Per-route auth modes and rate limiting", "Provider adapters for AI tools, off by default"],
      database: ["Supabase Postgres with row-level security", "Supabase Storage for assets", "Supabase Realtime channels"],
    },
    challenges: [
      {
        challenge: "Saving large designs reliably without overwriting a collaborator's work.",
        solution: "Autosave with backoff that pauses while offline, plus version checks that detect conflicts (HTTP 409) instead of silently overwriting.",
      },
      {
        challenge: "Keeping dozens of API routes consistent and secure.",
        solution: "Every route goes through one helper that applies Zod validation, auth and rate limiting, and row-level security protects every table.",
      },
      {
        challenge: "Optional third-party integrations that may not be configured.",
        solution: "Unconfigured integrations return an explicit NOT_CONFIGURED response, and the UI handles it gracefully.",
      },
    ],
    note: "Billing is scaffolded in code but no live payment processing is claimed. AI tools need provider keys configured server-side.",
  },
  {
    id: "laptop-store",
    title: "Premium Laptop Store",
    subtitle: "Shopify e-commerce",
    stackLabel: "Shopify, Liquid, Online Store 2.0",
    description:
      "A custom Shopify theme for a laptop retailer with spec-driven filtering, side-by-side comparison, a mega menu and a cart drawer, built on Online Store 2.0.",
    details:
      "A Shopify storefront built for selling laptops, extending the Dawn theme with custom Liquid sections and snippets. Laptop specifications are stored as structured metafields with preset values, which powers consistent filtering, a specs table on every product page and a comparison tool. The theme covers the full browsing journey, from homepage and collections through to product pages, the cart and help pages.",
    features: [
      "Sticky header, mega menu and predictive search",
      "Collections for gaming, business, student and ultrabook laptops, with spec filters and sorting",
      "Mobile filter drawer",
      "Product page with gallery, specs table, variants and buy-now",
      "Compare up to three laptops, with a 'show only differences' toggle",
      "Wishlist saved on the device and a cart drawer",
      "SEO structured data (JSON-LD) and performance tuning",
      "Order tracking, buying guide and FAQ pages",
    ],
    tech: ["Shopify", "Liquid", "Online Store 2.0", "JSON templates", "Metafields", "JavaScript", "CSS"],
    accent: ["#7AB55C", "#22D3EE"],
    visual: "laptops",
    categories: ["E-commerce", "CMS"],
    status: "In Progress",
    context: "Client work",
    size: "lg",
    architecture: {
      overview: "A Shopify Online Store 2.0 theme built from Liquid sections and snippets, JSON templates and metafields, with no separate build step.",
      frontend: ["Liquid sections & snippets", "JSON templates editable in the theme editor", "Vanilla JavaScript components (cart drawer, compare, wishlist)", "Responsive CSS"],
      backend: ["Shopify platform (catalogue, checkout, orders)", "Search & Discovery filters"],
      database: ["Product metafields: brand, processor, RAM, storage, GPU, display, refresh rate, battery"],
    },
    challenges: [
      {
        challenge: "Filters break when the same spec is typed differently on different products (e.g. '16GB' vs '16 GB').",
        solution: "Spec metafields use preset choices, so every product uses identical values and filters stay consistent.",
      },
      {
        challenge: "Comparing laptops with dozens of near-identical specs.",
        solution: "A compare view for up to three models with a 'show only differences' toggle.",
      },
      {
        challenge: "Showing reviews without fabricating them.",
        solution: "The theme has an integration point for a reviews app instead of placeholder ratings.",
      },
    ],
    note: "Sample catalogue for demonstration. No live payment processing is claimed. Checkout is handled by Shopify on the store itself.",
    sampleCatalog: [
      { name: "MacBook Air", segment: "Ultrabook", specs: "Apple silicon, 13 to 15\", all-day battery" },
      { name: "MacBook Pro", segment: "Creator", specs: "Apple silicon, 14 to 16\", Liquid Retina XDR" },
      { name: "Dell XPS", segment: "Ultrabook", specs: "Intel Core, InfinityEdge display" },
      { name: "HP Spectre", segment: "Business / convertible", specs: "Intel Core, OLED options" },
      { name: "Lenovo ThinkPad", segment: "Business", specs: "Intel or AMD, durable keyboard" },
      { name: "ASUS ROG", segment: "Gaming", specs: "NVIDIA GeForce RTX, high refresh rate" },
    ],
  },
  {
    id: "invoiceflow",
    title: "InvoiceFlow",
    subtitle: "Smart invoicing portal",
    stackLabel: "Next.js, Supabase, MUI X",
    description:
      "An invoicing portal that calculates agency bills from usage data, previews them with charts, and generates PDF and Excel invoices with secure, expiring download links.",
    details:
      "InvoiceFlow automates monthly agency billing. Each agency has an agreement type (prorated per user, tiered, per booking, combined or referral-based), and the billing rules are pure, unit-tested functions. Admins preview an invoice (summary, users, bookings and graphs), save drafts, then generate PDF and Excel files, email them and mark them paid. The server always recalculates totals rather than trusting the browser.",
    features: [
      "Five agreement types, implemented as unit-tested pure functions",
      "Invoice preview with summary, user, booking and graph tabs",
      "Drafts, with one invoice per agency per billing period",
      "PDF and Excel generation stored in a private bucket",
      "Expiring signed download links (10 minutes)",
      "Email delivery of invoices",
      "Mark invoices paid or unpaid; paid invoices cannot be deleted",
      "User sync from an identity provider's bulk export, with monthly snapshots",
    ],
    tech: ["Next.js", "React", "TypeScript", "Material UI", "MUI X", "Supabase", "PostgreSQL", "React Hook Form", "Zod", "SWR"],
    accent: ["#2563EB", "#22D3EE"],
    visual: "invoice",
    categories: ["Full Stack", "SaaS"],
    status: "In Progress",
    context: "Client work",
    size: "md",
    architecture: {
      overview: "A Next.js app on Supabase. Billing logic is isolated in pure functions, and file generation and secrets stay server-side.",
      frontend: ["Next.js + React 19", "Material UI + MUI X DataGrid & Charts", "React Hook Form + Zod", "SWR + Axios"],
      backend: ["Next.js route handlers", "Billing engine (pure, unit-tested functions)", "PDF (@react-pdf/renderer) and Excel (exceljs) generation", "Transactional email"],
      database: ["Supabase Postgres with row-level security", "Private storage bucket + signed URLs", "Monthly user snapshots"],
    },
    challenges: [
      {
        challenge: "Billing rules differ per agency and must be exactly right.",
        solution: "Each agreement type is a pure function with unit tests, so the maths can be verified independently of the UI.",
      },
      {
        challenge: "A user could tamper with totals in the browser.",
        solution: "The server recalculates every total from source data before saving or generating an invoice.",
      },
      {
        challenge: "Invoices are sensitive documents.",
        solution: "Files live in a private bucket and are only reachable through signed links that expire after 10 minutes.",
      },
    ],
    note: "No payment gateway integration. An admin records payment manually.",
  },
  {
    id: "tabpilot",
    title: "TabPilot",
    subtitle: "Smart multi-tab manager",
    stackLabel: "Chrome Extension, Manifest V3",
    description: "A Chrome side-panel extension that lists every open tab and lets you jump between them, with the list updating live as tabs change.",
    details:
      "TabPilot is a Manifest V3 Chrome extension that lives in the browser's side panel. It lists open tabs and switches to the selected one, focusing its window too, and keeps the list in sync by listening to tab events. It asks only for the tabs and sidePanel permissions.",
    features: [
      "Side-panel list of open tabs",
      "Click to switch tab and focus its window",
      "Live updates when tabs are created, updated, closed or activated",
      "Minimal permissions: tabs and sidePanel",
    ],
    tech: ["JavaScript", "Chrome Extensions API", "Manifest V3", "HTML", "CSS"],
    accent: ["#4285F4", "#22D3EE"],
    visual: "tabs",
    categories: ["Chrome Extensions"],
    status: "In Progress",
    size: "sm",
    architecture: {
      overview: "A side-panel page that reads tabs through the chrome.tabs API and re-renders on tab events, with no background server.",
      frontend: ["Side-panel HTML / CSS", "Vanilla JavaScript"],
      backend: ["chrome.tabs & chrome.windows APIs", "Tab event listeners (onCreated, onUpdated, onRemoved, onActivated)"],
    },
    plannedFeatures: ["Search and filter tabs", "Tab groups", "Saved sessions", "Duplicate tab detection"],
  },
  {
    id: "tabinfo",
    title: "TabInfo",
    subtitle: "Browser tab information extractor",
    stackLabel: "Chrome Extension, Manifest V3",
    description: "A privacy-first popup extension that shows the current tab's title and URL and copies the link in one click. Nothing leaves your browser.",
    details:
      "TabInfo is a small Manifest V3 extension with a deliberately tight security model: it uses only the activeTab permission, has no background or content scripts, and runs under a strict content security policy. Opening the popup shows the active tab's title and URL, with one-click copy.",
    features: [
      "Shows the active tab's title and URL",
      "One-click copy of the URL",
      "Uses only the activeTab permission, with no background or content scripts",
      "Strict content security policy; all processing stays local",
    ],
    tech: ["JavaScript", "Chrome Extensions API", "Manifest V3", "HTML", "CSS"],
    accent: ["#22D3EE", "#8B5CF6"],
    visual: "tabinfo",
    categories: ["Chrome Extensions"],
    status: "In Progress",
    size: "sm",
    architecture: {
      overview: "A single popup page that reads the active tab only when the user opens it.",
      frontend: ["Popup HTML / CSS", "Vanilla JavaScript", "Clipboard API"],
      backend: ["chrome.tabs API with the activeTab permission"],
    },
    plannedFeatures: ["List all open tabs", "Export tab details as JSON or CSV", "Table view"],
    note: "Privacy: no data is collected or sent anywhere. Everything stays in the browser.",
  },
  {
    id: "contenthub",
    title: "ContentHub",
    subtitle: "Next.js CMS admin panel",
    stackLabel: "Next.js, TypeScript",
    description: "A planned content-management admin panel built with Next.js, covering content types, an editor, media and role-based access. Currently at the concept stage.",
    details:
      "ContentHub is a concept for a lightweight CMS admin panel built with Next.js and TypeScript. The project has been set up, and the scope below is the planned feature set. It is shown as a roadmap, not as finished work.",
    features: ["Next.js + TypeScript project set up"],
    tech: ["Next.js", "TypeScript", "React"],
    accent: ["#F59E0B", "#8B5CF6"],
    visual: "cms",
    categories: ["CMS"],
    status: "Concept",
    size: "md",
    plannedFeatures: [
      "Content types and a structured editor",
      "Media library",
      "Draft / publish workflow",
      "Role-based access control",
      "Dashboard with content stats",
    ],
  },
  {
    id: "job-portal",
    title: "Online Job Portal",
    stackLabel: "MERN Stack",
    description:
      "A MERN-stack job portal with authentication and job workflows, tested against 500+ mock user records.",
    details:
      "A job portal built on the MERN stack: a React.js frontend, a Node.js backend and MongoDB for persistence. Authentication protects the job workflows, and the database is seeded with 500+ mock user records to exercise the application at a realistic volume.",
    features: [
      "Authentication and protected routes",
      "Job workflows",
      "MongoDB data modelling",
      "React.js frontend with a Node.js API",
      "500+ mock user records for realistic testing",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    accent: ["#8B5CF6", "#22D3EE"],
    visual: "jobs",
    categories: ["Full Stack"],
    size: "md",
  },
  {
    id: "uber-clone",
    title: "Uber Clone",
    stackLabel: "MERN Stack",
    description:
      "A ride-booking application with a responsive interface, a Node.js backend and real-time booking workflow modelling.",
    details:
      "A ride-hailing clone built on the MERN stack that focuses on the ride booking workflow. Booking states are modelled in real time on a Node.js backend, and the interface is responsive across screen sizes.",
    features: [
      "Ride booking workflow",
      "Real-time booking state modelling",
      "Responsive, mobile-first interface",
      "Node.js + Express backend",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    accent: ["#2563EB", "#EC4899"],
    visual: "rides",
    categories: ["Full Stack"],
    size: "md",
  },
  {
    id: "crud-app",
    title: "CRUD Application",
    stackLabel: "TypeScript",
    description:
      "A type-safe CRUD application built around reusable components and a clean, layered architecture.",
    details:
      "A CRUD application written in TypeScript with an emphasis on type safety, reusable components and a clean architecture that keeps responsibilities separated.",
    features: [
      "End-to-end type safety",
      "Reusable components",
      "Clean architecture",
      "Create, read, update and delete flows",
    ],
    tech: ["TypeScript"],
    accent: ["#22D3EE", "#F59E0B"],
    visual: "crud",
    categories: ["Full Stack"],
    size: "md",
  },
];

export interface AIConcept {
  title: string;
  status: "Concept" | "In Exploration" | "Live on this site";
  description: string;
  tech: string[];
}

/** Experimental — clearly labelled as such in the UI. */
export const aiConcepts: AIConcept[] = [
  {
    title: "AI Portfolio Assistant",
    status: "Live on this site",
    description:
      "The assistant in the corner of this page. It answers questions about my skills, experience and projects, using only my real background, with a secure server-side API route and an offline fallback.",
    tech: ["Next.js API Route", "Claude API", "Rate limiting"],
  },
  {
    title: "Intelligent Document Search",
    status: "In Exploration",
    description:
      "Semantic search over large document stores, a natural next step from the S3 document management work I shipped at Pixako.",
    tech: ["Embeddings", "Vector search", "Amazon S3"],
  },
  {
    title: "Developer Productivity Tool",
    status: "Concept",
    description:
      "An assistant that understands a codebase's reusable components and suggests the right one instead of a new duplicate.",
    tech: ["LLM tooling", "Code analysis", "Node.js"],
  },
  {
    title: "Conversational Chatbot",
    status: "Concept",
    description:
      "A context-aware support bot with tool use, so answers can come from live data rather than static FAQs.",
    tech: ["Tool use", "Streaming UI", "React"],
  },
];

export const services = [
  {
    title: "Full Stack Web Development",
    description: "Complete products with React and Next.js frontends, Node.js or Python APIs and well-modelled data.",
    icon: "layers",
  },
  {
    title: "Frontend Development",
    description: "Responsive, accessible, fast interfaces with reusable component systems.",
    icon: "layout",
  },
  {
    title: "Backend Development",
    description: "Node.js and Express services with access control, file storage and clean architecture.",
    icon: "server",
  },
  {
    title: "API Development & Integration",
    description: "REST and GraphQL APIs designed to send only what the client needs.",
    icon: "plug",
  },
  {
    title: "Database Design",
    description: "MongoDB and SQL schemas modelled for real query patterns and growth.",
    icon: "database",
  },
  {
    title: "AI Integration",
    description: "Adding AI features such as assistants, smart search and automation to existing web apps.",
    icon: "sparkles",
  },
] as const;
