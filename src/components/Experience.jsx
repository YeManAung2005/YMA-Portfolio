import { useReveal } from '../hooks/useReveal'

export function Experience({ items }) {
  const { ref: sectionRef, isVisible } = useReveal()

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className={`reveal mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mb-10">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
          03 / Experience
        </p>
        <h2
          id="experience-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl"
        >
          Timeline
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
          Selected milestones and hands-on engineering work across frontend and full-stack projects.
        </p>
      </div>

      <ol className="relative space-y-8">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <li key={item.id} className="relative pl-8 sm:pl-10">
              {/* Connector stops cleanly at the final dot */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-[-2rem] left-[5px] top-8 w-px bg-[var(--border-strong)]"
                />
              )}
              <span
                aria-hidden="true"
                className="absolute left-0 top-[1.875rem] h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-[var(--accent)]"
              />

              <div className="card-lift rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-card)] hover:border-[var(--border-strong)]">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--text)]">
                    {item.role}
                  </h3>
                  <span className="font-mono text-xs font-medium text-[var(--text-muted)]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-1 text-sm font-medium text-[var(--text)]">
                  {item.organization}
                  {item.location ? (
                    <span className="font-normal text-[var(--text-muted)]"> · {item.location}</span>
                  ) : null}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.highlights.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {item.tech?.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--text)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
