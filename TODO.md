# Quiet Grid — Outcome Checklist

## 1. Shared visual system and app shell

- [ ] The app uses React + Vite + TypeScript, HashRouter, Framer Motion and lucide-react, with design tokens defined once as CSS variables/Tailwind theme equivalents.
- [ ] Every section uses 30px left/right padding on desktop and 16px on mobile, follows the same 12-column rhythm and 1px section dividers, with 96px desktop / 64px mobile section spacing.
- [ ] The palette is paper `#F4F3EF`, white `#FFFFFF`, ink `#111111`, concrete `#D9D7D0`, stone `#7C7A74`, moss `#2F4A3C` and sand `#C9B79C`; there are no orange accents.
- [ ] Typography uses Inter Tight for headings/body and IBM Plex Mono for labels, numbers, indexes and meta text; buttons, cards, glass surfaces and borders share the requested sizes/radii/hover behavior.
- [ ] Shared Header, MenuOverlay, Footer, PageTransition, ProjectCard, Button, SectionLabel, StatCard, Accordion, Lightbox and EnquiryForm components are implemented and reused.
- [ ] The fixed header sits 30px from desktop edges / 16px from the top, hides on scroll down and returns on scroll up, switches contrast over hero/paper, and provides desktop nav, Enquire and Menu controls; mobile shows logo plus Menu.
- [ ] The menu overlay is full-screen, keyboard-usable and closable with Esc, with numbered links, project preview, contact card, social links and Enquire CTA.
- [ ] Motion is restrained, uses a vertical ink page wipe, fade-up reveals, image clip-path reveals, hairline/counter motion and hover nudges, and respects `prefers-reduced-motion`.

## 2. Home page

- [ ] `/` begins with a full-viewport five-project crossfading hero slideshow that pauses on hover and includes the headline, supporting sentence, View projects CTA, current project glass card, counter, progress bars and faint grid overlay.
- [ ] The Intro section presents the studio statement and 3 bordered stat cards: 20+ Years, 120+ Projects and CoA Registered.
- [ ] Selected Works shows six numbered project rows with a changing sticky preview on desktop and stacked image cards on mobile; rows open project detail pages.
- [ ] Disciplines has four bordered cards: Architectural Design, Interior Architecture, Technical Engineering and 3D Visualization, with Moss hover fill and Learn more arrows.
- [ ] The full-bleed image band is darkened, approximately 70vh and contains a single statement plus a glass outlined Our approach button.
- [ ] Process displays Brief, Concept, Detail and Build on a horizontal line with short bordered cards.
- [ ] Client Stories displays three bordered quote cards with source names/projects and source TODO notes kept out of the visual UI.
- [ ] Start a Project has the requested split layout, phone/email, CTA, tall image and “Typical response within 24 hours” glass card.
- [ ] Footer follows the requested ink treatment, logo/description, Menu/Studio/Follow columns, large wordmark, copyright/CoA Reg./Back to top row.

## 3. Works and project detail

- [ ] `/works` begins with a 55vh image hero, Projects eyebrow, selected/recent work headline and one-sentence description.
- [ ] The Works page provides a sticky glass filter bar for All, Residential, Commercial, Interiors and Institutional, plus Grid/Index toggle and 08 projects count.
- [ ] Grid view follows the requested alternating 12-column editorial spans, bordered cards, image/caption/meta rows and animated filtering; Index view uses a hairline list with a hover image preview.
- [ ] A bordered Load more button is present.
- [ ] `/works/:slug` renders project hero, back link, sticky info card, Brief/Approach/Result narrative, gallery pattern, lightbox with arrows/counter/Esc, optional drawings row and previous/next cards.

## 4. About, Contact and 404

- [ ] `/about` includes hero, story columns, wide bordered image, pull quote block, milestone timeline, three approach cards, 3-column team grid, six compact disciplines and closing CTA/footer.
- [ ] `/contact` includes hero, studio/phone/email/hours cards, a bordered embedded Google Map card with Open in Google Maps action, and a validated enquiry form with all requested fields, consent, loading and success states.
- [ ] `/contact` has no pre-footer CTA band beyond the footer.
- [ ] The 404 route uses an image background, glass message card and Home/My Works buttons.

## 5. Quality and delivery

- [ ] `public/manus-routes.json` contains `/`, `/works`, `/works/:slug`, `/about` and `/contact` with valid titles; the app has no horizontal overflow at 1920, 1440, 1024, 768 and 390px.
- [ ] Pages start with image and text, all cards share border/radius, images have descriptive alt text and lazy loading where appropriate, focus states are visible and keyboard navigation works.
- [ ] The production build passes TypeScript and Vite checks; the Vite preview listens on the configured port.
- [ ] Before launch, replace sample project photos, real testimonials, team details/photos, phone, email and CoA registration number; the same approved contact details must be used everywhere.
