import ProjectCard from "./projectCard";
import { Project } from "@/data/projects";

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-center justify-items-center">
      {projects.map((proj) => (
        <ProjectCard key={proj.title} {...proj} />
      ))}
    </div>
  );
}
