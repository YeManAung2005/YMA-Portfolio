import { ArrowDownRight, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react'

export function Hero({ profile }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="flex flex-col-reverse items-center gap-10 md:grid md:grid-cols-12 md:items-center md:gap-10 lg:gap-14">
        {/* Left: Copy, CTAs, and social links */}
        <div className="w-full text-center md:col-span-7 md:text-left">
          {profile.availability && (
            <p className="hero-enter mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-muted)] shadow-[var(--shadow-card)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              {profile.availability}
            </p>
          )}

          <p className="hero-enter hero-delay-1 text-sm font-medium text-[var(--text-muted)] sm:text-base">
            Hi, I&apos;m <span className="font-semibold text-[var(--text)]">{profile.name}</span>
            {profile.role ? <span> · {profile.role}</span> : null}
          </p>

          <h1
            id="hero-heading"
            className="hero-enter hero-delay-1 mt-3 text-3xl font-bold leading-[1.14] tracking-tight text-[var(--text)] sm:text-4xl lg:text-[3.1rem]"
          >
            {profile.headline}
          </h1>

          <p className="hero-enter hero-delay-2 mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] md:mx-0">
            {profile.bio}
          </p>

          <div className="hero-enter hero-delay-3 mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-all duration-200 hover:bg-[var(--accent-strong)] active:scale-[0.98]"
            >
              View Projects
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:bg-[var(--surface-muted)] active:scale-[0.98]"
            >
              Get in Touch
            </a>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:bg-[var(--surface-muted)] active:scale-[0.98]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            )}
          </div>

          <div className="hero-enter hero-delay-4 mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-t border-[var(--border)] pt-5 text-sm text-[var(--text-muted)] md:justify-start">
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            )}

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            )}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email
              </a>
            )}

            {profile.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {profile.location}
              </span>
            )}
          </div>
        </div>

        {/* Right: Balanced editorial portrait frame (top-centered on mobile) */}
        <div className="hero-enter hero-delay-2 flex w-full justify-center md:col-span-5 md:justify-end">
          <div className="w-48 sm:w-56 md:w-full md:max-w-[300px] lg:max-w-[330px]">
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-[var(--border-strong)] shadow-[var(--shadow-card-hover)]"
              style={{ background: 'var(--portrait-bg)' }}
            >
              <img
                src={profile.profileImage || profile.logo || '/images/notion-face.png'}
                alt={
                  profile.profileImage
                    ? `${profile.name} portrait`
                    : `${profile.name} illustrated Notion face avatar`
                }
                width="330"
                height="412"
                className={
                  profile.profileImage
                    ? 'h-full w-full object-cover object-[85%_bottom]'
                    : 'h-full w-full bg-white object-contain p-6'
                }
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/15 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
