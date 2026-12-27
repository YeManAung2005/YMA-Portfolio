import profile from './data/profile.json'
import projects from './data/projects.json'
import skills from './data/skills.json'
import experience from './data/experience.json'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Notion-inspired dot-grid + OnePlus-inspired precision ambient sheen */}
      <div className="page-backdrop" aria-hidden="true" />
      <div className="page-sheen" aria-hidden="true" />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="relative z-10">
        <Header profile={profile} />

        <main id="main-content">
          <Hero profile={profile} />
          <Projects projects={projects} />
          <Skills groups={skills} />
          <Experience items={experience} />
          <Contact profile={profile} />
        </main>

        <Footer profile={profile} />
      </div>
    </div>
  )
}
