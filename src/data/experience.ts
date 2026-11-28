export interface ExperienceEntry {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
  tech: string[];
}

export interface EducationEntry {
  institution: string;
  qualification: string;
  period: string;
  detail: string;
  location: string;
}

export const experience: ExperienceEntry[] = [
  {
    role: "React.js Developer Intern",
    company: "Sell Tech IND Production",
    type: "Internship · Agile team of 7",
    period: "Aug – Oct 2026",
    location: "New Delhi, India",
    summary:
      "Worked across the front end and backend of GeniusSchoolManagement, a multi-role SaaS school ERP, shipping two administrative modules end to end.",
    points: [
      "Built an Admissions CRM and Enrollment module with lead tracking, counsellor assignment, dynamic forms, eligibility rules, interview scheduling, merit lists, seat management and student ID generation.",
      "Developed a Procurement module with a role-based approval workflow: school admins raise category-wise requisitions, the principal approves them, suppliers submit quotations, and the admin portal compares quotes by price to finalise the lowest bidder.",
      "Contributed to multi-role dashboards for admin, principal, parent and student users covering exams, marks and attendance.",
      "Collaborated in a seven-member agile team using pull requests and shared review cycles.",
    ],
    tech: ["React.js", "Laravel 11", "MySQL", "REST APIs", "Role-based access"],
  },
  {
    role: "Freelance Full-Stack Developer",
    company: "Pulse Healthcare",
    type: "Client project · Two-person team",
    period: "Jun – Jul 2026",
    location: "Remote",
    summary:
      "Co-developed a live AI-powered healthcare navigation platform for an external client, owning UI design, REST API architecture and deployment.",
    points: [
      "Designed and built the React interface for the patient-facing healthcare navigation experience.",
      "Architected the Express REST API and a normalised PostgreSQL schema for user and health-history data.",
      "Integrated the Google Gemini API into an in-app chatbot, using prompt engineering and configuration tuning for context-aware answers based on each user's health history.",
      "Implemented JWT and Google OAuth authentication, plus rate limiting on auth, AI, upload and search endpoints.",
      "Handled the production deployment for pulsehealthcare.in.",
    ],
    tech: ["React", "Node.js", "Express.js", "PostgreSQL", "Gemini API", "JWT", "OAuth"],
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Maharaja Surajmal Institute",
    qualification: "Bachelor of Computer Applications (BCA)",
    period: "Aug 2024 – Jun 2028",
    detail: "CGPA 9.01 / 10 (through Semester 4)",
    location: "New Delhi, India",
  },
  {
    institution: "Air Force School, Dhaula Kuan",
    qualification: "Class XII, Commerce Stream",
    period: "Graduated 2024",
    detail: "85.5%",
    location: "New Delhi, India",
  },
];
