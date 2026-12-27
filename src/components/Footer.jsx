import { ArrowUp } from 'lucide-react'

export function Footer({ profile }) {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
        <p className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-white">
            <img
              src={profile.logo || '/images/notion-face.png'}
              alt=""
              width="24"
              height="24"
              className="h-full w-full object-cover"
            />
          </span>
          <span>
            © {year} {profile.name}. Built with React, Vite &amp; Tailwind CSS.
          </span>
        </p>

        <div className="flex items-center gap-5">
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text)]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
