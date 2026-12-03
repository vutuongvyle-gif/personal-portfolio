import { newsItems } from "@/data/news";

export function NewsSection() {
  return (
    <section
      id="news"
      className="bg-white dark:bg-slate-950 py-14 sm:py-18"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            News
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Recent milestones, publications, and career updates.
          </p>
        </div>

        <ul className="mt-8 divide-y divide-slate-200/80 dark:divide-slate-800/80 border-t border-slate-200/80 dark:border-slate-800/80">
          {newsItems.map((item) => (
            <li
              key={`${item.date}-${item.tag}`}
              className="py-5 flex flex-col sm:flex-row sm:items-baseline gap-2.5 sm:gap-6"
            >
              <div className="sm:w-28 shrink-0 text-sm font-medium tabular-nums text-slate-500 dark:text-slate-400">
                {item.date}
              </div>

              <div className="flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center rounded-full border border-blue-200/80 dark:border-sky-800/70 bg-blue-50/70 dark:bg-sky-950/50 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:text-sky-400 mr-2.5 align-baseline">
                  {item.tag}
                </span>
                <span>{item.summary}</span>
                {item.link && (
                  <>
                    {" "}
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-sky-400 hover:underline whitespace-nowrap"
                    >
                      <span>{item.link.label}</span>
                      <span aria-hidden="true">-&gt;</span>
                    </a>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
