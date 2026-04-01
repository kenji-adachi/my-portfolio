"use client";

import ProjectCard from "@/components/projects/projectCard";
import { projects } from "@/data/projects";

// grab featured or default to first three
const featured = projects.filter((p) => p.featured).slice(0, 3);

export default function FeaturedProjects() {
  return (
    <section
      id="FeaturedProjects"
      className="py-16 bg-bgLight-100 dark:bg-bgDark-800"
    >
      <h2 className="text-3xl font-bold text-center mb-8">Featured Projects</h2>
      <div className="flex flex-wrap justify-center gap-8">
        {featured.map((proj) => (
          <ProjectCard key={proj.title} {...proj} />
        ))}
      </div>
    </section>
  );
}
