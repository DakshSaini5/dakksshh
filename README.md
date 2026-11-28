# Daksh Saini — Developer Portfolio

A premium full-stack developer portfolio built with the Next.js App Router, TypeScript,
Tailwind CSS v4, Motion and Lucide. Dark hero and closing sections, light content
sections, Geist typography and a shared case-study template for four projects.

## Stack

- Next.js 16 (App Router, static generation, Metadata API, `next/og`)
- React 19 + TypeScript
- Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`)
- Motion (`motion/react`) with `prefers-reduced-motion` support
- Lucide React icons
- Geist Sans / Geist Mono via the `geist` package (self-hosted during build)
- `pdf-lib` (dev only) to generate `public/resume.pdf`

## Run locally

```sh
npm install
npm run dev        # http://127.0.0.1:3000
```

Other scripts:

```sh
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm run resume     # regenerate public/resume.pdf from scripts/make-resume.mjs
```

## Structure

```
src/
├── app/
│   ├── layout.tsx              # fonts, metadata, nav/footer, JSON-LD
│   ├── page.tsx                # homepage composition
│   ├── globals.css             # colour tokens, typography, button/tag utilities
│   ├── not-found.tsx           # 404
│   ├── opengraph-image.tsx     # generated 1200×630 social image
│   ├── sitemap.ts / robots.ts
│   └── projects/[slug]/page.tsx  # reusable case-study template
├── components/
│   ├── layout/                 # Nav, Footer, BackToTop
│   ├── sections/               # Hero, Projects, Experience, Skills, Achievements, About, Contact
│   ├── projects/               # ProjectCard, ProjectCover, CaseGallery, ArchitectureDiagram
│   └── ui/                     # SectionHeading, Reveal
├── config/site.ts              # name, email, social URLs, resume path, nav
├── data/                       # projects, experience, skills, achievements
└── lib/utils.ts
public/
├── resume.pdf                  # generated, real file
└── favicon.svg
```

All content lives in `src/data/*` and `src/config/site.ts`; sections read from those
files, so nothing needs to be edited inside markup for a routine content change.

## What to update

1. **Deployment URL** — set `NEXT_PUBLIC_SITE_URL` (for example `https://dakshsaini.com`)
   in the hosting environment. It is used for canonical URLs, Open Graph tags, the
   sitemap and robots. Without it the site falls back to `http://localhost:3000`.
2. **Project screenshots** — the four projects currently render a clearly labelled
   abstract cover marked *"Screenshot placeholder"*, and each case study states that no
   screenshots were supplied. To add real screenshots:
   - put images in `public/images/projects/<slug>/`
   - set `cover: "/images/projects/<slug>/cover.png"` and `coverAlt` in
     `src/data/projects.ts`
   - add entries to that project's `screenshots` array (`src`, `alt`, `caption`).
     The gallery switches from the empty state to an image grid automatically.
3. **Project links** — set `links.live` and/or `links.github` in `src/data/projects.ts`.
   Buttons only render when a URL exists; unset links show an honest "not publicly
   linked" note instead of a dead button. Currently linked:
   - Pulse Healthcare → `https://pulsehealthcare.in` (public GitHub repo intentionally
     not linked until the client confirms it can be shared)
   - KhetSudhaar → live PWA + `https://github.com/DakshSaini5/Khetsudhaar`
   - Genius School Management → no public link (client/team work)
   - LangChang → no link yet: two public repositories exist (`ChangLang` and
     `LangChain`) and the deployment depends on a local translation service, so the
     canonical repo and public-demo status need confirmation before linking.
4. **Profile photo** — optional. Set `photo` in `src/config/site.ts` and add an image
   under `public/images/profile/`. The About card shows a monogram until then.
5. **Resume** — `public/resume.pdf` is generated from the content in
   `scripts/make-resume.mjs`. Edit that file and run `npm run resume`, or replace the
   PDF with your own export.
6. **Content accuracy** — dates, roles, tech stacks and achievements come from the
   supplied resume, the supplied brief and the projects' own public repositories.
   LangChang was corrected to its actual stack (React/Vite + Express, TypeScript,
   mammoth/pdfjs-dist) and scaffold status; it is not a Next.js app and has no
   authentication, durable storage or production deployment configured.

## Deployment

### Vercel

Push the repository, import it in Vercel, add `NEXT_PUBLIC_SITE_URL`, and deploy. No
environment variables, database or backend are required.

### Freebuff Sites (Cloudflare Workers)

The project is a Next.js App Router app, so it needs the OpenNext adapter that Sites
provides:

1. Run `sites_prepare_next` (it installs the supported OpenNext/Wrangler versions,
   keeps user configs, builds and packages the Worker).
2. Deploy the returned `manifestPath` with `sites_deploy` to the preview environment.
3. Add `NEXT_PUBLIC_SITE_URL` as a project variable once the preview URL is known.

No D1, R2 or auth bindings are used — the contact section links to email rather than
posting to a form, so there is no fake submission path.

## Notes

- Animations are skipped or reduced when `prefers-reduced-motion: reduce` is set.
- No contact form is implemented; every CTA is a real `mailto:`, profile link, project
  route or file download.
- The Contact/Projects/About copy avoids invented metrics, client names, testimonials
  and user counts.
