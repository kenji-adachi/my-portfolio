"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
      className={`top-0 fixed w-full h-17 z-50 bg-bg-dark text-bg-light transition-opacity ${
        scrolled ? "opacity-85" : "opacity-100"
      }`}
    >
      <nav className="flex justify-between p-4 text-2xl">
        <a className="font-bold" href="#Hero">
          <strong>Kenji Adachi</strong>
        </a>

        <div className="flex justify-between text-center gap-5">
          <a href="#About" className="flex-2">
            About Me
          </a>
          <a href="#AllProjects" className="flex-1">
            Projects
          </a>
          <a href="#Experience" className="flex-1">
            Experience
          </a>
          <a href="#Resume" className="flex-1">
            Resume
          </a>
          <button
            onClick={() => {
              setTheme(theme === "dark" ? "light" : "dark");
            }}
            className=""
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>
        </div>
      </nav>
      {/* <hr /> */}
    </div>
  );
}
