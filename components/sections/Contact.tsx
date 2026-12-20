"use client";

import SectionHeading from "@/components/ui/SectionHeading";

export default function Contact() {
  return (
    <section
      id="Contact"
      className="py-16 px-4 bg-bgLight-100 dark:bg-bgDark-800"
    >
      <SectionHeading>Let's Connect</SectionHeading>
      <p className="text-center mb-4 text-lg text-gray-700 dark:text-gray-300">
        I'm always open to new opportunities and collaborations. Feel free to
        reach out through any of the links below.
      </p>
      <div className="flex justify-center gap-6">
        <a
          href="https://www.linkedin.com/in/kenjiada/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/kenji-adachi"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-800 dark:text-gray-200 hover:underline"
        >
          GitHub
        </a>
        <a
          href="mailto:kenjiadachi.dev@gmail.com"
          className="text-green-600 dark:text-green-400 hover:underline"
        >
          Email
        </a>
      </div>
    </section>
  );
}
