export default function Footer() {
  return (
    <footer className="py-8 text-center bg-bgLight-200 dark:bg-bg-dark">
      <div className="flex justify-center gap-6 mb-4">
        <a
          href="https://www.linkedin.com/in/your-profile"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/your-username"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          GitHub
        </a>
        <a href="mailto:your.email@example.com" className="hover:underline">
          Contact
        </a>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        &copy; {new Date().getFullYear()} Kenji Adachi. All rights reserved.
      </p>
    </footer>
  );
}
