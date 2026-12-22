export type SkillItem = { name: string; icon?: string };

const devicon = (slug: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;

// Skills are framed around work shown in the case studies.
export const skillGroups: { title: string; skills: SkillItem[] }[] = [
  {
    title: "Analysis & Delivery",
    skills: [
      { name: "Problem framing" },
      { name: "User flows" },
      { name: "Project documentation" },
      { name: "Test execution & bug tracking" },
    ],
  },
  {
    title: "Data & Systems",
    skills: [
      { name: "SQL", icon: devicon("mysql") },
      { name: "Python", icon: devicon("python") },
      { name: "Data interpretation" },
      { name: "API fundamentals" },
    ],
  },
  {
    title: "Product Tools",
    skills: [
      { name: "Figma", icon: devicon("figma") },
      { name: "GitHub", icon: devicon("github") },
      { name: "Weka" },
      { name: "Firebase", icon: devicon("firebase") },
    ],
  },
  {
    title: "Collaboration",
    skills: [
      { name: "Cross-functional teamwork" },
      { name: "Clear written communication" },
      { name: "Problem solving" },
      { name: "English B2.1" },
    ],
  },
];
