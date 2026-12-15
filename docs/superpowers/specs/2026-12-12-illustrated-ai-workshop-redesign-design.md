# Illustrated AI Workshop Portfolio Redesign

## Intent

Redesign Sambid Pradhan's existing GenAI portfolio and blog as a personal editorial site with a playful workshop illustration. The site should feel authored and technically credible, not like a generic AI landing page. It must make the writing visible immediately while preserving the existing work history, quantified proof, routes, article content, resume, contact links, and theme controls.

## Goals

- Give the homepage a two-column hero with the requested copy, blog-first CTA hierarchy, visible work and resume actions, and a standalone workshop illustration.
- Move the three newest real posts directly below the hero using existing MDX metadata, dates, summaries, and calculated reading times.
- Follow writing with selected existing case studies and the current proof points, preserving every impact qualifier verbatim.
- Restyle `/blog` with the same editorial typography and reusable category illustration treatment.
- Keep article pages comfortable for long reading at roughly 70 characters per line with scrollable code and restrained decoration.
- Preserve `/`, `/about`, `/work`, `/blog`, all article routes and deep links, metadata, resume download, contact links, and theme controls.
- Support desktop and mobile layouts, visible keyboard focus, reduced motion, and no page-level horizontal overflow.

## Non-goals

- No deployment changes.
- No content rewrites, slug changes, metadata migrations, new CMS, or new backend.
- No replacement of Once UI, Next.js routing, MDX rendering, or existing theme persistence.
- No large component abstraction project beyond focused reusable presentation pieces needed by the redesign.

## Anti-goals

- No cream canvas, claymorphism, purple gradients, glass effects, soft floating blobs, or excessive rounded cards.
- No illustration that contains navigation or hero text. All copy and controls remain semantic HTML.
- No unsupported impact claims or shortened qualifiers.
- No mobile layout that hides actions, truncates article titles, or introduces horizontal page scrolling.

## Visual direction

The site uses a crisp editorial canvas rather than the previously proposed cream treatment.

### Light theme

- Canvas: `#FCFBF8`
- Raised surface: `#FFFFFF`
- Primary text: `#282032`
- Secondary text: `#675F70`
- Tangerine accent: `#FF6B35`
- Lilac accent: `#DCCBFF`
- Mint accent: `#BFE8D4`
- Border: `#E8E3EA`

### Dark theme

- Canvas: `#17131C`
- Raised surface: `#211A29`
- Primary text: `#F8F4FA`
- Secondary text: `#BEB3C6`
- Tangerine accent: `#FF8758`
- Lilac and mint are darkened or desaturated enough to preserve readable text contrast.

### Typography and surfaces

- Use Bricolage Grotesque as the expressive display family and the existing readable sans-serif body family.
- Use flat surfaces, thin plum-tinted borders, selective square-to-soft corners, and small offset shadows only where they clarify hierarchy.
- Character comes from typography, asymmetrical spacing, illustration, and category colors rather than gradients or decorative effects.
- Motion remains restrained, uses the existing transition hooks, and respects `prefers-reduced-motion`.

## Information architecture

### Global navigation

- Brand link reads `Sambid Pradhan` and returns home.
- Primary links are `Writing`, `Work`, and `About`; `Writing` links to `/blog`.
- Keep the existing accessible mobile menu, current-route treatment, and light/dark theme control.

### Homepage

1. Two-column hero.
   - Left: `Hey, I'm Sambid.`, `GenAI Architect`, and `I build AI systems and write about what it takes to make them work in production.`
   - Primary action: `Explore the blog` to `/blog`.
   - Secondary action: `View my work` to `/work`.
   - Resume download remains visible as a tertiary text action using the current resume URL.
   - Right: one standalone workshop illustration showing a friendly robot, coffee mug, laptop, and pinned sketch. The first implementation uses a generated temporary asset at `public/images/portfolio/ai-workshop-hero.png`.
2. Latest writing.
   - Three newest posts from `getPublicBlogPosts()`.
   - Actual title, summary, published date, and reading time.
   - Reusable category visuals use a small set of flat color treatments so posts without bespoke art still look intentional.
3. Selected work.
   - Reuse the first two existing `clientProjects` with their exact descriptions, roles, and impact qualifiers.
   - Link to `/work` for full detail.
4. Proof row.
   - Reuse `proofPoints` verbatim and keep `/about` as the deeper credibility path.
5. Existing contact invitation and footer remain functional, restyled to the new system.

### Blog index

- Keep existing MDX post discovery and sorting.
- Use an editorial header with a short descriptive introduction.
- Cards use real image assets when present and reusable category treatments as the fallback.
- Titles wrap naturally without clamping. Summaries, dates, and reading times remain visible.
- Avoid a grid of identical white rounded rectangles; use border rhythm, category color, and varied thumbnail compositions within one consistent card structure.

### Article pages

- Preserve metadata generation, schema, table of contents, sharing, recent posts, MDX features, anchors, and routes.
- Main prose measure targets approximately `70ch`.
- Diagrams may exceed the prose measure within the existing article container.
- Code blocks scroll locally and never force page-level overflow.
- Use the new typography and palette with minimal article decoration.

### About and work

- Preserve content and interactions.
- Restyle through shared tokens and targeted component selectors so both pages feel part of the same system.
- Do not restructure their information architecture unless needed for responsive correctness.

## Implementation approach

### Considered approaches

1. CSS reskin only: lowest risk, but it cannot produce the requested homepage order or replace the portrait-led hero cleanly.
2. Component-led redesign: keep routes, data, theme logic, and article machinery while restructuring presentation components and tokens. Selected because it meets the visual and information goals with contained risk.
3. Full design-system rebuild: would produce a clean slate but creates unnecessary regression risk for routes, MDX, theme handling, and existing features.

### Selected architecture

- Update `HomeContent`, `PortfolioNav`, `BlogGrid`, and focused shared CSS rather than replacing the application shell.
- Add one reusable category visual component or helper shared by homepage and blog cards.
- Extend existing CSS variables for the new light and dark themes.
- Load Bricolage Grotesque through the existing Next.js font pattern or CSS resource layer without adding a component-library dependency.
- Generate a temporary standalone hero illustration with no embedded copy, then store it inside the repo.

## Accessibility and responsive behavior

- Keep the skip link and semantic navigation.
- All interactive targets remain at least 44px high.
- Focus indicators use a visible tangerine/plum outline in both themes.
- Mobile order is hero copy, hero actions, illustration, latest writing, selected work, proof points, contact.
- Long titles wrap. Code blocks scroll within themselves. The document root must not rely on clipping to hide layout bugs.
- Reduced-motion users receive no entrance or scroll animations.
- Meaningful images receive descriptive alt text; decorative category graphics are hidden from assistive technology.

## Verification

- Confirm `/`, `/about`, `/work`, `/blog`, and every existing article route return successfully.
- Confirm resume download, email, LinkedIn, primary and secondary hero actions, mobile menu, and theme toggle.
- Inspect homepage, blog index, and one long article at desktop and approximately 375px mobile widths in both themes.
- Check keyboard order and visible focus.
- Check the document for page-level horizontal overflow and code blocks for local scrolling.
- Run available lint and production build commands and report any environment failures without masking them.

## Builder calls

- Keep current site copy and data structures unless this spec provides exact replacement copy.
- Treat the generated hero as replaceable artwork, not a permanent brand asset.
- Choose exact illustration geometry, card border radii, and responsive breakpoints within the existing CSS conventions.
- Prefer the smallest number of modified files that preserves maintainability and makes homepage/blog category visuals reusable.
