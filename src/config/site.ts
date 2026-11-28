/**
 * Single source of truth for personal details, links and navigation.
 * Update this file to change anything that appears site-wide.
 */
export const site = {
  name: "Daksh Saini",
  wordmark: "Daksh",
  role: "Full-Stack Developer",
  designation: "Full-Stack Developer | Software Engineer",
  location: "New Delhi, India",
  email: "Dakshhh98@gmail.com",
  phone: "+91 9355333107",
  availability: "Open to internships & freelance opportunities",
  resumePath: "/resume.pdf",
  /** Optional profile photo, e.g. "/images/profile/daksh.jpg". A monogram is shown when unset. */
  photo: null as string | null,
  tagline: "Driven by curiosity, defined by execution.",
  description:
    "Daksh Saini is a full-stack developer in New Delhi building production-grade, AI-powered web applications with React, Node.js, Express and PostgreSQL.",
  /**
   * Public origin used for canonical URLs, sitemap and Open Graph tags.
   * Set NEXT_PUBLIC_SITE_URL to the deployed domain before publishing.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  socials: {
    github: "https://github.com/DakshSaini5",
    linkedin: "https://www.linkedin.com/in/dakshsaini05",
    email: "mailto:Dakshhh98@gmail.com",
  },
} as const;

export const navItems = [
  { label: "Home", href: "/", section: "home" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Contact", href: "/#contact", section: "contact" },
] as const;

export type NavItem = (typeof navItems)[number];
