"use client";

import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section
      id="About"
      className="py-16 px-4 bg-bgLight-100 dark:bg-bgDark-800"
    >
      <SectionHeading>About Me</SectionHeading>
      <p className="max-w-3xl mx-auto text-lg leading-relaxed text-gray-800 dark:text-gray-200">
        I'm a developer who loves building clean, user-centered web
        applications, fun games, and quirky side projects. I enjoy turning
        complex problems into responsive, functional solutions. Outside of
        coding, you'll find me exploring new tech, discovering indie games,
        staying active, and spending time with loved ones. As a Japanese
        American, I also love connecting with my roots, especially through great
        food. Let's grab a bite and connect!
      </p>
    </section>
  );
}
