---
name: tonytubo-creative-ui
description: Design and implement the TonyTubo.it Italian bookmaker-comparison experience. Use for its visual identity, bookmaker cards, category storytelling, motion, responsive UI, accessibility and comparator catalogue.
---

# TonyTubo Creative UI

## Project boundary
- This skill applies only to `tonytubo-comparator/`, the TonyTubo.it comparator.
- Never edit `site/` (TonyTubo.tv), `tonytubo-audit/`, or Pair Bet for a TonyTubo.it task.
- Keep the comparator as a self-contained static app unless the user explicitly requests a different architecture.

## Art direction
- Futuristic editorial interface: dark ink/navy foundation, electric lime accents, violet atmospheric lighting, precise mono labels and oversized Space Grotesk typography.
- The bookmaker directory is a visual warehouse / collection: each operator is a distinct shelf object, not a repeated generic tile.
- Every bookmaker card must have its own brand palette, silhouette, typographic treatment and category-specific motion language.
- Use bookmaker marks as large translucent background watermarks. Keep foreground copy readable with deliberate contrast and local dark/light treatments.
- Cards should feel tactile: logo/identity lands into place, then the category motifs emerge from the card and travel outward as it enters the viewport.
- Avoid 3D scenes and heavy WebGL. Use CSS transforms, layered gradients, SVG/CSS motifs and scroll-triggered animation.

## Motion system
- Use IntersectionObserver for scroll entry; unobserve after reveal.
- Build a short impact/bounce reveal, then release category-specific objects from the card.
- Sports: football, basketball, pitch/scoreboard geometry, pennants.
- Casino: 7s, chips, coins, stars, light bursts.
- Poker: suits, cards, chips and table geometry.
- Do not use the same decorative animation on every brand. Motifs must emerge from the card, not float randomly across the whole page.
- Respect `prefers-reduced-motion`; never make essential information depend on animation.

## Components and content
- Keep the catalogue data-driven. Search, filters and sorting must work together.
- Do not fabricate bonuses, odds, cash amounts, deadlines, wagering requirements, licences or operator availability.
- Mark mock content as demonstrative. Real offers need a source, verification date, terms, expiry and official destination URL.
- Use semantic HTML, keyboard-operable controls, visible focus states, useful alt text and responsive layouts.
- Keep the 18+ and responsible-gambling messaging visible and factual.

## Quality gate
Before finishing:
1. Check desktop, tablet and narrow mobile layouts.
2. Check search, category filters and sorting in combination.
3. Check reduced-motion mode and keyboard access.
4. Verify all paths stay within `tonytubo-comparator/` unless updating this skill or root project documentation.
5. Never claim a browser test or screenshot check was performed unless it actually was.
