import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  title: string;
  summary: string;
  description: string;
  href: string;
  imageSrc?: string;
}

export default function ProjectCard({
  title,
  summary,
  href,
  imageSrc,
}: ProjectCardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:border-white/10 dark:bg-bgDark-700"
    >
      <article className="flex h-full flex-col">
        {imageSrc && (
          <div className="relative aspect-video overflow-hidden bg-bgLight-200 dark:bg-bgDark-800">
            <Image
              src={imageSrc}
              alt={title}
              fill
              sizes="(max-width: 560px) calc(100vw - 2rem), (max-width: 1200px) 50vw, 25vw"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-2 min-h-14 text-xl font-semibold leading-snug text-gray-900 dark:text-gray-100">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            {summary}
          </p>
        </div>
      </article>
    </Link>
  );
}
