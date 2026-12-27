# YMA Portfolio

Personal developer portfolio for **Ye Man Aung (YMA)** built with **React**, **JavaScript**, **Vite**, and **Tailwind CSS v4**.

## Features

- Responsive mobile-first layout (Hero, Selected Projects, Skills & Tools, Experience Timeline, Contact)
- Structured JSON data files in `src/data/` for easy updates without touching components
- Category project filtering with URL query sync (`?filter=...`)
- Accessible in-page **Case Study Modal** built on the native `<dialog>` element (`closedby="any"` + fallback)
- Two-state **Light / Dark theme toggle** powered by `<meta name="color-scheme">` and CSS `light-dark()` with FOUC prevention
- Accessible contact form using `:user-invalid` validation, dynamic `aria-invalid`/`aria-describedby`, honeypot spam protection, and Web3Forms integration (with `mailto:` fallback)

## Local Development

On Windows PowerShell where `npm.ps1` may be restricted, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

### Scripts

| Command | Purpose |
| :--- | :--- |
| `npm.cmd run dev` | Start Vite dev server |
| `npm.cmd run lint` | Run ESLint |
| `npm.cmd run build` | Build production static files into `dist/` |
| `npm.cmd run preview` | Preview the production build locally |

## How to Add a New Project

1. Add a preview image (WebP/PNG/SVG, ideally `800×450` / `16:9`) inside `public/images/projects/`.
2. Open `src/data/projects.json` and add a new object to the array:

```json
{
  "id": "my-new-project",
  "title": "My New Project",
  "summary": "Short one-line description shown on the project card.",
  "description": "Longer overview shown inside the Case Study modal.",
  "problem": "What problem did this project solve?",
  "solution": "How did you build the solution?",
  "category": "Full-Stack",
  "featured": true,
  "year": "2026",
  "tags": ["React", "JavaScript", "Tailwind CSS"],
  "image": "/images/projects/my-new-project.webp",
  "imageAlt": "Preview screenshot of My New Project.",
  "liveUrl": "https://example.com",
  "repoUrl": "https://github.com/YeManAung2005/my-new-project",
  "isPrivateRepo": false,
  "highlights": [
    "Key feature or technical win #1",
    "Key feature or technical win #2"
  ]
}
```

3. Filter pills update automatically from any new `category` value you add. Commit and push — Vercel rebuilds automatically.

Other editable content lives in:
- `src/data/profile.json` — name, bio, email, GitHub/LinkedIn links, availability badge
- `src/data/skills.json` — categorized skill lists
- `src/data/experience.json` — timeline entries

## Contact Form Setup (Web3Forms)

1. Create a free access key at [web3forms.com](https://web3forms.com/).
2. Copy `.env.example` to `.env.local` and set:
   ```env
   VITE_WEB3FORMS_KEY=your_access_key_here
   ```
3. Add the same variable in your Vercel project under **Settings → Environment Variables**.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repo in [Vercel](https://vercel.com/).
3. Vercel auto-detects **Vite** (`npm run build` → `dist/`). Add `VITE_WEB3FORMS_KEY` and deploy.
