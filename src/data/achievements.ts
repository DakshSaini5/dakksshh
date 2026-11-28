export type AchievementKind = "award" | "recognition" | "course";

export interface Achievement {
  kind: AchievementKind;
  title: string;
  event: string;
  year: string;
  detail: string;
}

export const achievements: Achievement[] = [
  {
    kind: "award",
    title: "Winner — Smart India Hackathon Internal Round",
    event: "Smart India Hackathon",
    year: "2025",
    detail:
      "Selected as the winning team in the institute-level internal round of India's national hackathon.",
  },
  {
    kind: "recognition",
    title: "Top 25 of 1,200+ teams",
    event: "National Hackathon, Jawaharlal Nehru University",
    year: "2025",
    detail:
      "Finished in the top 25 teams from a field of more than 1,200 at the national hackathon hosted at JNU.",
  },
  {
    kind: "recognition",
    title: "Top 20 teams",
    event: "Hackathon, IIIT Delhi",
    year: "—",
    detail:
      "Placed among the top 20 teams at the IIIT Delhi hackathon.",
  },
  {
    kind: "course",
    title: "Introduction to Project Management",
    event: "ClickUp University",
    year: "2026",
    detail:
      "Completed a foundational course covering project planning, delivery workflows and team coordination.",
  },
];
