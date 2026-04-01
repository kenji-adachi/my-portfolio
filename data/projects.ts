export interface Project {
  title: string;
  summary: string;
  description: string;
  href: string;
  imageSrc?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Magic Code / Spell Coding",
    summary: "A visual programming web application using node-based logic.",
    description:
      "An interactive system where users create programs using draggable nodes representing programming constructs. These nodes connect to form executable 'magic circles' that produce outputs based on user-defined inputs.",
    href: "/projects/magic-code",
    featured: true,
  },
  {
    title: "Game 2 of 20 - Breakout",
    summary: "A fantasy reimagining of Breakout with combat mechanics.",
    description:
      "A samurai-themed reinterpretation of Breakout where players deflect a magic orb to defeat enemies with unique behaviors, including speed changes, projectiles, and multi-hit shields. Features progression and a boss fight.",
    href: "/projects/breakout",
    featured: true,
  },
  {
    title: "Pipesim Pythons",
    summary: "Water simulation software developed with a real client.",
    description:
      "Enhanced an existing water flow simulation system by improving usability and refining file input/output processes. Worked closely with a client and team to meet requirements and deliver updates.",
    href: "/projects/pipesim",
  },
  {
    title: "Capybara Flight Search Engine",
    summary:
      "A flight search engine using graph algorithms and large datasets.",
    description:
      "Built a flight search application using MongoDB and graph traversal algorithms like DFS to generate and recommend flight paths between airports.",
    href: "/projects/flight-search",
  },
  {
    title: "EMC2 Creations Website",
    summary: "A custom small business website with Square integration.",
    description:
      "Developed a responsive website to showcase products and integrate with Square for payments, focusing on user experience and real-world freelance development.",
    href: "/projects/emc2-website",
    featured: true,
  },
  {
    title: "All New Things (ANT)",
    summary: "A social platform for challenge-based group activities.",
    description:
      "Built during a 24-hour hackathon, this app allows users to create and join groups centered around daily and weekly challenges.",
    href: "/projects/ant",
  },
  {
    title: "Linux File System",
    summary: "A custom file system implementation in C.",
    description:
      "Developed a file system with user permissions in a Linux environment, gaining experience with system-level programming and OS concepts.",
    href: "/projects/linux-file-system",
  },
  {
    title: "Banana AI",
    summary: "A machine learning model for classifying banana ripeness.",
    description:
      "Trained an image classification model achieving ~90% accuracy to determine banana ripeness and integrated it into an application.",
    href: "/projects/banana-ai",
  },
  {
    title: "Prisoner of Time",
    summary: "A time-based puzzle game built during a game jam.",
    description:
      "A game where players exist across past, present, and future timelines simultaneously, using time-switching mechanics to solve puzzles.",
    href: "/projects/prisoner-of-time",
  },
  {
    title: "Game 1 of 20 - Pong",
    summary: "A recreation of Pong with custom visuals and mechanics.",
    description:
      "Rebuilt the classic Pong game with custom UI, sound, and gameplay improvements while exploring physics and vector-based movement systems.",
    href: "/projects/pong",
  },
  {
    title: "Node Graph Sketch Pad",
    summary: "An interactive graph visualization and editing tool.",
    description:
      "A tool for creating and manipulating node graphs with features like edge connections, node movement, and real-time graph data display.",
    href: "/projects/node-graph",
  },
];
