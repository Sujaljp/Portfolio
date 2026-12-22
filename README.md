# Sujal Patil — Portfolio

Personal portfolio website for **Sujal Patil**, Software Engineer (Full-Stack) based in Mumbai, India.

- **Live Site:** https://sujaljp.github.io/Portfolio/
- **Resume (PDF):** https://sujaljp.github.io/Portfolio/resume.pdf
- **LLM-Friendly Summary:** https://sujaljp.github.io/Portfolio/llms.txt

## Overview

A fast, static React single-page portfolio showcasing professional experience at Dark Horse Digital, education from VESIT, hackathon wins (Smart India Hackathon 2023 National Winner), open projects, enterprise architecture case studies, and contact channels — styled in a monochrome Poppins aesthetic with an interactive dark/light theme and an ambient animated starfield.

## Tech Stack

- **Core:** React 18, Vite 4
- **Styling:** Vanilla CSS (BEM naming, CSS custom properties, `color-scheme` + custom scrollbars)
- **Typography & Icons:** Poppins (Google Fonts), Unicons, Boxicons, custom inline SVG (`X` logo, waving hand)
- **Graphics / Motion:** HTML5 `<canvas>` (`requestAnimationFrame` starfield, drifting galaxies, subtle shooting stars with `prefers-reduced-motion` support)
- **Contact Form:** EmailJS (`@emailjs/browser`)
- **Quality & Deployment:** ESLint, GitHub Actions (`.github/workflows/deploy.yaml`), GitHub Pages (`gh-pages`, `base: "/Portfolio/"`)
- **SEO & AI Readability:** `public/llms.txt`, `public/robots.txt`, `public/sitemap.xml`, Open Graph / X Cards, `schema.org` `Person` JSON-LD, semantic `<noscript>` fallback

## Design Patterns Followed

- **Single Source of Truth (Data-Driven UI):** All copy, skills, experience, case studies, projects, education, links, and nav items live in `src/data/portfolioData.js`; components stay purely presentational.
- **Modular Component Architecture:** Each section lives in its own folder under `src/components/<section>/` with co-located JSX and scoped BEM CSS.
- **Design Token Theming:** Semantic CSS variables in `src/App.css` switch cleanly between dark (`[data-theme="dark"]`, default) and high-contrast light mode, persisted in `localStorage`.
- **Responsive Mobile-First Polish:** Top frosted navbar on desktop collapsing into a fixed bottom bar + slide-up drawer on mobile (`<= 768px`), fluid grids, and centered containers via padding instead of overriding auto margins.
- **Accessibility & Performance:** Optimized bundled images, `focus-visible` outlines, accessible form labels/status feedback, `IntersectionObserver` scroll-spy, and DPR-capped canvas animation.

## Version Log

| Version | Date | Commit(s) | How It Looked & What Changed |
| --- | --- | --- | --- |
| **v1.0 — Initial College Portfolio** | Jun – Sep 2023 | `edc6f33` → `0d78c9c` | Minimal **light-only monochrome** layout in Poppins with waving-hand hero, organic blob-animated portrait, `About`, `Skills` (Frontend/Backend), `Services` modals, `Qualification` timeline, `Testimonials` (commented out later), filterable 8-card college project grid, EmailJS contact form + WhatsApp, and simple bordered footer. Original `orangered` link hover on navbar. |
| **v2.0 — Content & Visual Revamp** | Dec 22, 2026 | `a955bd8` → `1c8a973` | Kept the original monochrome Poppins identity while modernizing depth and content: replaced college mini-projects and deprecated skills with Dark Horse Digital experience, **Engineering Case Studies** (*Proprietary*, *Problem*, *Architecture*, *Impact* badges), SIH 2023 Winner / Chainify / Bankwiz with real event & convocation photos, updated portrait & resume PDF, balanced 2×2 contact cards, restored `orangered` hover states, elevated card shadows, custom themed scrollbars, `Sujal.` logo mark, **dark mode default**, high-contrast light mode, and fixed deprecated deploy workflow actions. |
| **v2.1 — AI & SEO Readiness** | Dec 22, 2026 | `470af38` | Visually unchanged; added machine-readable layer for crawlers, link previews, and LLMs (`llms.txt`, `robots.txt`, `sitemap.xml`, Open Graph / X Cards with `og-image.jpg`, JSON-LD `Person` schema, and semantic `<noscript>` fallback). |
| **v2.2 — Living Space Background** | Dec 22, 2026 | `de60196` | Added a subtle full-viewport HTML5 `<canvas>` starfield behind the site featuring multi-depth twinkling stars, 4-point JWST-inspired highlight stars, 3 slowly rotating distant galaxies, occasional shooting stars, and frosted header/footer glass so the background flows seamlessly edge-to-edge. Theme-aware (faint dust/wisps in light mode). |
| **v2.3 — About Restored & Responsive Polish** | Dec 22, 2026 | `ee3da05` | Brought back a tighter, taller **About Me** section featuring the Mumbai seafront night portrait and 3 hover-interactive stat cards (`2+ Years`, `SIH 2023 National Winner`, `VESIT · 8.59 CGPA`). Fixed mobile (`320px`) drawer close button visibility, centered drawer links, eliminated horizontal overflow (`width: 100%` canvas + `overflow-x: hidden`), and fixed tablet (`794px`) section centering and heading clearance under the fixed navbar. |

## Local Development

```bash
npm install
npm run dev       # Start local dev server
npm run lint      # ESLint (zero warnings enforced)
npm run build     # Production build to dist/
npm run preview   # Preview dist/ under /Portfolio/
```

## Deployment

Pushing to `main` automatically builds and deploys `dist/` to GitHub Pages via `.github/workflows/deploy.yaml`. Manual deploy is also available with `npm run deploy`.
