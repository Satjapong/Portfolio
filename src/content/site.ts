// All personal text on the home page lives here, so you can edit it in one place.
// Lines marked TODO are placeholders: rewrite them in your own words.

export const site = {
  name: "Satjapong Choedchinda",
  shortName: "SATJAPONG",
  role: "Data & AI Developer in training",
  school: "Computer Engineering & Digital Technology (CEDT), Chulalongkorn University",
  // TODO: one sentence on what you do and what internship you want.
  tagline:
    "First-year CEDT student with a First Place Python drone award in Tokyo, who likes turning messy data into answers.",
  email: "satjapong5050@gmail.com",
  github: "https://github.com/Satjapong",
  linkedin: "", // TODO: add your LinkedIn URL once the profile is created
  resume: "/resume.pdf", // export the resume doc to PDF and save it as public/resume.pdf
};

// TODO: rewrite the About text in your own words (2–3 short paragraphs).
export const about = [
  "I'm a first-year student in Computer Engineering and Digital Technology at Chulalongkorn University.",
  "I got into data through high-school research, where I tested hypotheses with real experiments and statistics, and won First Place in a Python-controlled Tello drone line-tracing competition at Tokyo Denki University.",
  "I'm looking for a Data/AI internship where I can learn from real datasets and production systems.",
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
