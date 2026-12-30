const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kenjiada/",
    description: "Connect professionally",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/kenji-adachi",
    description: "Explore my projects",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:kenjiadachi.dev@gmail.com",
    description: "kenjiadachi.dev@gmail.com",
    external: false,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@devbakerystudio",
    description: "@devbakerystudio",
    external: true,
  },
  {
    label: "itch.io",
    href: "https://dev-bakery.itch.io/",
    description: "Play my games",
    external: true,
  },
];

export default function Footer() {
  return (
    <footer
      id="Contact"
      className="bg-bgLight-100 px-4 pb-8 pt-16 dark:bg-bgDark-800"
    >
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-linear-to-br from-blue-400 via-cyan-600 to-blue-900 px-6 py-10 text-white shadow-xl transition-colors duration-500 dark:from-blue-950 dark:via-indigo-900 dark:to-purple-950 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-40 -z-10 size-[30rem] rounded-full bg-cyan-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 right-1/4 -z-10 size-96 rounded-full bg-fuchsia-400/20 blur-3xl"
        />

        <div className="relative max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            Thanks for stopping by
          </p>
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Let&apos;s connect
          </h2>
          <p className="text-base leading-relaxed text-white/90 sm:text-lg">
            I&apos;d love to hear what you&apos;re working on, talk games, or
            explore a chance to collaborate. Reach out or find me around the
            web.
          </p>
        </div>

        <div className="relative mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="group flex min-h-24 flex-col justify-between rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span className="text-lg font-semibold">{link.label}</span>
              <span className="mt-2 text-sm text-white/75 transition group-hover:text-white">
                {link.description}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-black/10 pt-5 text-sm text-gray-600 dark:border-white/10 dark:text-gray-400 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Kenji Adachi. All rights reserved.</p>
        <a
          href="#Hero"
          className="font-medium transition hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:hover:text-cyan-300 dark:focus-visible:outline-cyan-300"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
