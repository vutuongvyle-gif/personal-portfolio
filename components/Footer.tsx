export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-slate-950/70 border-t border-gray-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 flex flex-col items-center justify-center gap-2 text-center text-sm text-gray-600 dark:text-slate-400">
        <p>&copy; {year} Serena Le. Auckland, New Zealand.</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-gray-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
        >
          <span>Back to top</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
            aria-hidden="true"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
