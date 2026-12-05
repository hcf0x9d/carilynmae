# Release status — 2026-12-05

The owner approved publishing the redesign. Home, Audiobooks, About, and Contact are implemented with reviewed copy, Amazon book covers, manual publication visibility, and centralized site.ts content. Heir, Apparently is featured. Book cards link to Audible; narration demos remain separate. Voice-over remains deferred, and Contact uses email plus ACX/LinkedIn links.

Validation: production build and ESLint passed. Home, About, Contact, and audiobook cards were reviewed at 320px and 390px; navigation, focus, overflow, and card alignment checked. Earlier placeholder-copy and layout notes below are historical and superseded by the implemented content.

Deployment: DigitalOcean App Platform app `cari-vo-site`, component `carilynmae`, auto-deploys `hcf0x9d/carilynmae` branch `main`; build `npm run build`, output `out`, directory-based page export (`trailingSlash: true`) for direct-route support, public domain https://carifukura.com. The legacy /voice-work page remains available with canonical audiobook metadata; a permanent host redirect and further SEO enhancements are follow-up work, not release blockers.

---

# Website redesign status

## Decisions
- Content stays in `src/content/site.ts`; reusable components render samples, featured books, services, links, and page sections from that data.
- Fraunces headings; DM Sans body and buttons. Fonts are self-hosted with licenses.
- Initial launch: Home, Audiobooks, About, Contact. Voice-Over waits for recordings. Contact is email-only.
- Static export; DigitalOcean App Platform is the likely host. Deployment remains a separate release step.

## Milestone 1: token foundation and Home
Implemented the Home layout, shared navigation/footer/buttons, responsive menu, real audio playback and derived waveforms, and featured-book component. Audiobooks currently exposes the existing portfolio at the new URL; its full redesign is next.

Fresh exports were pulled from Figma file `OUUvIJv6N6wJkfHCxw0IPf` on 2026-11-17. Sources: header 451:1818, footer 451:2006, hero 451:1820, portrait 451:1996, cover 451:1940, service icons 451:1970, sample icon 451:1838, headphone icon 451:1819, decorative CTA 389:5231. SVG paths are exported assets, not recreated. Full-resolution photo exports are converted to WebP. Browser/home-screen icons derive from the current header mark on the ivory background.

## Token mapping and remaining Figma gaps
`src/styles/tokens.css` contains primitive, semantic, component, and typography tokens. Existing pages temporarily consume compatibility aliases. Typography follows Figma text styles; buttons use DM Sans per the user's correction.

The explicitly marked proposed-token section captures values that still need a shared Figma definition/binding: 12px and 16px corner radii, pill radius, subtle border, shadows, hero overlays, container/gutters and responsive sizing, audio/control dimensions, and motion duration. These are implementation decisions, not claims that matching Figma variables already exist. Some source elements use loose values even where an appropriate variable exists; bind those instances in Figma as part of design-system cleanup. No Figma variables or bindings were modified.

## Content and acceptance
The Home samples heading uses provisional editorial copy instead of the design's placeholder. Featured books and samples render only available content; no duplicate placeholder cards or fabricated audio sources are added. The existing book summary and metadata still need owner review; a book-specific player requires a real sample URL. Technical verification does not imply approval of copy or visual design.

## Remaining rollout
1. Audiobooks layout is implemented; review draft FAQ copy and add remaining book/sample content when available.
2. Email-only Contact: final layout and content; no contact form. About layout is implemented; replace its preview lists before launch.
3. SEO and release: per-page Figma metadata, canonical URLs, sitemap/robots and social image review; host-level permanent `/voice-work` redirect; confirm production domain and DigitalOcean configuration.
4. Final mobile/accessibility/content review, static build, then user-authorized deployment.

## About conversion — 2026-11-18
Implemented frame 451:3079: exact portrait crop (451:3083), left portrait/right introduction, blush approach section, two background columns, shared closing CTA with About-specific copy, and SEO metadata from 451:3119. Removed the old studio TODO sections and testimonials from this route; `/about#studio` still targets the recording column.

Training, equipment, and production lists use owner-requested dummy data in `site.ts` (marked `isPlaceholder`). Published work derives from the shared audiobook collection. Replace the dummy lists before release.

Additional Figma gaps: the background columns have no text styles on their 25px headings or 17px body copy; the portrait has an unbound 11.3px radius; 11px/19px gaps, 17px copy offset, and column/container widths are unbound. These values are named proposed About tokens in code, not newly created Figma variables. Existing bound 16/24/32/64px spacing was resolved from Figma variables.

Shared skip link moved to the persistent root layout so route changes do not focus it; visibility uses `:focus-visible`. Browser checks confirmed it stays hidden after mouse navigation, appears on the first Tab, and transfers focus to main on Enter. Desktop (1440px) and mobile (390px) reviewed; all five image slots loaded and no mobile horizontal overflow.

## Audiobooks conversion — 2026-11-18
Implemented frame 451:2015 with text introduction, shared featured book, dynamic additional-book and demo grids, three process steps, FAQ/portrait split, and closing CTA. SEO uses annotation 451:3032. The legacy `/voice-work` route reuses this page until the production redirect is configured.

FAQ state keeps at most one answer open; the first starts open, clicking it closes it, and opening another closes the previous answer. Buttons expose `aria-expanded`/`aria-controls`, answers have labeled regions, and hidden answers leave the accessibility tree. Mouse, Space, Enter, and 390px mobile behavior verified.

Four repeated FAQ placeholders now have distinct draft copy marked `isDraft` in `site.ts`; owner review remains pending. One published book and four playable samples render from existing collections. No duplicate placeholder books or fabricated recordings were added. Figma exports 451:3022 (portrait crop) and 451:3000 (chevron) are stored locally.

FAQ radius8, padding16/48, and gap16 use existing Figma token values. Hero19px type, 22px collection gap, 14px action gap, portrait minimum height, and layout widths remain named proposed code tokens. Process25px/17px type reuses the corresponding About proposals because these source elements also lack Figma text styles.
