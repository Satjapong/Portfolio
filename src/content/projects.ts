// Project cards on the home page and structured metadata for case-study pages.
// A project with `caseStudy: true` must have a matching file at src/content/projects/<slug>.mdx.

export type QuestMetric = {
  label: string;
  value: string;
  sub: string;
  color: "bg-sun" | "bg-sky" | "bg-pink" | "bg-lime";
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  year: string;
  status: "Done" | "Active" | "Upgrading";
  kind: "main" | "side";
  caseStudy: boolean;
  coverImage?: string;
  coverAlt?: string;
  role?: string;
  timeline?: string;
  location?: string;
  outcome?: string;
  metrics?: QuestMetric[];
};

export const projects: Project[] = [
  {
    slug: "tdu-python-drone",
    title: "Python Line-Tracing Drone (Tokyo Denki University)",
    summary:
      "Scholarship participant at TDU International Workshop Summer 2025 in Tokyo. Programmed a DJI Tello drone in Python for color-based line tracing and won First Place with an international team (Japan, Taiwan, USA).",
    tags: ["Python", "DJI Tello Drone", "Line Tracing", "Teamwork"],
    year: "2025",
    status: "Done",
    kind: "main",
    caseStudy: true,
    coverImage: "/images/projects/drone-arena.jpg",
    coverAlt: "DJI Tello Python line-trace drone competition arena at Tokyo Denki University",
    role: "Scholarship Participant & Developer (Team 1)",
    timeline: "Jul 27 – Aug 1, 2025",
    location: "Tokyo Denki University, Tokyo, Japan",
    outcome: "First Place — Line Trace Competition",
    metrics: [
      { label: "Result", value: "1st Place", sub: "Line Trace Competition", color: "bg-sun" },
      { label: "Location", value: "Tokyo", sub: "Tokyo Denki University", color: "bg-sky" },
      { label: "Team", value: "4 Nations", sub: "JP · TW · US · TH", color: "bg-pink" },
      { label: "Core Stack", value: "Python", sub: "DJI Tello Control", color: "bg-lime" },
    ],
  },
  {
    slug: "royal-ploughing-ceremony",
    title: "Royal Ploughing Ceremony Predictions vs. Official Statistics",
    summary:
      "High-school group research testing ceremony prophecies from 1997–2023 against Thai government rainfall, farm, transport and trade data. Very Good Poster Presentation Award at the 16th Science Research Conference; presented in Tokyo.",
    tags: ["Data Collection", "Kruskal–Wallis", "Mann–Whitney U", "Statistics"],
    year: "2024",
    status: "Done",
    kind: "main",
    caseStudy: true,
    coverImage: "/images/projects/royal-tokyo-presentation.jpg",
    coverAlt: "Presenting the Royal Ploughing Ceremony statistical research poster in Tokyo",
    role: "Lead Data & Statistical Analyst",
    timeline: "2024 – 2025",
    location: "Presented in Mahasarakham & Tokyo",
    outcome: "Very Good Poster Award (16th SRC)",
    metrics: [
      { label: "Dataset Span", value: "25 Years", sub: "1997–2023 (excl. 20–21)", color: "bg-sun" },
      { label: "Gov Sources", value: "5 Agencies", sub: "Unified Multi-Source Table", color: "bg-sky" },
      { label: "Rainfall Test", value: "p = 0.712", sub: "H = 0.679 (Not Aligned)", color: "bg-pink" },
      { label: "Recognition", value: "2 Events", sub: "16th SRC + Tokyo Conf.", color: "bg-lime" },
    ],
  },
  {
    slug: "sound-frequency-bacteria",
    title: "Effect of Sound Frequency on Bacterial Growth",
    summary:
      "Controlled microbiology experiment testing audible sound frequencies (3–12 kHz, 80 dB) and exposure patterns on E. coli and B. cereus. Two-way ANOVA found E. coli grew significantly more under 2 hours of 9 kHz (p = 0.003). Bronze Medal, 15th SCiUS Forum.",
    tags: ["Experiment Design", "Two-way ANOVA", "Tukey HSD", "Microbiology"],
    year: "2025",
    status: "Done",
    kind: "side",
    caseStudy: true,
    coverImage: "/images/projects/bacteria-bronze-medal.jpg",
    coverAlt: "Receiving the Bronze Medal on stage at the 15th SCiUS Forum",
    role: "Researcher & Statistical Analyst (Team of 3)",
    timeline: "2024 – 2025",
    location: "15th SCiUS Forum (Mahasarakham Univ. Demo School)",
    outcome: "Bronze Medal — Oral Presentation (15th SCiUS Forum)",
    metrics: [
      { label: "Frequency", value: "3–12 kHz", sub: "80 dB Acoustic Chamber", color: "bg-sky" },
      { label: "Organisms", value: "2 Species", sub: "E. coli & B. cereus", color: "bg-lime" },
      { label: "Peak Finding", value: "p = 0.003", sub: "E. coli @ 9 kHz, 2 hr", color: "bg-pink" },
      { label: "Award", value: "Bronze", sub: "15th SCiUS Forum (Oral)", color: "bg-sun" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug && p.caseStudy);
}
