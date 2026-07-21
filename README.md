# Jahnavi Gundakaram — Portfolio Website

A developer-terminal-themed portfolio built with **Next.js 14**, **Tailwind CSS**, **GSAP**, and **next-themes**. Flat blue/green palette (no gradients), full dark and light mode, **Poppins** for headings/body and **JetBrains Mono** for code-style accents.

Design highlights:

- **Vertical sidebar navigation** (left edge, expands on hover) with numbered `./section` links and active-section highlighting; collapses to a top bar + overlay menu on mobile
- **Animated terminal hero** — commands type out via GSAP TextPlugin
- **Experience as employer tabs** — a vertical company rail with a GSAP-animated detail panel
- **Community & achievements as 3D flip cards** — click a card to flip it over and reveal its certificate with an "open certificate" link
- **Publications as a Jupyter notebook** — each paper is an `In [n]:` code cell whose `Out[n]:` is the paper itself, with kernel status bar
- **Starfield background** — a subtle twinkling canvas starfield behind every section after the hero (respects `prefers-reduced-motion`)
- **Skills as a code editor** — a VS Code-style file tree (`web/frontend.tsx`, `ai/genai.py`, …) with an animated editor pane and status bar
- **GSAP ScrollTrigger animations** — section reveals, staggered card grids, and count-up stats, with `prefers-reduced-motion` respected
- Blueprint-grid backdrop, offset photo frame, and code-comment section headings

## Sections

- **About** — introduction, photo, and education
- **Experience** — professional roles rendered as a timeline
- **Leadership & Extra-Curriculars** — community and volunteer roles
- **Publications** — research papers with venue badges and links, styled as notebook cells
- **Skills** — categorized tech stack rendered as an interactive file explorer
- **Achievements & Awards** — hackathon and competition results
- **Contact** — email and social links

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How to Update Content

All site content lives in a single file: **`data/content.ts`**. Edit the exported objects to replace the placeholder text:

| Export            | Controls                                      |
| ----------------- | --------------------------------------------- |
| `personal`        | Name, role, bio, email, photo, social links   |
| `education`       | Degrees shown in the About section            |
| `experience`      | Timeline entries (title, company, highlights) |
| `extracurricular` | Leadership / volunteering cards               |
| `publications`    | Papers (title, venue, year, link)             |
| `skillGroups`     | Skills file tree (dirs, files, skill lists)   |
| `achievements`    | Awards cards (title, result, organizer)       |

### Replacing the photo

Put your photo in `public/` (e.g. `public/profile.jpg`) and update `personal.photo` in `data/content.ts`.

### Adding certificates

Drop certificate files into `public/certificates/` (e.g. `public/certificates/mlsa.pdf`) and set the `certificate` field on the matching entry in `extracurricular` or `achievements` to `"/certificates/mlsa.pdf"` (external URLs also work). The card's back face links to it.

### Theme

- Dark/light toggle lives at the bottom of the sidebar (top bar on mobile); defaults to dark and respects system preference.
- Colors are defined as CSS variables in `app/globals.css` (`:root` for light, `.dark` for dark).

### Animations

- Scroll reveals are driven by data attributes handled in `components/gsap-animations.tsx`: `data-animate="fade-up|fade-left|fade-right|fade"`, `data-stagger` (staggers direct children), and `data-counter="N"` (count-up numbers).
- The typed terminal lines live in `components/terminal-hero.tsx` — edit the `lines` array to change the commands.

## Build for Production

```bash
npm run build
npm run start
```
