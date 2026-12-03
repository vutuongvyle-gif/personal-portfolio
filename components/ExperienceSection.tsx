import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-slate-50/70 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/70 py-14 sm:py-18"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Experience
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Work history across AI engineering, cloud data platforms, and product analytics.
          </p>
        </div>

        <ol className="mt-8 relative border-l border-slate-200 dark:border-slate-800 ml-2.5 sm:ml-3 space-y-6">
          {experiences.map((exp, index) => (
            <li
              key={`${exp.role}-${exp.organization}-${exp.period}`}
              className="pl-6 sm:pl-8 relative"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[5px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-slate-50 dark:ring-slate-900 ${
                  index === 0
                    ? "bg-blue-700 dark:bg-sky-400"
                    : "bg-slate-300 dark:bg-slate-600"
                }`}
              />

              <div className="rounded-xl border border-slate-200/85 dark:border-slate-800 bg-white dark:bg-slate-950/80 p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {exp.organization}
                      </span>
                      {" - "}
                      <span>{exp.location}</span>
                    </p>
                  </div>

                  <span className="inline-flex items-center self-start rounded-full bg-slate-100 dark:bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                {exp.highlights.length > 0 && (
                  <ul className="mt-3.5 space-y-1.5 text-sm leading-6 text-slate-600 dark:text-slate-300 list-disc pl-5 marker:text-slate-400 dark:marker:text-slate-500">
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
    </section>
  );
}
