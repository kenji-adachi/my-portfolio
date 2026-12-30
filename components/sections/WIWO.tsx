import SectionHeading from "@/components/ui/SectionHeading";

export default function WIWO() {
  return (
    <section
      id="WhatIAmWorkingOn"
      className="overflow-hidden bg-bgLight-100 px-4 py-16 dark:bg-bgDark-800"
    >
      <SectionHeading>What I&apos;m Working On</SectionHeading>

      <article className="relative isolate mx-auto flex min-h-[26rem] max-w-7xl items-center overflow-hidden rounded-[2rem] bg-linear-to-br from-blue-400 via-cyan-600 to-blue-900 px-7 py-12 text-white shadow-xl transition-colors duration-500 dark:from-blue-950 dark:via-indigo-900 dark:to-purple-950 sm:px-12 md:px-16">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-40 -z-10 size-[30rem] rounded-full bg-cyan-400/20 blur-3xl sm:-right-20 sm:size-[38rem]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 right-1/4 -z-10 size-96 rounded-full bg-fuchsia-500/20 blur-3xl"
        />

        <div className="max-w-3xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white/85">
            Updated Notes <span className="px-2">/</span> Dec 2026
          </p>
          <h3 className="mb-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Learning embedded systems
          </h3>
          <p className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            I want to learn how to bridge my software skills into hardware. I
            have always been interested in robots and internet of things
            technology, so gaining the experience to bridge software and
            hardware will be beneficial to my future career plans.
          </p>
          <p className="mt-8 text-sm font-medium text-white/85">
            WEB DEVELOPMENT <span className="px-2 text-white/50">•</span>{" "}
            LEARNING GODOT <span className="px-2 text-white/50">•</span> ESP32
          </p>
        </div>
      </article>
    </section>
  );
}
