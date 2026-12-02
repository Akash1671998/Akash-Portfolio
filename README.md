# Akash Vishwakarma — Portfolio

A static, single-page developer portfolio built with **React 19 + Vite + Material UI v9 + Framer Motion**.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve the production build locally
```

## Where to edit things

| What | File |
| --- | --- |
| **All text content** — name, contact, summary, skills, experience, projects, education | `src/data/portfolio.js` |
| Colours, fonts, component defaults (light + dark) | `src/theme.js` |
| Page order / layout shell | `src/App.jsx` |
| Individual sections | `src/sections/*.jsx` |
| Reusable animation + layout helpers | `src/components/common/*.jsx` |
| Resume PDF served by the Download buttons | `public/Akash_Vishwakarma_Full_Stack_Developer.pdf` |
| Page title, meta description, fonts | `index.html` |

**You almost never need to touch a component.** Adding a project = adding one object to the
`projects` array in `src/data/portfolio.js`. The filter chips, the cards and the detail dialog all
derive from that data.

## Structure

```
src/
├── data/portfolio.js        # single source of truth for content
├── theme.js                 # MUI light/dark design tokens
├── App.jsx                  # providers, preloader, section order
├── hooks/
│   └── useActiveSection.js  # IntersectionObserver-based nav highlighting
├── context/
│   └── ColorModeContext.js  # dark/light toggle, persisted to localStorage
├── components/
│   ├── Navbar.jsx           # glass app bar, animated active pill, mobile drawer
│   ├── ProjectDialog.jsx    # full case-study modal
│   ├── ProjectIcon.jsx      # icon name -> MUI icon
│   └── common/
│       ├── Reveal.jsx           # scroll-reveal + staggered groups
│       ├── Section.jsx          # consistent section spacing + anchor
│       ├── SectionHeading.jsx   # eyebrow / gradient title / subtitle
│       ├── AuroraBackground.jsx # drifting gradient blobs + grid
│       ├── ScrollProgress.jsx   # top progress bar
│       ├── BackToTop.jsx        # floating action button
│       ├── CountUp.jsx          # stat counters
│       └── Typewriter.jsx       # rotating role text
└── sections/
    ├── Hero.jsx  About.jsx  Skills.jsx  Experience.jsx
    ├── Projects.jsx  Education.jsx  Contact.jsx  Footer.jsx
```

## Features

- Dark / light theme toggle, remembered across visits
- Scroll progress bar, animated aurora background, soft reveal-on-scroll everywhere
- Sticky glass navbar with an animated active-section pill, plus a mobile drawer
- Typewriter role rotation and count-up statistics in the hero
- Tabbed skills panel with animated proficiency bars
- Expandable experience timeline
- Filterable project grid; each card opens a full case-study **Dialog** with feature groups and impact
- Contact form with client-side validation, `mailto:` handoff and snackbar feedback
- Copy-to-clipboard for email and phone
- Resume download from the navbar, hero, mobile drawer and contact card
- Responsive from 320px up; respects `prefers-reduced-motion` (all animation switches off)

## Deploy

The build output is fully static, so any host works.

**Vercel / Netlify** — connect the repo, build command `npm run build`, output directory `dist`.

**GitHub Pages** — set `base` in `vite.config.js` to `'/<repo-name>/'`, then publish `dist`.
