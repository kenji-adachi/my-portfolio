"use client";

import ProjectGrid from "@/components/projects/projectGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="AllProjects"
      className="py-16 px-10 bg-bgLight-100 dark:bg-bgDark-800"
    >
      <SectionHeading>All Projects</SectionHeading>
      <ProjectGrid projects={projects} />
    </section>
  );
}
