export type SkillGroupKey =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "ai"
  | "tools";

export interface SkillGroup {
  key: SkillGroupKey;
  title: string;
  description: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    key: "languages",
    title: "Programming Languages",
    description: "Daily working languages, from typed interfaces to server logic.",
    items: ["JavaScript (ES6+)", "TypeScript", "Java", "PHP"],
  },
  {
    key: "frontend",
    title: "Frontend",
    description: "Responsive interfaces and component architecture.",
    items: [
      "React.js",
      "Next.js",
      "React Native (Expo)",
      "Tailwind CSS",
      "HTML & CSS",
      "shadcn/ui",
      "Figma",
    ],
  },
  {
    key: "backend",
    title: "Backend",
    description: "APIs, authentication and application workflows.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Laravel",
      "JWT authentication",
      "Google OAuth",
      "Role-based access control",
      "Rate limiting",
    ],
  },
  {
    key: "databases",
    title: "Databases",
    description: "Schema design and data access for real applications.",
    items: ["PostgreSQL", "MySQL", "Supabase", "Normalised schema design"],
  },
  {
    key: "ai",
    title: "AI & Integrations",
    description: "Applied LLM work shipped in a live product.",
    items: [
      "Google Gemini API",
      "Claude API",
      "LLM integration",
      "Prompt engineering",
      "AI chatbots",
    ],
  },
  {
    key: "tools",
    title: "Tools & Cloud",
    description: "How the work gets built, reviewed and shipped.",
    items: ["Git", "GitHub", "Vite", "Vercel", "Netlify", "Agile collaboration"],
  },
];
