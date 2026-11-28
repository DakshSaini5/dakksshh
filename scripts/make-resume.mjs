/**
 * Generates public/resume.pdf so the download button always points at a real file.
 * Edit the content below and run `npm run resume` to regenerate.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const OUT = "public/resume.pdf";
const PAGE = { width: 595.28, height: 841.89 };
const MARGIN = 42;

const palette = {
  ink: rgb(0.09, 0.125, 0.2),
  body: rgb(0.22, 0.27, 0.36),
  muted: rgb(0.42, 0.46, 0.53),
  accent: rgb(0.459, 0.275, 0.91),
  line: rgb(0.85, 0.87, 0.91),
};

const content = {
  name: "DAKSH SAINI",
  role: "Full-Stack Developer — React.js, Node.js, Express.js, PostgreSQL",
  contact: [
    "+91 9355333107  ·  Dakshhh98@gmail.com  ·  New Delhi, India",
    "github.com/DakshSaini5  ·  linkedin.com/in/dakshsaini05",
  ],
  summary:
    "Full-stack developer who builds and ships production-grade, LLM-powered web applications end to end: responsive React interfaces, REST APIs, normalised PostgreSQL schemas and secure JWT/OAuth authentication. Integrated the Google Gemini API into a live AI chat assistant with hands-on prompt engineering. Worked in a 7-member team on a multi-role school ERP and co-built a live AI healthcare platform for an external client.",
  skills: [
    ["Languages", "JavaScript (ES6+), TypeScript, Java, PHP"],
    ["Frontend", "React.js, Next.js, React Native (Expo), Tailwind CSS, HTML/CSS, Figma"],
    ["Backend", "Node.js, Express.js, REST APIs, Laravel 11, JWT, OAuth, RBAC, Rate limiting"],
    ["Databases", "PostgreSQL, MySQL, Supabase, normalised schema design"],
    ["AI / GenAI", "Google Gemini API, Claude API, LLM integration, prompt engineering"],
    ["Tools", "Git, GitHub, Vite, Vercel, Netlify, agile collaboration"],
  ],
  experience: [
    {
      role: "React.js Developer Intern",
      meta: "Sell Tech IND Production · New Delhi, India · Aug – Oct 2026",
      bullets: [
        "Built Admissions CRM and Enrollment modules for GeniusSchoolManagement, a multi-role SaaS school ERP, covering lead tracking, counsellor assignment, dynamic forms, eligibility rules, interview scheduling, merit lists, seat management and student ID generation.",
        "Developed a Procurement module with a role-based approval workflow: requisitions, principal approval, supplier quotations and lowest-price comparison in the admin portal.",
        "Contributed to admin, principal, parent and student dashboards covering exams, marks and attendance, working in a 7-member agile team.",
        "Tech: React.js, Laravel 11, MySQL.",
      ],
    },
    {
      role: "Freelance Full-Stack Developer (2-person team)",
      meta: "Pulse Healthcare · Remote · Jun – Jul 2026",
      bullets: [
        "Co-developed a live AI-powered healthcare navigation platform for an external client, owning UI design, REST API architecture, PostgreSQL schema and deployment.",
        "Integrated the Google Gemini LLM API into an in-app chatbot, applying prompt engineering and configuration tuning for context-aware responses based on each user's health history.",
        "Implemented JWT and Google OAuth authentication plus rate limiting on auth, AI, upload and search endpoints.",
        "Tech: React, Node.js, Express, PostgreSQL, Gemini API.",
      ],
    },
  ],
  projects: [
    {
      name: "KhetSudhaar — React Native, Expo, Supabase, AsyncStorage",
      meta: "Team project · Sep – Dec 2025",
      bullets: [
        "Led the frontend in React Native (Expo), converting Figma designs into a responsive UI running on Android, iOS and web (PWA) from one codebase.",
        "Engineered an offline-first AsyncStorage caching layer, cutting load failures by ~80% in low-connectivity rural areas, and integrated a real-time APMC market price REST API.",
      ],
    },
    {
      name: "LangChang — AI document translation (prototype)",
      meta: "Individual project · Next.js, TypeScript",
      bullets: [
        "Built a document pipeline that translates DOCX and PDF files while preserving original formatting, including structure-aware parsing, segment translation and export.",
      ],
    },
  ],
  education: [
    ["Maharaja Surajmal Institute", "BCA · CGPA 9.01/10 (till Semester 4) · Aug 2024 – Jun 2028"],
    ["Air Force School, Dhaula Kuan", "Class XII, Commerce · 85.5% · Graduated 2024"],
  ],
  achievements: [
    "Winner — Smart India Hackathon (SIH) Internal Round, 2025",
    "Top 25 of 1,200+ teams — National Hackathon at JNU, 2025",
    "Top 20 teams — Hackathon at IIIT Delhi",
    "Introduction to Project Management — ClickUp University, 2026",
  ],
};

const pdf = await PDFDocument.create();
const page = pdf.addPage([PAGE.width, PAGE.height]);
const regular = await pdf.embedFont(StandardFonts.Helvetica);
const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

let y = PAGE.height - MARGIN;
const left = MARGIN;
const maxWidth = PAGE.width - MARGIN * 2;

function wrap(text, font, size, width) {
  const lines = [];
  let line = "";

  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function draw(text, options = {}) {
  const {
    font = regular,
    size = 8.2,
    color = palette.body,
    gap = 0,
    leading = size * 1.3,
    x = left,
    width = maxWidth,
    after = 0,
  } = options;

  for (const line of wrap(text, font, size, width)) {
    y -= leading;
    if (y < MARGIN) throw new Error("Resume overflowed one page — reduce content or sizes.");
    page.drawText(line, { x, y, size, font, color });
  }

  y -= gap + after;
}

function rule(space = 8) {
  y -= space;
  page.drawLine({
    start: { x: left, y },
    end: { x: PAGE.width - MARGIN, y },
    thickness: 0.6,
    color: palette.line,
  });
  y -= space;
}

function section(title) {
  y -= 12;
  page.drawText(title.toUpperCase(), {
    x: left,
    y,
    size: 8,
    font: bold,
    color: palette.accent,
  });
  y -= 3;
  page.drawLine({
    start: { x: left, y },
    end: { x: PAGE.width - MARGIN, y },
    thickness: 0.6,
    color: palette.line,
  });
  y -= 3;
}

function bullet(text, indent = 10) {
  const size = 8;
  const leading = 10.2;
  const lines = wrap(text, regular, size, maxWidth - indent - 6);
  lines.forEach((line, index) => {
    y -= leading;
    if (y < MARGIN) throw new Error("Resume overflowed one page — reduce content or sizes.");
    if (index === 0) {
      page.drawText("•", { x: left + 2, y, size, font: regular, color: palette.accent });
    }
    page.drawText(line, { x: left + indent, y, size, font: regular, color: palette.body });
  });
}

// Header
y -= 12;
page.drawText(content.name, { x: left, y, size: 23, font: bold, color: palette.ink });
y -= 14;
page.drawText(content.role, { x: left, y, size: 8.6, font: regular, color: palette.accent });
y -= 12;
for (const line of content.contact) {
  page.drawText(line, { x: left, y, size: 7.8, font: regular, color: palette.muted });
  y -= 10.5;
}
y += 2;
rule(5);

// Summary
draw(content.summary, { size: 8.1, leading: 10.4 });

// Skills
section("Technical Skills");
for (const [label, value] of content.skills) {
  const labelWidth = 56;
  y -= 10.6;
  page.drawText(label, { x: left, y, size: 7.9, font: bold, color: palette.ink });
  const lines = wrap(value, regular, 7.9, maxWidth - labelWidth - 4);
  lines.forEach((line, index) => {
    if (index > 0) y -= 9.8;
    if (y < MARGIN) throw new Error("Resume overflowed one page — reduce content or sizes.");
    page.drawText(line, { x: left + labelWidth, y, size: 7.9, font: regular, color: palette.body });
  });
}

// Experience
section("Work Experience");
for (const job of content.experience) {
  y -= 11;
  page.drawText(job.role, { x: left, y, size: 9, font: bold, color: palette.ink });
  y -= 9.8;
  page.drawText(job.meta, { x: left, y, size: 7.7, font: regular, color: palette.muted });
  for (const item of job.bullets) bullet(item);
  y -= 3;
}

// Projects
section("Projects");
for (const project of content.projects) {
  y -= 10.6;
  page.drawText(project.name, { x: left, y, size: 8.4, font: bold, color: palette.ink });
  y -= 9;
  page.drawText(project.meta, { x: left, y, size: 7.5, font: regular, color: palette.muted });
  for (const item of project.bullets) bullet(item);
  y -= 2;
}

// Education
section("Education");
for (const [institution, detail] of content.education) {
  y -= 10.2;
  page.drawText(institution, { x: left, y, size: 8.2, font: bold, color: palette.ink });
  page.drawText(detail, {
    x: left + 150,
    y,
    size: 7.7,
    font: regular,
    color: palette.body,
  });
}

// Achievements
section("Achievements & Awards");
content.achievements.forEach((item) => bullet(item));

pdf.setTitle("Daksh Saini — Resume");
pdf.setAuthor("Daksh Saini");
pdf.setSubject("Full-Stack Developer Resume");
pdf.setCreator("daksh-portfolio");

mkdirSync("public", { recursive: true });
writeFileSync(OUT, await pdf.save());
console.log(`Wrote ${OUT} (${(PAGE.height - y).toFixed(0)}pt of content used)`);
