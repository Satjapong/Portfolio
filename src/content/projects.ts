// Project cards on the home page. A project with `caseStudy: true` must have a
// matching file at src/content/projects/<slug>.mdx.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  year: string;
  status: "Done" | "Active" | "Upgrading";
  kind: "main" | "side";
  caseStudy: boolean;
};

export const projects: Project[] = [
  {
    slug: "tdu-python-drone",
    title: "Python Line-Tracing Drone (Tokyo Denki University)",
    summary:
      "Scholarship participant at TDU International Workshop Summer 2025 in Tokyo. Programmed a DJI Tello drone in Python for color-based line tracing and won First Place with an international team (Japan, Taiwan, USA).",
    tags: ["Python", "Tello Drone", "Line Tracing", "Teamwork"],
    year: "2025",
    status: "Done",
    kind: "main",
    caseStudy: true,
  },
  {
    slug: "royal-ploughing-ceremony",
    title: "Royal Ploughing Ceremony Predictions vs. Official Statistics",
    summary:
      "High-school group research testing ceremony prophecies from 1997–2023 against Thai government rainfall, farm, transport and trade data. Very Good Poster Presentation Award at the 16th Science Research Conference; presented in Tokyo.",
    tags: ["Data collection", "Kruskal–Wallis", "Mann–Whitney U"],
    year: "2024",
    status: "Upgrading",
    kind: "main",
    caseStudy: true,
  },
  {
    slug: "sound-frequency-bacteria",
    title: "Effect of Sound Frequency on Bacteria",
    summary:
      "High-school group experiment exposing E. coli and B. cereus to 3–12 kHz sound. Two-way ANOVA found E. coli grew most under 2 hours of 9 kHz (p = 0.003). Bronze Medal, 15th SCiUS Forum (oral presentation).",
    tags: ["Experiment design", "Two-way ANOVA", "Tukey HSD"],
    year: "2025",
    status: "Done",
    kind: "side",
    caseStudy: false,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug && p.caseStudy);
}
