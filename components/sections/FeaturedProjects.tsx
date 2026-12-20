"use client";

import ProjectCard from "@/components/projects/projectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

// grab featured or default to first three
const featured = projects.filter((p) => p.featured).slice(0, 3);

export default function FeaturedProjects() {
  return (
    <section
      id="FeaturedProjects"
      className="bg-bgLight-100 px-4 py-16 dark:bg-bgDark-800"
    >
      <SectionHeading>Featured Projects</SectionHeading>
      <div className="flex flex-wrap justify-center gap-8">
        {featured.map((proj) => (
          <ProjectCard key={proj.title} {...proj} />
        ))}
      </div>
    </section>
  );
}
