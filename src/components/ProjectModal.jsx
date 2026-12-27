import { useEffect, useId, useRef } from 'react'
import { ArrowUpRight, CheckCircle2, Github, Lock, Users, X } from 'lucide-react'

/**
 * Native <dialog> modal following Modern Web Guidance:
 * - Uses showModal() for top-layer rendering, inert background, focus containment, and Esc handling.
 * - Uses closedby="any" for declarative light-dismiss with pointer-bounds fallback for Safari.
 * - Avoids role="dialog", aria-modal, manual focus traps, and body overflow locks.
 * - Outer <dialog> stays overflow-hidden with an inner scroll container so rounded corners stay crisp.
 */
export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  // Fallback light-dismiss for browsers without native `closedby` support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (event) => {
      pressedOutside = isOutside(event)
    }
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close()
      }
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const handleDialogClose = () => {
    const dialog = dialogRef.current
    if (dialog) {
      dialog.returnValue = ''
    }
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onClose={handleDialogClose}
    >
      {project && (
        <>
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface-elevated)] px-6 py-4">
            <div className="flex items-center gap-2.5 text-xs">
              <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono font-medium text-[var(--text)]">
                {project.category}
              </span>
              <span className="font-mono text-[var(--text-muted)]">{project.year}</span>
            </div>

            <form method="dialog">
              <button
                type="submit"
                value="close"
                autoFocus
                aria-label="Close case study"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain p-6">
            <h2
              id={titleId}
              className="text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl"
            >
              {project.title}
            </h2>

            <div className="mt-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]">
              <img
                src={project.image}
                alt={project.imageAlt || `${project.title} preview`}
                width="800"
                height="450"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {project.description || project.summary}
            </p>

            {(project.problem || project.solution) && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.problem && (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Problem
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
                      {project.problem}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Approach
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {project.highlights?.length > 0 && (
              <div className="mt-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Key Highlights
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.tags?.length > 0 && (
              <div className="mt-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Tech Stack
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-strong)]"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View Source on GitHub
                </a>
              ) : project.isPrivateRepo ? (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-muted)]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  Private Repository
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-muted)]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  Collaborative Project
                </span>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
