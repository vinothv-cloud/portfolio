# Vinoth Venkatesan — Portfolio

A modern personal portfolio site for a Data Engineer, inspired by the layout and
interactions of [brittanychiang.com](https://brittanychiang.com).

## Tech stack

- **Next.js** (App Router)
- **Tailwind CSS**
- **Framer Motion**
- **TypeScript**

## Features

- Two-column layout: sticky left panel + scrollable right content (desktop)
- Active nav link highlighting on scroll (IntersectionObserver)
- Card-lift hover effects and animated nav indicators
- Dark navy theme with teal accent (`#0a192f` / `#64ffda`)
- Fully responsive — collapses to a single column with sticky section headers on mobile
- Sections: About, Education, Certifications & Licenses, Awards, Experience
- "View Full Resume" button linking to `/resume.pdf`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx        # Root layout, fonts, metadata
  page.tsx          # Page composition + active-section state
  globals.css       # Theme + scrollbar styles
components/
  LeftPanel.tsx     # Name, title, nav, resume button, socials
  Section.tsx       # Shared section wrapper (heading + scroll animation)
  Icons.tsx         # GitHub / LinkedIn SVG icons
  sections/
    About.tsx
    Education.tsx
    Certifications.tsx
    Awards.tsx
    Experience.tsx
lib/
  data.ts           # All personal content
  useActiveSection.ts
public/
  resume.pdf        # Full resume
```

## Customizing content

All personal content lives in [`lib/data.ts`](lib/data.ts). Update the resume by
replacing [`public/resume.pdf`](public/resume.pdf).
