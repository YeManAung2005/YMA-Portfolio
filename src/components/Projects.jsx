import { useEffect, useMemo, useState } from 'react'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'
import { useReveal } from '../hooks/useReveal'

function getInitialFilter(categories) {
  if (typeof window === 'undefined') return 'All'
  const param = new URLSearchParams(window.location.search).get('filter')
  if (!param) return 'All'
  const match = categories.find((cat) => cat.toLowerCase() === param.toLowerCase())
  return match ?? 'All'
}

export function Projects({ projects }) {
  const { ref: sectionRef, isVisible } = useReveal()
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)))
    return ['All', ...unique]
  }, [projects])

  const [activeFilter, setActiveFilter] = useState(() => getInitialFilter(categories))
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const url = new URL(window.location.href)
    if (activeFilter === 'All') {
      url.searchParams.delete('filter')
    } else {
      url.searchParams.set('filter', activeFilter.toLowerCase())
    }
    window.history.replaceState({}, '', url.toString())
  }, [activeFilter])

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.category === activeFilter)
  }, [projects, activeFilter])

  const hasWideLeadCard = activeFilter === 'All' && filteredProjects.length % 2 === 1

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className={`reveal mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mb-8 flex flex-col gap-5">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            01 / Featured Work
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl"
          >
            Selected Projects
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
            Personal builds and collaborative academic projects. Filter by category or open a case study for details.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 sm:flex-nowrap"
        >
          {categories.map((category) => {
            const isActive = activeFilter === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(category)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 active:scale-[0.97] ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={`${activeFilter}-${project.id}`}
              project={project}
              featuredWide={hasWideLeadCard && index === 0}
              animationDelay={Math.min(index * 45, 220)}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] p-10 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            No projects found in <strong className="text-[var(--text)]">{activeFilter}</strong> yet.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('All')}
            className="mt-4 cursor-pointer rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:bg-[var(--surface-muted)]"
          >
            Show all projects
          </button>
        </div>
      )}

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
