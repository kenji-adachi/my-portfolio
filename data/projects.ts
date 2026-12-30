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
    href: "https://github.com/kenji-adachi/Magic-Code",
    imageSrc: "/images/projects/magicCircleTempAICover.png",
  },
  {
    title: "Orb Samurai",
    summary: "A fantasy reimagining of Breakout with combat mechanics.",
    description:
      "Orb Samurai is a Breakout-inspired arcade action game. You play a samurai raiding a castle full of knights. Instead of just bouncing the orb back, you deflect it toward your crosshair, so every catch is also an aim. Move to catch it, aim to hit the enemies.",
    href: "https://github.com/kenji-adachi/orb-samurai",
    featured: true,
    imageSrc: "/images/projects/OrbSamurai.png",
  },
  {
    title: "Pipesim Pythons",
    summary: "Water simulation software developed with a real client.",
    description:
      "Enhanced an existing water flow simulation system by improving usability and refining file input/output processes. Worked closely with a client and team to meet requirements and deliver updates.",
    href: "",
    imageSrc: "/images/projects/pipesimPythons.png",
  },
  {
    title: "Capybara Flight Search Engine",
    summary:
      "A flight search engine using graph algorithms and large datasets.",
    description:
      "Built a flight search application using MongoDB and graph traversal algorithms like DFS to generate and recommend flight paths between airports.",
    href: "https://github.com/kenji-adachi/cpts415_flightSearchEngine_Project",
    imageSrc: "/images/projects/flightSearchEngine.png",
  },
  {
    title: "EMC2 Creations Website",
    summary: "A custom small business website with Square integration.",
    description:
      "Developed a responsive website to showcase products and integrate with Square for payments, focusing on user experience and real-world freelance development.",
    href: "https://www.emc2creations.com",
    featured: true,
    imageSrc: "/images/projects/emc2Creations.png",
  },
  {
    title: "All New Things (ANT)",
    summary: "A social platform for challenge-based group activities.",
    description:
      "Built during a 24-hour hackathon, this app allows users to create and join groups centered around daily and weekly challenges.",
    href: "/projects/ant",
    imageSrc: "/images/projects/antWeb.png",
  },
  {
    title: "Linux File System",
    summary: "A custom file system implementation in C.",
    description:
      "Developed a file system with user permissions in a Linux environment, gaining experience with system-level programming and OS concepts.",
    href: "/projects/linux-file-system",
    imageSrc: "/images/projects/linuxfilesystemproj.png",
  },
  {
    title: "Banana AI",
    summary: "A machine learning model for classifying banana ripeness.",
    description:
      "Trained an image classification model achieving ~90% accuracy to determine banana ripeness and integrated it into an application.",
    href: "https://github.com/BobbyT432/BananAI",
    imageSrc: "/images/projects/bananaAI.png",
  },
  {
    title: "Prisoner of Time",
    summary: "A time-based puzzle game built during a game jam.",
    description:
      "A game where players exist across past, present, and future timelines simultaneously, using time-switching mechanics to solve puzzles.",
    href: "/projects/prisoner-of-time",
    imageSrc: "/images/projects/prisonerOfTime.png",
  },
  {
    title: "Game 1 of 20 - Pong",
    summary: "A recreation of Pong with custom visuals and mechanics.",
    description:
      "Rebuilt the classic Pong game with custom UI, sound, and gameplay improvements while exploring physics and vector-based movement systems.",
    href: "https://github.com/kenji-adachi/Pong-Remake-Game-1",
    imageSrc: "/images/projects/game1pong.png",
  },
  {
    title: "Node Graph Sketch Pad",
    summary: "An interactive graph visualization and editing tool.",
    description:
      "A tool for creating and manipulating node graphs with features like edge connections, node movement, and real-time graph data display.",
    href: "/projects/node-graph",
    imageSrc: "/images/projects/graphnode.png",
  },
  {
    title: "Desk Weather Station",
    summary: "A desktop temperature and humidity monitoring device.",
    description:
      "Learning embedded system basics using an ESP32 and a sensor to gather temperature and humidity of a room and display it.",
    href: "https://github.com/kenji-adachi/desk-weather-station",
    featured: true,
    imageSrc: "/images/projects/deskWeatherStation.jpeg",
  },
];
