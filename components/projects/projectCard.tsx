import Link from "next/link";

interface ProjectCardProps {
  title: string;
  description: string;
  href: string;
  imageSrc?: string;
}

export default function ProjectCard({
  title,
  description,
  href,
  imageSrc,
}: ProjectCardProps) {
  return (
    <Link href={href} className="block max-w-sm">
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
          <p className="text-gray-700 dark:text-gray-300">{description}</p>
        </div>
      </div>
    </Link>
  );
}
