"use client";

import { useState } from "react";
import {
  PROJECT_CATEGORIES,
  projects,
  type ProjectCategory,
} from "@/data/projects";

type FilterCategory = "All" | ProjectCategory;

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="bg-white dark:bg-slate-900 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Projects
          </h2>
          <p className="mt-3 text-base text-gray-600 dark:text-gray-400">
            Selected work in multi-agent workflows, cloud data platforms, machine learning, and open source.
          </p>
        </div>

        {/* Centered Filter Bar */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap justify-center gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-primary-600 to-secondary-600 text-white border-transparent shadow-md"
                    : "bg-white dark:bg-slate-800/80 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-600 hover:text-primary-600 dark:hover:text-primary-400"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3-Column Elevated Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl bg-white dark:bg-slate-800/80 ring-1 ring-gray-900/5 dark:ring-white/10 shadow-md hover:shadow-xl hover:shadow-primary-500/10 hover:-translate-y-1 transition-all duration-300 p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900/40 dark:text-primary-300 px-3 py-0.5 text-xs font-medium">
                  {project.category}
                </span>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    title="View on GitHub"
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900/70 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 hover:border-primary-400 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>

              <h3 className="mt-3.5 text-lg font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300 flex-1">
                {project.summary}
              </p>

              {project.tags.length > 0 && (
                <div className="mt-5 pt-4 border-t border-gray-100 dark:border-slate-700/70 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-gray-100 dark:bg-slate-900/80 border border-gray-200/70 dark:border-slate-700/70 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
