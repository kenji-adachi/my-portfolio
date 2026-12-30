"use client";

import { skills } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Skills() {
  return (
    <section
      id="Skills"
      className="py-16 px-4 bg-bgLight-100 dark:bg-bgDark-800"
    >
      <SectionHeading>Skills</SectionHeading>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
        {Object.entries(skills).map(([category, items]) => (
          <article
            key={category}
            className="relative isolate overflow-hidden rounded-[2rem] bg-linear-to-br from-blue-400 via-cyan-600 to-blue-900 p-6 text-white shadow-xl transition-colors duration-500 dark:from-blue-950 dark:via-indigo-900 dark:to-purple-950"
          >
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 -z-10 size-48 rounded-full bg-cyan-300/20 blur-3xl"
            />
            <h3 className="mb-4 text-xl font-semibold capitalize">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(items as string[]).map((item) => (
                <span
                  key={item}
                  className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white backdrop-blur-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
