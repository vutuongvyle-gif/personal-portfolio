import { experiences } from "@/data/experience";

function BriefcaseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-slate-50/70 dark:bg-slate-950/50 border-y border-gray-200/70 dark:border-slate-800/80 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Experience
          </h2>
          <p className="mt-3 text-base text-gray-600 dark:text-gray-400">
            Work history across AI engineering, cloud data platforms, and product analytics.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical gradient timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary-500 via-primary-400 to-secondary-500/50"
          />

          <ol className="space-y-6">
            {experiences.map((exp) => (
              <li
                key={`${exp.role}-${exp.organization}-${exp.period}`}
                className="group relative pl-14 sm:pl-16"
              >
                {/* Circular briefcase node */}
                <div className="absolute left-0 top-5">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-primary-500/20 blur-sm group-hover:bg-primary-500/35 transition-colors duration-300"
                  />
                  <div className="relative w-8 h-8 bg-white dark:bg-slate-900 border-2 border-primary-500 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300">
                    <BriefcaseIcon className="w-4 h-4" />
                  </div>
                </div>

                {/* Experience card */}
                <div className="bg-white dark:bg-slate-800/70 rounded-xl border border-gray-200 dark:border-slate-700/80 p-6 hover:border-primary-300 dark:hover:border-primary-500/40 transition-all duration-300 group-hover:translate-x-1 shadow-sm hover:shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm sm:text-base">
                        <span className="text-primary-600 dark:text-primary-400 font-medium">
                          {exp.organization}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400">
                          {" - "}
                          {exp.location}
                        </span>
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-gray-100 dark:bg-slate-900/70 border border-gray-200/70 dark:border-slate-700/70 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 whitespace-nowrap">
                      <CalendarIcon className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400 shrink-0" />
                      <span>{exp.period}</span>
                    </span>
                  </div>

                  {exp.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300 list-disc pl-5 marker:text-primary-500 dark:marker:text-primary-400">
                      {exp.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
