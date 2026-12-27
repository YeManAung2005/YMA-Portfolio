import { useReveal } from '../hooks/useReveal'

export function Skills({ groups }) {
  const { ref: sectionRef, isVisible } = useReveal()

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className={`reveal mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mb-10">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
          02 / Tech Stack
        </p>
        <h2
          id="skills-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl"
        >
          Skills &amp; Tools
        </h2>
        <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
          Technologies I use regularly to design, build, and verify reliable web applications.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.category}
            className="card-lift rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-card)] hover:border-[var(--border-strong)]"
          >
            <h3 className="text-sm font-semibold tracking-tight text-[var(--text)]">
              {group.category}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
