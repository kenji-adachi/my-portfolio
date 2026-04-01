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
  description,
  href,
  imageSrc,
}: ProjectCardProps) {
  return (
    <Link href={href} className="block max-w-sm sm:min-w-sm px-5">
      <div className="bg-white dark:bg-bgDark-700 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
        {imageSrc && (
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-48 object-cover"
          />
        )}
        <div className="p-4">
          <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
            {title}
          </h3>
          <p className="text-gray-700 dark:text-gray-300">{summary}</p>
        </div>
      </div>
    </Link>
  );
}
