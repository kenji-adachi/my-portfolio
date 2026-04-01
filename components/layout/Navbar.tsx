"use client";

import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <div
        className={`top-0 fixed w-full h-17 z-50 bg-bg-dark text-bg-light transition-opacity ${
          scrolled ? "opacity-85" : "opacity-100"
        }`}
      >
        <nav className="justify-between p-4 text-xl sm:text-2xl hidden sm:flex">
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
            <a href="#Skills" className="flex-1">
              Skills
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

        {/* Mobile Version */}
        <nav className="flex justify-between p-4 text-xl sm:text-2xl sm:hidden items-center">
          <a className="font-bold" href="#Hero">
            <strong>Kenji Adachi</strong>
          </a>

          <div className="flex gap-5">
            <button
              onClick={() => {
                setTheme(theme === "dark" ? "light" : "dark");
              }}
              className="items-center"
            >
              {theme === "dark" ? "🌙" : "☀️"}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-4xl">
              =
            </button>
          </div>
        </nav>
        {/* Mobile Menu - Outside fixed navbar so it pushes content */}
        <div
          className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen ? "max-h-screen" : "max-h-0"
          }`}
        >
          <div className="flex flex-col bg-bg-dark text-bg-light p-4 gap-4 text-lg border-b border-bg-light border-opacity-20">
            <a href="#About" onClick={() => setMenuOpen(false)}>
              About Me
            </a>
            <a href="#AllProjects" onClick={() => setMenuOpen(false)}>
              Projects
            </a>
            <a href="#Experience" onClick={() => setMenuOpen(false)}>
              Experience
            </a>
            <a href="#Skills" onClick={() => setMenuOpen(false)}>
              Skills
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
