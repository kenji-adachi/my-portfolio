export interface Project {
  title: string;
  description: string;
  href: string;
  imageSrc?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Portfolio Website",
    description: "This very site built with Next.js, Tailwind and TypeScript.",
    href: "/projects/portfolio",
    featured: true,
  },
  {
    title: "emc2 Website",
    description: "A real-time chat application using WebSockets and React.",
    href: "/projects/chat-app",
    featured: true,
  },
  {
    title: "Task Manager",
    description: "A productivity tool for managing tasks with deadlines.",
    href: "/projects/task-manager",
  },
  {
    title: "Weather Dashboard",
    description: "Shows weather information using external APIs.",
    href: "/projects/weather-dashboard",
  },
  {
    title: "E-commerce Store",
    description: "A simple online store built with headless CMS.",
    href: "/projects/ecommerce-store",
  },
];
