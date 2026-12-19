# Portfolio design

This portfolio is for recruiters, lecturers and collaborators who want to see Alif’s work, check his experience and get in touch. The orbit scene introduces a real project visitors can operate. The remaining pages give the work and photographs room to speak.

## Direction

On a five-point scale, the design uses **Energy 3, Rhythm 2, Motion 3**.

- All pages share a black background with pale blue accents. The fixed sky continues behind the transparent hero, timeline and footer.
- Rhythm stays quiet. Home uses two dated lists. Projects leads with the résumé builder because it solves a task outside the portfolio and has both a demo and source. Gallery alternates photo widths to preserve different crops and keeps each caption with its image. Music uses compact rows with optional players.
- Earth rotates and the constellation lines brighten in sequence. Reduced motion keeps the sky still, starts Earth paused and switches cameras immediately. A responsive render remains when WebGL is unavailable.

## Type and interaction

Use local Inter for navigation, body copy, dates and controls. Set the name and headings in Times New Roman Italic with a serif fallback. Use sentence case for labels.

Use recognizable icons for social destinations, email, downloads and compact controls. Label icon-only actions for assistive technology. Keep standalone actions at least 44 by 44 CSS pixels and underline links inside prose. Preserve keyboard focus, menu dismissal with Escape and direct links to tracks even if Spotify cannot load.

## Content and assets

- Keep project demos, repositories and the inspiration credit together in `components/projects.data.ts`. Keep event captions and reporting in `components/gallery.data.ts`. Do not infer availability or years of experience from these records.
- Software lives at `/projects` and event photos at `/gallery`. The old `/writing` URL redirects to Projects. Previous links to the event page at `/projects` now lead to software.
- The footer credits Earth 8K by ADITYA 3D under CC BY 4.0. Run `node scripts/prepare-earth.mjs` to rebuild `public/models/earth.glb` from `public/models/earth_8k.glb`. The web model uses the original Earth, cloud and Moon geometry with 4K Earth textures, a blue ocean tint and a 1K lunar texture. The atmosphere is rendered in Three.js.
- Source and license records for `public/skies/*` and `public/models/orbit*.webp` are missing. Confirm their origin before claiming ownership or adding attribution. The orbit posters and scene artwork first appear in commit `1168583`.
- The resume page uses `public/resume/alif'sresume.pdf`. The distinct `cv.pdf` is unlinked. Confirm whether any external links depend on it before removal.

This file describes the current site. The black-hole, preloader and transition specifications in `.kiro/specs` describe earlier iterations.
