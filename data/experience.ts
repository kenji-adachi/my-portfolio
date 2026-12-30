export interface ExperienceEntry {
  title: string;
  company?: string;
  timeframe: string;
  description: string;
}

export const experiences: ExperienceEntry[] = [
  {
    title: "Game Developer",
    timeframe: "Mar 2025 - Present",
    description:
      "Developing games using the Godot game engine. Following a 20 game challenge and also exploring some of my many game ideas. Check my itch.io for my released games!",
  },
  {
    title: "Freelance Web Developer",
    timeframe: "Mar 2025 - Present",
    description:
      "Design and develop custom websites for small businesses, focusing on responsive design, clean user interfaces, and real-world client needs. Collaborate directly with clients from concept to deployment while building experience with modern web technologies and best practices.",
  },
  {
    title: "Software Engineer",
    company: "FAST Ent.",
    timeframe: "Jul 2023 - Mar 2025",
    description:
      "Worked in a professional development environment supporting government software systems, using structured workflows and tools to complete assigned tasks. Gained experience collaborating on technical solutions, working with large codebases, and following industry development practices.",
  },
  {
    title: "Computer Science Graduate",
    company: "WSU",
    timeframe: "Graduated May 2023",
    description:
      "Built a strong foundation in computer science through coursework in algorithms, data structures, software development, and systems programming. Developed problem-solving skills and hands-on experience through projects involving programming, debugging, and designing efficient solutions.",
  },
];
