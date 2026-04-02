# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (Vite HMR)
npm run build     # Production build to dist/
npm run preview   # Preview production build
npm run lint      # ESLint check
```

No test suite is configured.


## Architecture

React 19 SPA built with Vite. Client-side routing only — no server-side code.

### Routing

Defined in `src/App.jsx` using React Router DOM:

| Path | Component |
|------|-----------|
| `/` | `Home.jsx` |
| `/projects` | `Projects.jsx` |
| `/projects/:slug` | `ProjectDetail.jsx` |
| `/blog` | `Blog.jsx` |
| `/blog/:slug` | `BlogPost.jsx` |
| `/timeline` | `Timeline.jsx` |
| `/gallery` | `Gallery.jsx` |

### Content System

Blog posts live in `src/content/blog/*.md` with YAML frontmatter (`title`, `summary`, `category`, `image`, `date`). Slugs are derived from filenames.

- **Blog listing** (`Blog.jsx`): Loads all markdown files eagerly via `import.meta.glob('.../*.md', { as: 'raw' })`, parses frontmatter with the `front-matter` library.
- **Blog post** (`BlogPost.jsx`): Fetches the `.md` file at runtime and renders with `react-markdown`.
- **Project detail** (`ProjectDetail.jsx`): Fetches from `src/content/Projects/*.md` at runtime, parses with `gray-matter`.

Projects listed on `/projects` are **hardcoded** in `Projects.jsx` (not loaded from markdown), so adding a project requires editing that array manually.

Timeline events and gallery images are also hardcoded in their respective page components.

### Theme (Dark Mode)

Dark mode is managed in `Navbar.jsx`: it toggles the `dark` class on `document.documentElement` and persists the preference to `localStorage`. Tailwind's `darkMode: "class"` strategy reads this.

### Styling

Tailwind CSS with the `@tailwindcss/typography` plugin. Markdown content uses `prose` / `prose-lg` classes. Animations use Framer Motion (Hero, Timeline sections) and React Type Animation (Hero text cycling).

### Contact Form

EmailJS credentials are hardcoded in `src/components/Contact.jsx`. If moving to environment variables, use `import.meta.env.VITE_*` prefix (Vite convention).

### Static Assets

Served from `public/`:
- `/Akash_Resume.pdf` — downloadable resume
- `/images/` — blog post images and gallery photos
- `/bg.jpg` — Hero background
