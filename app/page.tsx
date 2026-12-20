import Hero from "@/components/sections/Hero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import WIWO from "@/components/sections/WIWO";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="pt-17 h-min-screen w-full">
      <Hero />
      <FeaturedProjects />
      <WIWO />
      <Experience />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}
