import { useState } from 'react'
import { ArrowUpRight, FolderGit2, Lock } from 'lucide-react'
import { portfolioConfig, uiCopy, type Lang, type ProjectStatus } from '../data/portfolio'

interface ProjectsSectionProps {
  lang: Lang
}

type FilterOption = 'all' | ProjectStatus

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all')

  const filteredProjects =
    filter === 'all'
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((project) => project.status === filter)

  const filterButtons: { key: FilterOption; label: string }[] = [
    { key: 'all', label: uiCopy.projects.filters.all[lang] },
    { key: 'corporate', label: uiCopy.projects.filters.corporate[lang] },
    { key: 'production', label: uiCopy.projects.filters.production[lang] },
    { key: 'in_development', label: uiCopy.projects.filters.in_development[lang] },
  ]

  return (
    <section id="projects" className="section-divider mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2dd4bf]">
            {uiCopy.projects.eyebrow[lang]}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#f5f7fa] sm:text-3xl">
            {uiCopy.projects.title[lang]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#98a2b3] sm:text-base">
            {uiCopy.projects.subtitle[lang]}
          </p>
        </div>

        {/* Status filter */}
        <div
          className="inline-flex w-fit flex-wrap items-center rounded-lg border border-white/10 bg-white/[0.02] p-1"
          role="tablist"
          aria-label="Project status filter"
        >
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              id={`project-filter-${btn.key}`}
              type="button"
              role="tab"
              aria-selected={filter === btn.key}
              onClick={() => setFilter(btn.key)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                filter === btn.key
                  ? 'bg-white/12 text-[#eef1f5]'
                  : 'text-[#98a2b3] hover:text-[#eef1f5]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Project cards grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, index) => {
          const isProduction = project.status === 'production'
          const isCorporate = project.status === 'corporate'
          const isFeaturedFullWidth = filteredProjects.length % 2 === 1 && index === 0

          const badgeClass = isCorporate
            ? 'bg-sky-400/10 text-sky-300'
            : isProduction
              ? 'bg-[#2dd4bf]/10 text-[#5eead4]'
              : 'bg-amber-400/10 text-amber-300'

          const dotClass = isCorporate
            ? 'bg-sky-400'
            : isProduction
              ? 'bg-[#2dd4bf]'
              : 'bg-amber-400'

          return (
            <article
              key={project.id}
              id={`project-card-${project.id}`}
              className={`surface-card surface-card-interactive flex flex-col justify-between rounded-xl p-6 sm:p-7 ${
                isFeaturedFullWidth ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Top metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#667085]">
                    {project.clientOrOrg} · {project.year}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium ${badgeClass}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
                    {uiCopy.projects.statusLabels[project.status][lang]}
                  </span>
                </div>

                {/* Title & optional repo name */}
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#f5f7fa]">
                  {project.name}
                </h3>
                {project.repoName && (
                  <p className="mt-1 font-mono text-xs text-[#667085]">
                    github.com/GiovannyS/{project.repoName}
                  </p>
                )}

                {/* Description */}
                <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]">
                  {project.summary[lang]}
                </p>

                {/* Highlights */}
                <ul className="mt-4 space-y-2 text-sm text-[#98a2b3]">
                  {project.highlights[lang].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2dd4bf]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: stack + links */}
              <div className="mt-6 border-t border-white/[0.06] pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#cbd5e1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#2dd4bf] transition-colors hover:text-[#5eead4]"
                    >
                      <span>{uiCopy.projects.liveDemo[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.repoUrl && !project.isPrivateRepo && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#cbd5e1] transition-colors hover:text-[#eef1f5]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-[#98a2b3]" />
                      <span>{uiCopy.projects.viewRepo[lang]}</span>
                    </a>
                  )}

                  {project.isPrivateRepo && !project.liveUrl && (
                    <span className="inline-flex items-center gap-1.5 text-[#667085]">
                      <Lock className="h-3.5 w-3.5" />
                      <span>{uiCopy.projects.privateRepoNote[lang]}</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
