import { ArrowUpRight, Github, Lock, Users } from 'lucide-react'

export function ProjectCard({ project, onOpenDetails, featuredWide = false, animationDelay = 0 }) {
  return (
    <article
      style={{ animationDelay: `${animationDelay}ms` }}
      className={`card-lift card-filter-in group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-[var(--shadow-card)] hover:border-[var(--border-strong)] ${
        featuredWide ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
      }`}
    >
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-muted)] ${
          featuredWide ? 'md:col-span-7 md:aspect-auto md:min-h-[280px] md:border-b-0 md:border-r' : ''
        }`}
      >
        <img
          src={project.image}
          alt={project.imageAlt || `${project.title} preview`}
          width="800"
          height="450"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featuredWide ? 'md:col-span-5 md:p-7' : ''}`}>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono font-medium text-[var(--text)]">
            {project.category}
          </span>
          <span className="font-mono text-[var(--text-muted)]">{project.year}</span>
        </div>

        <h3 className={`mt-3 font-semibold tracking-tight text-[var(--text)] ${featuredWide ? 'text-2xl' : 'text-xl'}`}>
          {project.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
          {project.summary}
        </p>

        {project.tags?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.tags.slice(0, 5).map((tag) => (
              <li
                key={tag}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-muted)]"
              >
                {tag}
              </li>
            ))}
            {project.tags.length > 5 && (
              <li className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-muted)]">
                +{project.tags.length - 5}
              </li>
            )}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="cursor-pointer rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-all duration-150 hover:bg-[var(--accent-strong)] active:scale-[0.98]"
          >
            Case Study
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:bg-[var(--surface-muted)]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:bg-[var(--surface-muted)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              Source
            </a>
          ) : project.isPrivateRepo ? (
            <span className="inline-flex items-center gap-1.5 px-1 text-xs font-medium text-[var(--text-muted)]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Private Repo
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-1 text-xs font-medium text-[var(--text-muted)]">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Team Project
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
