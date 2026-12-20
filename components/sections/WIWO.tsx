import SectionHeading from "@/components/ui/SectionHeading";

export default function WIWO() {
  return (
    <section
      id="WhatIAmWorkingOn"
      className="overflow-hidden bg-bgLight-100 px-4 py-16 dark:bg-bgDark-800"
    >
      <SectionHeading>What I'm Working On</SectionHeading>

      <article className="relative isolate mx-auto flex min-h-[26rem] max-w-7xl items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-950 via-indigo-900 to-purple-950 px-7 py-12 text-white shadow-xl sm:px-12 md:px-16">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-40 -z-10 size-[30rem] rounded-full bg-cyan-400/20 blur-3xl sm:-right-20 sm:size-[38rem]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 right-1/4 -z-10 size-96 rounded-full bg-fuchsia-500/20 blur-3xl"
        />

        <div className="max-w-3xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
            Updated Notes <span className="px-2">/</span> Dec 2026
          </p>
          <h3 className="mb-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Learning embedded systems
          </h3>
          <p className="max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            I am creating a desk weather station using an ESP32 microchip and a
            BME280 sensor to monitor the temperature and humidity of the room.
            The data is displayed on a SSD1306 OLED screen. I plan to create a
            web app and API to collect and view the data online.
          </p>
          <p className="mt-8 text-sm font-medium text-cyan-200">
            SOFTWARE <span className="px-2 text-white/50">•</span> GAMES{" "}
            <span className="px-2 text-white/50">•</span> EXPERIMENTS
          </p>
        </div>
      </article>
    </section>
  );
}
