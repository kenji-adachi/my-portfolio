"use client";

import ProjectGrid from "@/components/projects/projectGrid";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="AllProjects"
      className="py-16 px-10 bg-bgLight-100 dark:bg-bgDark-800"
    >
      <h2 className="text-3xl font-bold text-center mb-8">All Projects</h2>
      <ProjectGrid projects={projects} />
    </section>
  );
}
