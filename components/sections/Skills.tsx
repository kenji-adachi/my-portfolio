"use client";

import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="Skills"
      className="py-16 px-4 bg-bgLight-50 dark:bg-bgDark-800"
    >
      <h2 className="text-3xl font-bold text-center mb-8">Skills</h2>
      <div className="max-w-3xl mx-auto space-y-8">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-xl font-semibold capitalize mb-4">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(items as string[]).map((item) => (
                <span
                  key={item}
                  className="inline-block px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm"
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
