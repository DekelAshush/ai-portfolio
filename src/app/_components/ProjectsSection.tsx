"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, Folder } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";
import {
  PROJECT_CATEGORIES,
  type ProjectCategoryId,
} from "@/types/project";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId | null>(
    null,
  );

  const visibleProjects = useMemo(() => {
    if (!activeCategory) return [];
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const activeMeta = PROJECT_CATEGORIES.find(
    (category) => category.id === activeCategory,
  );

  return (
    <section
      id="projects"
      className="relative border-t border-zinc-800/50 bg-zinc-950 px-6 py-24 sm:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Projects
          </h2>
          <p className="mt-3 max-w-2xl text-zinc-400">
            Open a folder to see the work in that group.
          </p>
        </div>

        {activeCategory && activeMeta ? (
          <div>
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className="mb-6 inline-flex items-center gap-2 rounded-lg border border-zinc-700/70 bg-zinc-900/60 px-3 py-1.5 text-sm font-medium text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-zinc-50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All folders
            </button>
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-zinc-50">
                {activeMeta.title}
              </h3>
              <p className="mt-2 text-zinc-400">{activeMeta.description}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {PROJECT_CATEGORIES.map((category) => {
              const count = projects.filter(
                (project) => project.category === category.id,
              ).length;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className="group rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6 text-left transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.15)]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                      <Folder className="h-7 w-7" aria-hidden />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-zinc-50">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {category.description}
                      </p>
                      <p className="mt-3 text-xs font-medium uppercase tracking-wide text-zinc-500">
                        {count} {count === 1 ? "project" : "projects"}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
