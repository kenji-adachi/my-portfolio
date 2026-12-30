import ProjectCard from "./projectCard";
import { Project } from "@/data/projects";

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="mx-auto grid w-full max-w-7xl grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] items-stretch gap-6">
      {projects.map((proj) => (
        <ProjectCard key={proj.title} {...proj} />
      ))}
    </div>
  );
}
