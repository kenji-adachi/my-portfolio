"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="Hero"
      className="flex flex-col items-center justify-center h-150 text-center px-5 bg-linear-to-br
       dark:from-blue-600 dark:via-purple-600 dark:to-pink-500 text-white relative
       from-blue-400 via-cyan-600 to-blue-900 transition-colors duration-500"
    >
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4">
        Hey, I'm <span className="text-highlight">Kenji</span>
      </h1>
      <p className="text-lg sm:text-xl max-w-2xl">
        🌐Software developer, 🎮Game developer, and 🎥Content creator.
      </p>
      <p className="text-lg sm:text-xl max-w-2xl mb-8">
        I love to create, problem solve, and think outside the box. <br />
        Check out my journey below!
      </p>
      {/* <div className="absolute bottom-0 right-1/8">
        <Image
          src={"/images/me/no-bg-photo-me.png"}
          alt=""
          width={500}
          height={400}
        ></Image>
      </div> */}
      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href="/public/documents/KenjiAdachi_SoftwareEngineerResume.pdf"
          download={"KenjiAdachi_SoftwareEngineer_Resume.pdf"}
          className="px-6 py-3 bg-white text-blueHues-600 font-semibold rounded-lg shadow-md hover:shadow-2xl transition"
        >
          Download Resume
        </a>
        <a
          href="#AllProjects"
          className="px-6 py-3 bg-accentYellow text-blue-900 font-semibold rounded-lg shadow-md hover:shadow-2xl transition"
        >
          View Projects
        </a>
      </div>
    </section>
  );
}
