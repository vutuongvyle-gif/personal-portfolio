import { newsItems } from "@/data/news";

export function NewsSection() {
  return (
    <section
      id="news"
      className="bg-white dark:bg-slate-900 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            News
          </h2>
          <p className="mt-3 text-base text-gray-600 dark:text-gray-400">
            Recent milestones, publications, and career updates.
          </p>
        </div>

        <ul className="mt-10 max-w-3xl mx-auto space-y-4">
          {newsItems.map((item) => (
            <li
              key={`${item.date}-${item.tag}`}
              className="rounded-2xl bg-white dark:bg-slate-800/80 ring-1 ring-gray-900/5 dark:ring-white/10 shadow-md hover:shadow-lg transition-all duration-300 p-6"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2.5">
                <span className="text-sm font-semibold tabular-nums text-gray-500 dark:text-gray-400">
                  {item.date}
                </span>
                <span className="inline-flex items-center rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900/40 dark:text-primary-300 px-3 py-0.5 text-xs font-medium">
                  {item.tag}
                </span>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-200">
                <span>{item.summary}</span>
                {item.link && (
                  <>
                    {" "}
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-primary-600 dark:text-primary-400 hover:underline whitespace-nowrap"
                    >
                      <span>{item.link.label}</span>
                      <span aria-hidden="true">-&gt;</span>
                    </a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
