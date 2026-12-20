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
      <div className="sm:flex max-w-5xl mx-auto space-y-8 gap-30 justify-items-center">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="flex-1">
            <h3 className="text-xl font-semibold capitalize mb-4">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(items as string[]).map((item) => (
                <span
                  key={item}
                  className="inline-block px-3 py-1 bg-bgLight-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
