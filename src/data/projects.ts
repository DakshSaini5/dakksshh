export type ProjectStatus = "Live" | "Team project" | "Prototype" | "In development";

export interface ArchitectureLayer {
  label: string;
  role: string;
  items: string[];
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface EngineeringChallenge {
  title: string;
  problem: string;
  solution: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  monogram: string;
  category: string[];
  year: string;
  timeline: string;
  role: string;
  status: ProjectStatus;
  statusDetail: string;
  featured: boolean;
  coverTint: "violet" | "green" | "indigo" | "slate";
  /** Real screenshot path, e.g. "/images/projects/pulse/cover.png". A labelled placeholder is drawn when empty. */
  cover: string | null;
  coverAlt: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: ProjectFeature[];
  tech: string[];
  contribution: string[];
  architecture: ArchitectureLayer[];
  dataAndApi?: ProjectFeature[];
  challenges: EngineeringChallenge[];
  screenshots: ProjectScreenshot[];
  galleryNote: string;
  results: string[];
  learnings: string[];
  links: {
    live?: string;
    github?: string;
  };
}

/**
 * Every claim below is limited to the resume, the supplied brief, or the
 * project's own public repository (verified November 2026).
 */
export const projects: Project[] = [
  {
    slug: "pulse-healthcare",
    index: "01",
    name: "Pulse Healthcare",
    shortName: "Pulse",
    monogram: "PH",
    category: ["Full-Stack Development", "Client Project", "AI Integration"],
    year: "2026",
    timeline: "Jun – Jul 2026",
    role: "Freelance full-stack developer · two-person team",
    status: "Live",
    statusDetail: "Live client platform",
    featured: true,
    coverTint: "violet",
    cover: "/images/projects/pulse/cover.png",
    coverAlt:
      "Pulse Healthcare homepage with a hospital search box, city selector and a preview of the mobile app",
    description:
      "A healthcare-focused digital application developed with modern web technologies, API integrations and intelligent application features.",
    overview:
      "Pulse Healthcare is a live, AI-powered healthcare navigation platform built for an external client. I worked with one other developer, owning the interface design, the REST API architecture and the deployment, and shipped the platform to pulsehealthcare.in.",
    problem:
      "People looking for care have to piece information together across disconnected sources, and generic search results rarely account for their own history. The client needed one clear digital entry point that could answer follow-up questions with context instead of repeating the same static content.",
    solution:
      "A responsive React front end backed by an Express REST API over PostgreSQL. Signed-in users get a Gemini-powered assistant that answers with awareness of their health history, while JWT and Google OAuth handle identity and rate limiting protects the auth, AI, upload and search routes.",
    features: [
      {
        title: "Healthcare navigation UI",
        description:
          "A responsive React interface for the patient-facing healthcare navigation experience.",
      },
      {
        title: "Context-aware AI assistant",
        description:
          "An in-app chat assistant powered by the Google Gemini API, answering with awareness of the signed-in user's health history.",
      },
      {
        title: "Secure accounts",
        description:
          "JWT sessions and Google OAuth, applied to the protected API routes.",
      },
      {
        title: "Rate-limited API",
        description:
          "Limits on authentication, AI, upload and search endpoints to keep the API reliable under load.",
      },
      {
        title: "Normalised data layer",
        description:
          "A PostgreSQL schema built around users and their health-history records.",
      },
      {
        title: "Deployment",
        description: "Handled deployment of the live site at pulsehealthcare.in.",
      },
    ],
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "REST APIs",
      "Google Gemini API",
      "JWT",
      "Google OAuth",
    ],
    contribution: [
      "Owned the UI design and the React implementation of the patient-facing experience.",
      "Architected the Express REST API and the PostgreSQL schema for users and health history.",
      "Integrated the Gemini API and applied prompt engineering and model configuration tuning for context-aware answers.",
      "Implemented JWT and Google OAuth authentication.",
      "Added rate limiting across the auth, AI, upload and search endpoints.",
      "Handled deployment of pulsehealthcare.in.",
    ],
    architecture: [
      {
        label: "Client",
        role: "React front end",
        items: ["React", "Responsive UI", "AI chat interface", "Authenticated views"],
      },
      {
        label: "Backend / API",
        role: "Node.js + Express",
        items: [
          "REST endpoints",
          "JWT + Google OAuth",
          "Rate limiting",
          "Auth · AI · upload · search routes",
        ],
      },
      {
        label: "Database",
        role: "PostgreSQL",
        items: ["Normalised schema", "Health history", "User records"],
      },
      {
        label: "External services",
        role: "Third-party APIs",
        items: ["Google Gemini API", "Google OAuth"],
      },
    ],
    dataAndApi: [
      {
        title: "Database design",
        description:
          "A normalised PostgreSQL schema covering user identity and health-history records, so a user's context can be assembled per request instead of being duplicated.",
      },
      {
        title: "REST API",
        description:
          "Express routes covering authentication, health data, search, uploads and AI conversation, with rate limiting on those four endpoint groups.",
      },
      {
        title: "Authentication",
        description:
          "JWT sessions and Google OAuth identity, implemented as part of the API architecture rather than bolted on at the client.",
      },
      {
        title: "Context-aware AI",
        description:
          "Prompt engineering and model configuration tuning let the Gemini integration answer from each user's health history instead of generic health text.",
      },
    ],
    challenges: [
      {
        title: "Making AI answers personal",
        problem:
          "A general-purpose model produces generic health answers that ignore who is asking, which makes the assistant feel like a search box with extra steps.",
        solution:
          "Built the assistant around each user's health history, then applied prompt engineering and configuration tuning so responses were grounded in that context.",
      },
      {
        title: "Protecting expensive endpoints",
        problem:
          "AI, upload and search routes are the easiest to abuse and the most costly to serve, while authentication routes invite repeated attempts.",
        solution:
          "Applied rate limiting to the auth, AI, upload and search endpoint groups so the API stayed reliable under load.",
      },
      {
        title: "Taking a client build live",
        problem:
          "A two-person freelance engagement covered design, API work and deployment, with no separate operations phase.",
        solution:
          "Owned deployment alongside the build, so the client ended the engagement with a working production URL rather than a local project.",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/pulse/search.png",
        alt: "Hospital search results on Pulse showing filters, a list of nearby hospitals and a map with location pins",
        caption:
          "Hospital search: nearby results with specialty, distance and 24×7 filters, alongside a map view.",
      },
      {
        src: "/images/projects/pulse/reports.png",
        alt: "Pulse report explainer showing a blood report summary with normal and abnormal findings and per-parameter reference ranges",
        caption:
          "The report explainer: an uploaded lab report summarised in plain English with reference ranges and a clear not-medical-advice notice.",
      },
      {
        src: "/images/projects/pulse/compare.png",
        alt: "Pulse hospital comparison screen with two facilities placed side by side",
        caption:
          "Side-by-side hospital comparison for consulting fees, distance and emergency availability.",
      },
    ],
    galleryNote:
      "Captured from the live production site in November 2026. Account-only and AI chat screens are not included because they require a signed-in user.",
    results: [
      "The platform is live for the client at pulsehealthcare.in.",
      "Delivered the UI, REST API architecture, authentication and deployment as part of a two-person freelance team (Jun – Jul 2026).",
      "Shipped an AI assistant grounded in each user's health history, with rate limiting on the auth, AI, upload and search routes.",
    ],
    learnings: [
      "Designing the data model early keeps a small API surface coherent as features are added.",
      "Prompt quality is an engineering concern: context and configuration matter as much as the model choice.",
      "Deployment is part of the feature, not an afterthought.",
    ],
    links: {
      live: "https://pulsehealthcare.in",
    },
  },
  {
    slug: "genius-school-management",
    index: "02",
    name: "Genius School Management",
    shortName: "Genius SMS",
    monogram: "GS",
    category: ["Full-Stack Development", "School ERP", "Enterprise Workflows"],
    year: "2026",
    timeline: "Aug – Oct 2026",
    role: "React.js Developer Intern · seven-member agile team",
    status: "Team project",
    statusDetail: "Multi-role SaaS school ERP",
    featured: false,
    coverTint: "indigo",
    cover: null,
    coverAlt: "Genius School Management interface preview",
    description:
      "A school management platform involving administrative workflows, structured data management and full-stack application development.",
    overview:
      "GeniusSchoolManagement is a multi-role SaaS school ERP with separate admin, principal, parent and student dashboards covering exams, marks and attendance. I joined a seven-member agile team as a React.js developer intern and built two administrative modules across the front end and Laravel backend.",
    problem:
      "Admissions teams handle leads, counsellors, eligibility, interviews, merit lists and seat allocation, while procurement needs a traceable route from a departmental requisition to a chosen supplier. Both processes need structure, permissions and a single record of truth.",
    solution:
      "Two purpose-built modules inside the ERP. The Admissions CRM models the applicant journey in one workflow, while Procurement follows a role-based approval chain from requisition to principal approval to supplier quotations and lowest-price selection.",
    features: [
      {
        title: "Admissions CRM & enrollment",
        description:
          "Lead tracking, counsellor assignment, dynamic application forms, eligibility rules, interview scheduling, merit lists, seat management and student ID generation in one pipeline.",
      },
      {
        title: "Procurement approval workflow",
        description:
          "School admins raise category-wise requisitions with materials and expected prices; the principal approves; suppliers quote; the admin portal compares quotes to finalise the lowest bidder.",
      },
      {
        title: "Multi-role dashboards",
        description:
          "Separate admin, principal, parent and student dashboards covering exams, marks and attendance.",
      },
      {
        title: "Structured records",
        description:
          "Relational models for applicants, requisitions, quotations and academic records used by the modules.",
      },
    ],
    tech: ["React.js", "Laravel 11", "MySQL", "REST APIs", "Role-based access control"],
    contribution: [
      "Built the Admissions CRM and Enrollment module, including dynamic forms, eligibility rules, merit lists and student ID generation.",
      "Developed the Procurement module's requisition, approval and quotation-comparison workflow.",
      "Worked across the admin, principal, parent and student dashboards, including role-based behaviour.",
      "Worked on both sides of the stack: React components on the front end and Laravel/MySQL work on the backend.",
      "Delivered work through pull requests in a seven-member agile team.",
    ],
    architecture: [
      {
        label: "Client",
        role: "React dashboards",
        items: [
          "Admin · principal · parent · student views",
          "Admissions CRM",
          "Procurement module",
          "Exam & attendance views",
        ],
      },
      {
        label: "Backend / API",
        role: "Laravel 11",
        items: [
          "Application logic",
          "Role-based access control",
          "Approval workflow",
          "REST APIs",
        ],
      },
      {
        label: "Database",
        role: "MySQL",
        items: [
          "Applicant & enrollment records",
          "Requisitions & quotations",
          "Exams, marks, attendance",
        ],
      },
    ],
    dataAndApi: [
      {
        title: "Relational schema",
        description:
          "MySQL tables for applicants, enrollments, requisitions, quotations and academic records behind the modules I worked on.",
      },
      {
        title: "Procurement workflow",
        description:
          "Procurement follows a role-based sequence: requisition, principal approval, supplier quotations, then a price comparison in the admin portal to finalise the lowest bidder.",
      },
      {
        title: "Role separation",
        description:
          "The ERP separates admin, principal, parent and student roles, with different dashboards and capabilities for each.",
      },
    ],
    challenges: [
      {
        title: "Admission rules vary by programme",
        problem:
          "Eligibility criteria and application fields change between programmes, so fixed screens would need rewriting for each intake.",
        solution:
          "Built dynamic forms and configurable eligibility rules into the Admissions module instead of hard-coding one programme's flow.",
      },
      {
        title: "Procurement needs a defensible comparison",
        problem:
          "A purchase passes through a requisition, an approval and multiple supplier quotes, and the cheapest option has to be identifiable from the record.",
        solution:
          "Implemented the approval sequence and a quote-comparison view in the admin portal that sorts supplier quotations by price to finalise the lowest bidder.",
      },
      {
        title: "Four roles in one ERP",
        problem:
          "Admin, principal, parent and student users need different dashboards and actions within the same application.",
        solution:
          "Built the modules against the ERP's existing role separation, keeping role-specific behaviour inside the shared application.",
      },
    ],
    screenshots: [],
    galleryNote:
      "This is client work under a team engagement, so no source code, internal credentials or product screenshots are published. The details above are limited to my own contribution and the resume.",
    results: [
      "Built two administrative modules inside a multi-role ERP covering admissions and procurement.",
      "Contributed to dashboards for admin, principal, parent and student users covering exams, marks and attendance.",
      "Delivered as one of seven developers in an agile team, through reviewed pull requests.",
    ],
    learnings: [
      "Role-based access has to be enforced in the application, not only by hiding interface elements.",
      "Modelling a workflow explicitly prevents steps from being skipped by different screens.",
      "Clear pull-request scope keeps a seven-person team moving without collisions.",
    ],
    links: {},
  },
  {
    slug: "langchang",
    index: "03",
    name: "LangChang",
    shortName: "LangChang",
    monogram: "LC",
    category: ["AI", "Document Processing", "SaaS Prototype"],
    year: "2026",
    timeline: "2026 · Prototype",
    role: "Design & development",
    status: "Prototype",
    statusDetail: "Functional local-session UI · production services not configured",
    featured: false,
    coverTint: "slate",
    cover: "/images/projects/langchang/cover.png",
    coverAlt:
      "LangChang landing page with the headline Translate the words. Keep the document. and a side-by-side document translation preview",
    description:
      "An AI-powered document translation platform designed to translate DOCX and PDF documents while preserving their original formatting and structure.",
    overview:
      "LangChang is a bilingual document workspace built as a React/Vite client with an Express API. It is a working prototype: the interface, DOCX/PDF extraction and review flow run locally, while authentication, durable document storage, persistent history, OAuth and production deployment are surfaced as unconfigured rather than simulated.",
    problem:
      "Translating a formatted document usually means losing its structure. Copying text into a translation tool strips headings, tables and layout, so the document has to be rebuilt by hand — often costing more time than the translation itself.",
    solution:
      "A document pipeline rather than a text box. DOCX extraction separates headings, paragraphs, list items and table cells; PDF extraction reconstructs page lines from text positions. Content is translated as structural passages with nearby context, and results remain review-gated rather than being treated as final.",
    features: [
      {
        title: "DOCX and PDF upload",
        description:
          "DOCX and PDF files are accepted through the workspace and processed in memory. The current API does not persist uploads.",
      },
      {
        title: "Structure-aware extraction",
        description:
          "DOCX extraction separates headings, paragraphs, list items and table cells. PDF extraction rebuilds page lines from text positions.",
      },
      {
        title: "Passage-level translation",
        description:
          "Translates structural passages rather than raw text, keeping surrounding context together. The current integration supports English ↔ Hindi.",
      },
      {
        title: "Review-gated output",
        description:
          "Translations are presented for human review instead of being treated as finished, with failed checks rejected rather than shown as success.",
      },
      {
        title: "Documented limits",
        description:
          "Original Word styling is not retained in the editable view, wide PDF gaps require manual confirmation, and scanned PDFs need OCR.",
      },
    ],
    tech: [
      "React",
      "Vite",
      "TypeScript",
      "Express API",
      "DOCX/PDF processing",
      "AI translation",
    ],
    contribution: [
      "Built the React/Vite workspace and the Express API behind it.",
      "Implemented DOCX and PDF extraction using mammoth and pdfjs-dist.",
      "Built the passage-level translation flow and the human review step.",
      "Designed the upload, extraction-review and translated-output interface.",
    ],
    architecture: [
      {
        label: "Client",
        role: "React + Vite",
        items: ["Upload workspace", "Extraction review", "Translated output", "Review states"],
      },
      {
        label: "Backend / API",
        role: "Express",
        items: ["File upload via multer", "Request validation via zod", "In-memory processing"],
      },
      {
        label: "Processing",
        role: "Document pipeline",
        items: ["DOCX parsing (mammoth)", "PDF extraction (pdfjs-dist)", "Passage mapping"],
      },
      {
        label: "Translation",
        role: "AI layer",
        items: ["Passage-level context", "Output checks", "Human review"],
      },
    ],
    dataAndApi: [
      {
        title: "In-memory processing",
        description:
          "Uploads are processed in memory and are not stored by the current API. There is no durable document store yet.",
      },
      {
        title: "Request validation",
        description:
          "The Express API validates requests with zod and accepts uploads through multer.",
      },
      {
        title: "Translation safeguards",
        description:
          "The translation layer checks passage coverage and unchanged numeric and link anchors, and rejects a result when those checks fail. These are safeguards, not proof of semantic accuracy.",
      },
      {
        title: "Not configured",
        description:
          "Authentication, persistent history, OAuth, durable storage and production deployment are explicitly unconfigured rather than mocked.",
      },
    ],
    challenges: [
      {
        title: "Preserving document structure",
        problem:
          "Parsing a document into text and rebuilding it loses the relationship between content and layout.",
        solution:
          "Extraction keeps headings, paragraphs, list items and table cells separate for reassembly. Original Word styling is still not retained in the editable view — an open limitation.",
      },
      {
        title: "PDFs carry weak structure",
        problem:
          "PDF extraction has to reconstruct page lines from text positions, and columns, tables and scanned pages do not map cleanly to paragraphs.",
        solution:
          "Wide text gaps block translation until a person reviews and confirms the extracted order. Scanned PDFs still require OCR, and columns and tables need visual review.",
      },
      {
        title: "Trusting model output",
        problem:
          "A translation response can drop passages or silently change numbers and links.",
        solution:
          "The server checks passage coverage and unchanged numeric and link anchors, and rejects a result when those checks fail. The checks cannot prove semantic accuracy.",
      },
    ],
    screenshots: [],
    galleryNote:
      "The cover is the deployed landing page, captured in November 2026. The workspace itself is not shown because its translation step depends on a local translation service that is not running publicly.",
    results: [
      "A functional local-session workspace with DOCX and PDF extraction and a review-gated translation flow.",
      "Authentication, durable storage, persistent history, OAuth and production deployment are not configured.",
      "Current translation integration supports English ↔ Hindi only.",
    ],
    learnings: [
      "Document structure is the hard part of translation; the translation call is the easy part.",
      "Explicit review states are safer than presenting model output as final.",
      "Scoping a prototype honestly means listing what is unconfigured instead of simulating it.",
    ],
    links: {},
  },
  {
    slug: "khetsudhaar",
    index: "04",
    name: "KhetSudhaar",
    shortName: "KhetSudhaar",
    monogram: "KS",
    category: ["AgriTech", "React Native", "Mobile Development"],
    year: "2025",
    timeline: "Sep – Dec 2025",
    role: "Frontend lead · team project",
    status: "Live",
    statusDetail: "Live cross-platform app · team project",
    featured: false,
    coverTint: "green",
    cover: null,
    coverAlt: "KhetSudhaar mobile app preview",
    description:
      "An agricultural technology project designed to provide useful digital solutions for farmers.",
    overview:
      "KhetSudhaar is a cross-platform, gamified agricultural learning app that teaches modern farming techniques, shows live market prices and rewards progress through quests. I led the frontend, building a single React Native codebase that runs on Android, iOS and the web (PWA), with an offline-first layer for low-connectivity areas.",
    problem:
      "Farmers often lack timely access to mandi prices and practical digital tools, and rural connectivity makes a network-dependent app unreliable exactly where it is needed most.",
    solution:
      "A cross-platform Expo app with an offline-first AsyncStorage cache, so previously loaded market data stays usable without a connection, plus live crop prices and a gamified lessons, quests and leaderboard system.",
    features: [
      {
        title: "Cross-platform app",
        description:
          "One React Native codebase running on Android, iOS and the web as a Progressive Web App.",
      },
      {
        title: "Offline-first caching",
        description:
          "AsyncStorage keeps crucial data — including recent market prices — available when connectivity drops.",
      },
      {
        title: "Live market prices",
        description:
          "A real-time APMC market price REST integration showing current crop rates without intermediaries.",
      },
      {
        title: "Gamified learning",
        description:
          "Lessons, quizzes, XP and coins, daily and monthly quests, and a leaderboard for participating farmers.",
      },
      {
        title: "Multi-language UI",
        description: "Built-in support for English and Hindi.",
      },
      {
        title: "Design-led interface",
        description:
          "Figma designs translated into a responsive mobile UI from a single codebase.",
      },
    ],
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "AsyncStorage",
      "Supabase",
      "REST APIs",
      "Figma",
    ],
    contribution: [
      "Led the frontend and converted the Figma designs into a responsive React Native interface.",
      "Built a single codebase that ships to Android, iOS and web (PWA).",
      "Engineered the offline-first AsyncStorage caching layer, reducing load failures by roughly 80% in low-connectivity rural conditions.",
      "Integrated the real-time APMC market price REST API so farmers see live crop rates.",
    ],
    architecture: [
      {
        label: "Mobile app",
        role: "React Native + Expo",
        items: ["Figma-based UI", "Android · iOS · Web PWA", "Expo Router", "Offline states"],
      },
      {
        label: "Local cache",
        role: "AsyncStorage",
        items: ["Cached responses", "Recent market prices", "Offline fallback"],
      },
      {
        label: "Backend / API",
        role: "Supabase + REST",
        items: ["Supabase PostgreSQL", "Supabase Auth", "APMC market prices"],
      },
    ],
    challenges: [
      {
        title: "Reliable in low connectivity",
        problem:
          "Rural network conditions caused repeated load failures, and a spinner is indistinguishable from a broken app for a first-time user.",
        solution:
          "Cached crucial data in AsyncStorage and rendered recent data immediately, then refreshed when the network allowed. Load failures dropped by roughly 80%.",
      },
      {
        title: "One codebase, three targets",
        problem:
          "Android, iOS and the web have different layout, navigation and storage behaviour, and duplicated fixes would not stay in sync.",
        solution:
          "Used a single Expo codebase with shared components and Expo Router, and shipped the web target as a PWA.",
      },
      {
        title: "Live market data",
        problem:
          "APMC price data changes constantly and a failed fetch can leave the screen empty.",
        solution:
          "Cached market data locally so recent prices remain visible without a connection, instead of failing to an empty state.",
      },
    ],
    screenshots: [],
    galleryNote:
      "Interface screenshots are not published here. The live PWA and the public repository are linked above and can be used to verify the current build.",
    results: [
      "Delivered the frontend of a cross-platform agri-tech app from a single React Native codebase.",
      "Reduced load failures by roughly 80% in low-connectivity conditions through the offline-first cache.",
      "Integrated live APMC market prices so farmers can see current rates without intermediaries.",
      "The app is deployed publicly as a web PWA alongside its Android and iOS targets.",
    ],
    learnings: [
      "Offline behaviour is a product decision: showing stale data beats showing nothing.",
      "Leading a frontend means owning the design translation and the loading states, not just the happy path.",
      "A single codebase still needs per-platform verification, especially around storage and navigation.",
    ],
    links: {
      live: "https://dist-two-mocha-26.vercel.app",
      github: "https://github.com/DakshSaini5/Khetsudhaar",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

export const projectSlugs = projects.map((project) => project.slug);
