// Personal profile, skills, and awards displayed on the portfolio home page.

export const site = {
  name: "Satjapong Choedchinda",
  shortName: "SATJAPONG",
  role: "Data & AI Engineering Intern Applicant",
  school: "Computer Engineering & Digital Technology (CEDT), Chulalongkorn University",
  tagline:
    "First-year CEDT student at Chulalongkorn University, First Place Python drone winner in Tokyo, turning messy multi-source data into clear statistical answers.",
  email: "satjapong5050@gmail.com",
  github: "https://github.com/Satjapong",
  linkedin:
    "https://www.linkedin.com/in/%E0%B8%AA%E0%B8%B1%E0%B8%88%E0%B8%88%E0%B8%9E%E0%B8%87%E0%B8%A8%E0%B9%8C-%E0%B9%80%E0%B8%89%E0%B8%B4%E0%B8%94%E0%B8%88%E0%B8%B4%E0%B8%99%E0%B8%94%E0%B8%B2-325045456/",
  resume: "/resume.pdf",
};

export const about = [
  "I'm a first-year undergraduate in Computer Engineering and Digital Technology (CEDT) at Chulalongkorn University, where I've already completed core foundations including Discrete Structures and Digital Computer Logic.",
  "My interest in data started with real-world research—compiling a 25-year multi-source Thai government dataset and testing hypotheses with non-parametric statistics—and grew through winning First Place in a Python-controlled DJI Tello drone line-tracing competition with an international team at Tokyo Denki University.",
  "I'm looking for a Data or AI Engineering internship where I can work on production data pipelines, analytics, and applied AI systems alongside experienced engineers.",
];

export type Stat = { label: string; level: number; note: string };

// Levels are out of 5. Keep them honest: interviewers will ask.
export const stats: Stat[] = [
  { label: "C++", level: 4, note: "Algorithms, competitive programming" },
  { label: "Python", level: 3, note: "Tello drone control, data & statistical analysis" },
  { label: "Statistics", level: 3, note: "Mann–Whitney U, Kruskal–Wallis, two-way ANOVA" },
  { label: "Web", level: 2, note: "Next.js, Tailwind, TypeScript" },
];

export type Trophy = { title: string; detail: string; year: string };

export const trophies: Trophy[] = [
  {
    title: "First Place — TDU Drone Line Trace Competition",
    detail: "TDU International Workshop Summer 2025, Tokyo Denki University, Japan",
    year: "2025",
  },
  { title: "POSN Computer Olympiad — Camp 2", detail: "Khon Kaen University Center", year: "2025" },
  {
    title: "Very Good Poster Presentation Award",
    detail: "16th Science Research Conference — Royal Ploughing Ceremony study",
    year: "2025",
  },
  {
    title: "Bronze Medal — 15th SCiUS Forum",
    detail: "Oral presentation — sound frequency & bacteria research",
    year: "2025",
  },
  {
    title: "International presentation, Tokyo",
    detail: "7th Japan–Thailand International High School Project Conference",
    year: "2024",
  },
];
