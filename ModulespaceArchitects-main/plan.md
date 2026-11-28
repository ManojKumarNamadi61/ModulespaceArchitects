# Quiet Grid — Implementation & Design Plan

## Product scope

Build a fully responsive React + Vite + TypeScript website for Module Space Architects, a Hyderabad-based architecture, interior design and construction consultancy founded in 2004. The app will use HashRouter routes for Home, My Works, Project Detail, About, Contact and a 404 fallback. This is a front-end-only experience: the enquiry form validates client-side and ends in a success state.

## Implementation approach

- **App shell:** React entrypoint, global CSS token layer, HashRouter route tree, scroll restoration, and a shared page transition wrapper.
- **Data:** `src/data/projects.ts` is the single source of truth for eight sample projects. Project detail pages derive their content and next/previous navigation from the same collection.
- **Shared UI:** Header with scroll-aware contrast, full-screen MenuOverlay, Footer, Button, SectionLabel, StatCard, ProjectCard, Accordion, Lightbox and EnquiryForm.
- **Motion:** Framer Motion for page wipes, section reveals, image transitions, hover states, counter/progress motion and menu presence. CSS media query disables non-essential transforms under `prefers-reduced-motion`.
- **Images:** Curated Unsplash architecture/interior photography, with descriptive alt text and a `TODO: replace with real project photo` comment in the data file.
- **Responsive layout:** A 12-column grid with shared 30px desktop / 16px mobile side padding, 30px desktop gutters, 96px section spacing on desktop and 64px on mobile. The selected-works preview becomes stacked cards on mobile.
- **Accessibility:** Semantic landmarks, visible focus rings, keyboard-friendly buttons and dialogs, lazy-loaded non-hero images, reduced motion, clear labels and adequate ink/moss contrast.
- **Static hosting:** Vite build outputs `dist`; `public/manus-routes.json` declares `/`, `/works`, `/works/:slug`, `/about` and `/contact`.

## Design direction

### Style options considered

1. **Quiet Grid / Swiss architectural editorial** — 0.06 probability; chosen.
2. **Soft Brutalist Archive** — 0.05 probability; heavier blocks and stronger contrast.
3. **Warm Materialist Journal** — 0.04 probability; more tactile and image-led.

### Design Movement

Quiet Swiss editorialism translated into an Indian architecture studio context: rigorous alignments, generous negative space, warm paper, and small precise metadata surrounding confident photography.

### Core Principles

1. **Image-led, never image-noisy:** one strong image establishes each section and text stays concise.
2. **Precision through alignment:** every visual element shares the same 12-column rhythm, rules and edges.
3. **Soft tactility:** paper, concrete lines and restrained glass surfaces create depth without decoration.
4. **Motion as orientation:** transitions reveal hierarchy and continuity; they never compete with the work.

### Color Philosophy

Paper and warm white keep the canvas architectural and calm. Ink anchors important moments and makes the work feel editorial. Moss is the ownable signature accent: grounded, botanical and specific to a practice that works with context. Concrete and stone carry supporting information; sand appears sparingly as a soft atmospheric note.

Tokens: `#F4F3EF` paper, `#FFFFFF` white, `#111111` ink, `#D9D7D0` concrete, `#7C7A74` stone, `#2F4A3C` moss, `#C9B79C` sand.

### Layout Paradigm

A full-bleed editorial frame with internal column logic rather than a narrow centred wrapper. Hero and footer show a faint 12-column hairline scaffold; all other sections use the same shared edges and one-pixel dividers.

### Signature Elements

- 12-column ghost grid visible only in the hero and footer.
- Numbered mono section labels `(01)`, `(02)` and project metadata that behave like an archive index.
- Glass information cards that float over imagery, always with a practical purpose.

### Interaction Philosophy

Interactions should feel like turning a heavy paper page: hover states are short, tactile and legible; image previews crossfade instead of jumping; focus states are always visible. Menu and lightbox are calm overlays with clear escape paths.

### Animation

Use 500ms ease-out vertical page wipes, 500ms fade-up section reveals with a 20px offset, soft image clip-path reveals, 250ms card lift/zoom, and 6-second hero crossfades. Hairlines can draw from 0 to 100% as they enter view. Never use heavy parallax or looping marquees. Under reduced motion, keep only opacity changes and instant state changes.

### Typography System

Use Inter Tight for all body and heading copy with weight 500 and tight tracking; use IBM Plex Mono for labels, indexes, dates, stats and metadata. Hero display is 36–56px, section heads 24–34px, cards 18–22px, body 15px, labels 11px uppercase with 0.08em tracking.

### Brand Essence

**A considered studio for architecture, interiors and the work of making a building real.** Personality: precise, grounded, quietly ambitious.

### Brand Voice

Headlines are direct and observant, never salesy. CTAs invite a next step without pressure. Example lines: “Architecture, interiors and construction, designed as one.” and “Let’s make the first decision together.”

### Wordmark & Logo

A compact `M` mark made from two offset architectural strokes sits beside the wordmark. The mark is rendered as an outlined square/negative-space gesture rather than a default letterform.

### Signature Brand Color

Moss `#2F4A3C`, used for active links, hover borders, key arrows, focus accents and occasional fills. It should feel like the brand’s quiet signature rather than a general theme color.

## Project structure

```
quietgrid/
  public/manus-routes.json
  src/
    components/        # Shared shell and reusable content primitives
    data/projects.ts   # Eight project records and gallery data
    pages/              # Route-level page components
    App.tsx             # Router and global app composition
    main.tsx            # React entrypoint
    styles.css          # Tokens, base styles, responsive layout and motion
  app.config.ts        # Project metadata including logo URL
  package.json         # Vite/TypeScript scripts and runtime dependencies
  tsconfig.json
  vite.config.ts
  plan.md
  TODO.md
```

## Build workflow

1. Create the Vite/TypeScript source, token layer, route manifest and project data.
2. Implement the shared shell and Home page first so the key visual language is visible.
3. Add Works, detail, About, Contact and 404 routes using the same primitives.
4. Run TypeScript diagnostics and a production build; fix actionable errors.
5. Start the Vite preview on the configured port, verify route manifest and inspect desktop/mobile screenshots.
6. Commit and push the finished website to the canonical project remote so the platform records a checkpoint.

## Known content still needed from the studio

The site will intentionally surface only tasteful, clearly editorial placeholders in source/data notes, not on-page demo badges. Before launch, replace the sample project photos, testimonial quotes, team portraits/details, phone number, email address and official CoA registration number with approved studio information.
