"use client";

import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section
      id="About"
      className="py-16 px-4 bg-bgLight-100 dark:bg-bgDark-800"
    >
      <SectionHeading>About Me</SectionHeading>
      <div className="mx-auto grid max-w-6xl items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="relative mx-auto aspect-square w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-none">
          <Image
            src="/images/me/photo-of-me-splash.png"
            alt="Kenji Adachi"
            fill
            sizes="(max-width: 640px) 18rem, (max-width: 1024px) 22rem, 40vw"
            className="object-contain drop-shadow-xl"
          />
        </div>
        <div className="rounded-[2rem] bg-white/55 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur-sm sm:p-8 lg:p-10 dark:bg-bgDark-700/50 dark:ring-white/10">
          <p className="text-base leading-8 text-gray-800 sm:text-lg lg:text-xl dark:text-gray-200">
            I&apos;m a developer who loves building clean, user-centered web
            applications, fun games, and quirky side projects. I enjoy turning
            complex problems into responsive, functional solutions. Outside of
            coding, you&apos;ll find me exploring new tech, discovering indie games,
            staying active, and spending time with loved ones. As a Japanese
            American, I also love connecting with my roots, especially through
            great food. Let&apos;s grab a bite and connect!
          </p>
        </div>
      </div>
    </section>
  );
}
