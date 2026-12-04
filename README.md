# Arya Krisna Putra Portfolio

Personal portfolio website for Arya Krisna Putra, built with Astro and TypeScript. The site presents profile information, selected projects, blog and research notes, contact links, and a full project listing.

## Tech Stack

- Astro for static site generation
- TypeScript for client-side behavior and typed data models
- Plain CSS for styling
- Typed project data and Markdown blog posts
- Images optimized at build time (WebP, responsive sizes) with `astro:assets`

## Project Structure

```text
.
├── public/
│   └── assets/          # Files served as-is (favicon)
├── src/
│   ├── assets/images/   # Images optimized by Astro at build time
│   ├── components/      # Reusable Astro UI components
│   ├── content/blog/    # Blog posts (Markdown)
│   ├── data/            # Typed project data
│   ├── layouts/         # Shared page layout
│   ├── pages/           # Astro routes
│   ├── scripts/         # Browser-side TypeScript
│   ├── styles/          # Global and page styles
│   ├── types.ts         # Shared TypeScript interfaces
│   └── utils/           # Shared utility functions
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Pages

- `/` - Home page with hero, about, skills, selected projects, blog preview, and contact section
- `/projects/` - Full project list with category filtering
- `/blogs/` - Blog list with category filtering
- `/blogs/?post=<slug>` - Blog detail view for posts with local content

## Development

Use Node.js 24.

```bash
nvm use 24
npm install
npm run dev
```

## Verification

Run the Astro and TypeScript checks, then build the static site:

```bash
npm run build
```

The production build is generated in `dist/`.

## Content Updates

- Add or edit projects in `src/data/projects.ts` (statuses live in `PROJECT_STATUS` at the top; `image` is a file name inside `src/assets/images/`).
- Add or edit blog posts as Markdown files in `src/content/blog/` (frontmatter schema in `src/content/config.ts`).
- Put images in `src/assets/images/` and render them with `<Image>` from `astro:assets` so they get optimized. Use `public/assets/` only for files that must keep a fixed URL (such as the favicon).
- Keep reusable UI in `src/components/` and browser-only behavior in `src/scripts/`.
