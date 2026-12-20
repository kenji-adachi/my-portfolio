"use client";

import { experiences } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section
      id="Experience"
      className="py-16 px-4 bg-bgLight-100 dark:bg-bgDark-800"
    >
      <SectionHeading>Experience</SectionHeading>
      <div className="relative max-w-xl mx-auto">
        {/* vertical timeline line */}
        <div className="absolute left-4 top-0 bottom-0 border-l-2 border-dashed border-bgDark-800 dark:border-gray-700" />
        {experiences.map((exp, idx) => (
          <div key={exp.title + exp.timeframe} className="pl-10 mb-8">
            <div className="bg-white dark:bg-bgDark-900 p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold mb-2">
                {exp.title}
                {exp.company ? ` @ ${exp.company}` : ""}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                {exp.timeframe}
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
