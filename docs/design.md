# Bynox Ecosystem Web — Design System

**File:** `design.md`  
**Product:** Bynox Ecosystem Hub  
**Platform:** Responsive web (phone, tablet and desktop)  
**Foundation:** Android Bynox visual identity, adapted for a public-facing website  
**Status:** Approved design direction for implementation; verify tokens against the shipped Android source before treating exact values as canonical.

This document defines the visual and interaction language for the Bynox public website. It preserves the Android product's recognizable teal identity, neutral surfaces, calm visual tone and restrained glass treatment while using web-native typography, navigation and page layouts.

The website is an informational ecosystem hub—not a browser-based password manager. Android-only vault controls and dashboard patterns are not automatically part of this design system.

---

## 1. Design principles

1. **Recognizably Bynox.** Retain the teal-led identity, deep blue-teal hero treatment, neutral surfaces and calm visual character.
2. **Editorial, but highly readable.** Use Merriweather for expressive headings and a modern sans-serif for body copy, navigation, controls and dense information.
3. **Glass is a layer, not a theme.** Use frosted glass selectively for floating chrome and overlays. Most content belongs on plain, readable surfaces.
4. **A public website, not an app dashboard.** Use conventional website navigation, clear page hierarchy, product storytelling and a useful footer.
5. **Content leads.** Avoid unnecessary cards, nested containers, decorative borders and oversized effects.
6. **Accessible by default.** Semantic HTML, keyboard operation, visible focus, readable contrast, reduced motion and responsive reflow are baseline requirements.
7. **Privacy-conscious implementation.** Prefer locally hosted assets and fonts; do not introduce trackers or third-party scripts without explicit approval.

---

## 2. Brand and color system

Use semantic CSS custom properties. Components must not contain scattered raw color values. Theme is applied at the document root using `data-theme="light"` or `data-theme="dark"`, with system preference as the default.

### 2.1 Brand tokens

| Token | Light | Dark | Intended use |
|---|---|---|---|
| `--accent` | `#167C80` | `#54C8B5` | Primary actions, links, selected states |
| `--on-accent` | `#FFFFFF` | `#111820` | Text/icons on accent fills |
| `--accent-highlight` | `#DCEFF0` | `rgba(84,200,181,.14)` | Subtle selected/active surfaces |
| `--hero` | `#0D3A4A` | `#0F2A3C` | Signature deep-teal hero surface |
| `--on-hero` | `#FFFFFF` | `#FFFFFF` | Content on hero |
| `--hero-glow` | `rgba(22,124,128,.16)` | `rgba(84,200,181,.18)` | Restrained ambient hero glow |

Important: white text on the dark theme's bright teal accent does not provide sufficient contrast. Use `--on-accent` for text/icons on accent fills and validate every actual combination.

### 2.2 Surfaces

| Token | Light | Dark | Intended use |
|---|---|---|---|
| `--bg-primary` | `#F4F8F9` | `#111820` | Main page background |
| `--bg-secondary` | `#FFFFFF` | `#1D2933` | Main content surfaces |
| `--bg-inset` | `#EAF2F4` | `#263D45` | Inputs and recessed content |
| `--bg-overlay` | `#FFFFFF` | `#24333D` | Menus, popovers and dialogs |
| `--bg-hover` | `rgba(12,28,34,.04)` | `rgba(255,255,255,.04)` | Hover feedback |
| `--bg-pressed` | `#DCEBED` | `#30434D` | Pressed feedback |

Use surface changes to establish hierarchy before adding borders or shadows. Avoid wrapping every paragraph or feature in a card.

### 2.3 Text colors

| Token | Light | Dark |
|---|---|---|
| `--text-primary` | `#0C1C22` | `#EBF5F7` |
| `--text-secondary` | `#52636A` | `#B2BEC3` |
| `--text-tertiary` | `#5C6F76` | `#99A7AD` |
| `--text-success` | `#0A6B63` | `#4DD9CB` |
| `--text-warning` | `#92600A` | `#FCD270` |
| `--text-danger` | `#991B1B` | `#FCA5A5` |
| `--text-info` | `#1740A8` | `#7DB8FC` |

Do not reduce important text contrast by applying opacity to primary text. Use the semantic secondary and tertiary tokens, and verify their contrast on each surface.

### 2.4 Borders, focus and icons

| Token | Light | Dark |
|---|---|---|
| `--stroke-primary` | `rgba(12,28,34,.10)` | `rgba(255,255,255,.12)` |
| `--stroke-secondary` | `rgba(22,124,128,.10)` | `rgba(84,200,181,.16)` |
| `--stroke-brand` | `rgba(22,124,128,.24)` | `rgba(84,200,181,.28)` |
| `--focus-ring` | `#167C80` | `#54C8B5` |
| `--icon-primary` | `#0C1C22` | `#EBF5F7` |
| `--icon-secondary` | `#64748B` | `#A4B2B8` |
| `--icon-brand` | `#167C80` | `#54C8B5` |

Focus treatment: 2px visible ring with a 2px offset. Never remove the browser outline unless an equally visible replacement is implemented.

### 2.5 Semantic status colors

Use status colors for small icons, labels, inline messages and status markers—not large colored backgrounds. Every status must also have a text label or another non-color cue.

---

## 3. Typography

### 3.1 Approved font direction

**Headings and display:** Merriweather  
**Body, navigation, labels, buttons and UI:** Geist Sans  
**Fallback body stack:** `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`  
**Fallback heading stack:** `Georgia, "Times New Roman", serif`  
**Code and technical snippets:** `ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace`

This replaces the original all-serif body pairing (Merriweather + Roboto Slab) for the website.

Why this pairing:
- Merriweather preserves the editorial, thoughtful character that distinguishes Bynox headings.
- Geist Sans gives paragraphs, navigation, buttons, documentation and dense UI a cleaner, more contemporary reading texture.
- The contrast between serif headings and sans-serif body copy creates hierarchy without relying on oversized text, heavy cards or decorative effects.
- Roboto Slab remains a possible Android-specific brand choice, but it should not be the default body face for this public website.

Use the fonts locally. Prefer checked-in, properly licensed font files or a package that bundles the font assets. Do not load fonts from a third-party runtime CDN. Use `font-display: swap` and sensible fallbacks. Confirm the chosen font files and their licenses before shipping.

### 3.2 Type scale

Use `rem` units and a 16px root baseline. The scale below is a starting point; use fluid sizing only for display headings where it improves responsive behavior.

| Token | Family | Size / line-height | Weight | Usage |
|---|---|---:|---:|---|
| `display-xl` | Merriweather | `clamp(2.75rem, 5vw, 4rem)` / 1.12 | 700 | Main landing hero |
| `display-lg` | Merriweather | `clamp(2.4rem, 4vw, 3.25rem)` / 1.16 | 700 | Major product hero |
| `display-md` | Merriweather | `2.25rem / 1.2` | 700 | Large feature callout |
| `heading-xl` | Merriweather | `2rem / 1.25` | 700 | Page title |
| `heading-lg` | Merriweather | `1.75rem / 1.3` | 700 | Major section |
| `heading-md` | Merriweather | `1.375rem / 1.35` | 700 | Subsection |
| `heading-sm` | Merriweather | `1.125rem / 1.4` | 700 | Small section/card heading |
| `body-lg` | Geist Sans | `1.125rem / 1.65` | 400 | Hero and lead paragraphs |
| `body-md` | Geist Sans | `1rem / 1.65` | 400 | Default paragraphs |
| `body-sm` | Geist Sans | `0.875rem / 1.55` | 400 | Supporting text |
| `label-lg` | Geist Sans | `0.9375rem / 1.4` | 600 | Primary buttons and prominent controls |
| `label-md` | Geist Sans | `0.875rem / 1.4` | 600 | Navigation and standard controls |
| `label-sm` | Geist Sans | `0.75rem / 1.4` | 600 | Eyebrows, metadata and compact labels |
| `code-md` | Monospace | `0.9375rem / 1.6` | 400 | Code blocks and technical values |

### 3.3 Typography rules

- Use Merriweather for headings and selected editorial display moments—not for long paragraphs, navigation, buttons or form controls.
- Use Geist Sans consistently for body copy and interface text.
- Keep paragraphs comfortably readable; aim for approximately 60–75 characters per line.
- Use a clear hierarchy rather than making every heading large or bold.
- Avoid uppercase tracking-heavy labels except for occasional short eyebrow labels.
- Do not use small text for essential product limitations, security notes or download warnings.
- Ensure text reflows at 200% zoom without clipping or overlap.
- For documentation, prioritize reading comfort over brand theatrics.

---

## 4. Spacing, width, shape and elevation

### 4.1 Spacing scale

Use a consistent 4px-based scale:

| Token | Value |
|---|---:|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-12` | 48px |
| `--space-16` | 64px |
| `--space-20` | 80px |
| `--space-24` | 96px |

Use larger section spacing on marketing pages and tighter spacing in documentation and dense resource lists. Do not increase spacing indiscriminately; preserve clear relationships between headings, descriptions and their content.

### 4.2 Content widths

- Main site shell: up to `1200px` or `1280px`, centered.
- Long-form reading column: `680–760px`.
- Product feature text column: approximately `520–600px`.
- Hero content: constrain text width to preserve readable line lengths.
- Page gutters: 16px compact, 24px medium, 32px expanded.

### 4.3 Radius

| Token | Value | Usage |
|---|---:|---|
| `--radius-sm` | 8px | Small tags and compact controls |
| `--radius-md` | 12px | Inputs, buttons, compact surfaces |
| `--radius-lg` | 20px | Cards and content panels |
| `--radius-xl` | 28px | Hero panels and large feature surfaces |
| `--radius-full` | 999px | Pills and circular controls |

Do not make every surface pill-shaped or extremely rounded. Radius should communicate the role and scale of the component.

### 4.4 Elevation

- Prefer tonal contrast and subtle borders.
- Content cards generally use a 1px border and no shadow.
- Reserve soft shadows for floating navigation, menus and dialogs.
- Avoid large, dark, persistent drop shadows.
- Do not use shadows as a substitute for sufficient contrast.

---

## 5. Glass and ambient backgrounds

Glass is a signature accent, not the default surface style.

### 5.1 Where glass is appropriate

Use glass selectively for:
- Sticky or floating header treatment when content scrolls behind it.
- Mobile navigation panel or dropdown menu, if it genuinely floats over content.
- Dialogs, popovers and other overlays.
- At most one prominent home-page hero surface, if it improves the composition.

Do not use glass for:
- Every product card or feature section.
- Documentation article bodies.
- Dense lists, tables or forms.
- Full-page backgrounds.
- Content surfaces that do not have meaningful content moving behind them.

### 5.2 Glass tokens

| Token | Light | Dark |
|---|---|---|
| `--glass-surface-tint` | `rgba(255,255,255,.78)` | `rgba(29,41,51,.78)` |
| `--glass-bar-tint` | `rgba(245,251,252,.90)` | `rgba(14,33,49,.84)` |
| `--glass-outline` | `rgba(12,28,34,.10)` | `rgba(255,255,255,.12)` |
| `--glass-sheen` | `rgba(255,255,255,.24)` | `rgba(255,255,255,.06)` |
| `--blur-surface` | `20px` | `20px` |
| `--blur-bar` | `24px` | `24px` |

These are starting values, not a mandate to maximize blur. Test on low-powered devices and on both themes.

### 5.3 Required fallback behavior

- Provide a solid opaque background when `backdrop-filter` is unavailable.
- Respect `prefers-reduced-transparency` where supported by removing blur and increasing surface opacity.
- Keep text contrast valid over the brightest possible background behind glass.
- Do not animate blur radius. Animate opacity and transform only.
- Keep the number of simultaneously blurred elements low; target no more than two or three visible layers.

### 5.4 Backdrop variants

| Variant | Use | Treatment |
|---|---|---|
| `expressive` | Home page hero only | Deep-teal or neutral base with a few soft radial glows |
| `ambient` | Selected product/about sections | One subtle glow, not a full decorative gradient |
| `plain` | Docs, security articles, downloads, support, legal | Solid semantic page background |

Avoid fixed backgrounds that cause mobile performance or scrolling issues. Do not add parallax by default.

---

## 6. Website layout and responsive behavior

Use web-native breakpoints that suit the content rather than copying Android navigation breakpoints.

Suggested layout ranges:
- Compact: below `640px`.
- Medium: `640–1023px`.
- Expanded: `1024px` and above.
- Wide content: optionally adjust the shell above `1280px`.

### 6.1 Global shell

- Conventional top header with Bynox brand mark and primary navigation.
- Desktop navigation displayed horizontally with a clear active state.
- Mobile navigation opened through an accessible menu button and a compact panel or drawer.
- Main content in a centered max-width shell.
- Standard footer containing product, documentation, support and legal links.
- Sticky header only when it improves navigation; if translucent, provide an opaque fallback.

### 6.2 Navigation behavior

- Do not use Android floating bottom navigation on the website.
- Do not reproduce the Android navigation lens animation.
- Use simple active-link styling, subtle hover states and clear focus indicators.
- Use semantic links for navigation and buttons for actions.
- Mobile menu must support keyboard navigation, Escape to close, focus visibility and appropriate expanded state.
- Do not hide essential destinations behind hover-only interactions.

### 6.3 Responsive rules

- No horizontal page overflow at 320px viewport width.
- Stack hero content and product visuals on compact screens.
- Avoid tiny multi-column layouts; collapse grids naturally.
- Maintain comfortable tap targets (aim for 44–48px).
- Keep article text in a readable column even on wide monitors.
- Avoid fixed heights for content sections where text may wrap or scale.
- Check layouts at 200% zoom and with longer-than-expected text.

---

## 7. Component direction

This is a web component direction, not a requirement to build a large component library. Create components only where reuse or consistency justifies them.

### Header
- Brand mark and wordmark on the leading side.
- Primary navigation on desktop.
- One clear primary action only if there is a real destination (for example, Downloads).
- Mobile menu button with accessible name and state.
- Active route indicated by text weight, underline or restrained accent treatment.

### Footer
- Product links, documentation, security, support and legal links.
- Copyright notice and any verified social/contact destinations.
- Avoid large promotional footer blocks that compete with page content.

### Buttons and links
- Primary: accent fill with accessible `--on-accent` text.
- Secondary: neutral or subtle accent surface with a visible border.
- Tertiary: text link with clear hover and focus states.
- Destructive styles only where an actual destructive action exists.
- Use anchors for navigation and buttons for in-page actions.

### Cards
- Use plain surfaces for product summaries and grouped content.
- Avoid nested cards and excessive card grids.
- Entire card may be a link only when the whole surface has one clear destination.
- Do not place interactive controls inside a card-wide link.

### Product feature sections
- Alternate text and verified product screenshots/illustrations where useful.
- Use generous but controlled whitespace.
- Keep feature claims concise and verifiable.
- Do not fabricate screenshots or show unreleased UI as current product functionality.

### Documentation layout
- Reading column around 680–760px.
- Clear heading hierarchy and readable code blocks.
- Optional table of contents on wide screens; do not force a sticky sidebar on mobile.
- Breadcrumbs and previous/next navigation where useful.
- Use callouts sparingly and distinguish warnings by text/icon as well as color.

### Badges and status labels
- Use only when a real status distinction is useful (for example, Beta or Planned).
- Always pair color with text.
- Do not make every product feature a badge.

### Forms and inputs
- Labels remain visible; placeholders are not labels.
- Provide helper and error text with accessible associations.
- Do not collect sensitive vault or authenticator data.
- Avoid implementing contact forms unless there is a defined recipient and secure handling path.

### Dialogs and overlays
- Use only for focused interactions.
- Manage focus correctly, support Escape where appropriate and restore focus on close.
- Prefer a simple page or menu over a dialog when the interaction does not require an overlay.

---

## 8. Page-specific visual direction

| Page type | Visual character | Layout |
|---|---|---|
| Home | Most expressive, brand-forward | Hero, product discovery, selected benefits, trust/privacy explanation, resource links |
| Products overview | Clear and comparative | Distinct product summaries, platform/availability and links |
| Product detail | Editorial and product-focused | Product hero, verified features, screenshots, requirements, download and documentation links |
| Documentation | Quiet and functional | Reading column, article navigation, search only if useful |
| Security | Calm, precise and evidence-led | Clear sections, definitions, limitations and disclosure contact |
| Downloads | Utility-first | Verified release details, platform labels and integrity information where available |
| Support | Helpful and direct | Contact methods, troubleshooting links and reporting guidance |
| Legal | Plain and readable | Long-form text, clear headings, effective date and ownership |

The home page may use an expressive backdrop. Inner pages should generally use plain surfaces and restrained ambient treatments. Two adjacent sections should not be made visually different merely by assigning arbitrary colors.

---

## 9. Motion and interaction

- Use motion to communicate state or navigation, not as decoration.
- Prefer short transitions around 150–250ms for hover, focus and menu state.
- Use subtle opacity/transform transitions for page-level changes only when they improve continuity.
- Avoid springy or exaggerated navigation effects on the public website.
- Respect `prefers-reduced-motion: reduce`: remove nonessential movement and parallax; retain only minimal state feedback.
- Ensure hover is never the only way to discover or operate a control.
- Provide visible loading, success and error feedback for genuine interactions.

---

## 10. Accessibility and quality bar

Target WCAG 2.2 AA.

- Normal text contrast: at least 4.5:1.
- Large text contrast: at least 3:1.
- UI boundaries and meaningful graphical controls: at least 3:1 where required.
- Verify contrast on actual rendered surfaces, including glass over the brightest background.
- Use semantic landmarks: `header`, `nav`, `main`, `footer`, headings in logical order.
- Use native buttons and links; add ARIA only when native semantics are insufficient.
- Every icon-only control needs an accessible name.
- Keyboard focus must be visible and never obscured by sticky UI.
- Touch targets should generally be 44–48px.
- Support 320px width and 200% zoom without loss of content or functionality.
- Respect reduced motion, reduced transparency and forced-colors preferences where applicable.
- Do not communicate status by color alone.
- Test with keyboard navigation and at least one screen reader/browser combination where practical.

---

## 11. Implementation guidance

- Keep design tokens centralized, for example in `src/styles/tokens.css`.
- Keep typography definitions centralized, for example in `src/styles/typography.css`.
- Use semantic tokens for colors, spacing, borders, radius, shadows and motion.
- Use CSS variables with Tailwind utilities rather than duplicating design values.
- Load local fonts through the selected Next.js-compatible local font mechanism.
- Use Server Components by default; client-side behavior only where needed.
- Prefer optimized local images and responsive image sizing.
- Avoid unnecessary animation, icon packs, UI frameworks or styling abstractions.
- Do not add analytics, trackers or third-party scripts by default.
- Keep product claims and visual assets aligned with verified shipped functionality.

---

## 12. Design review checklist

### Brand and visual consistency
- [ ] Teal identity and neutral foundation remain recognizable.
- [ ] Merriweather is used for headings/display only.
- [ ] Geist Sans (or the documented sans-serif fallback) is used for body and UI.
- [ ] Type hierarchy is clear without excessive size or weight.
- [ ] Components use semantic tokens, not scattered raw colors.
- [ ] Cards, borders and shadows are restrained.

### Web adaptation
- [ ] Conventional responsive header and mobile navigation are used.
- [ ] Footer contains the required secondary destinations.
- [ ] No Android bottom navigation or lens animation is copied.
- [ ] Each page type has an appropriate layout.
- [ ] Android-only vault components are excluded unless separately approved.

### Glass and performance
- [ ] Glass is limited to floating chrome, overlays and at most one hero surface.
- [ ] Opaque fallback works.
- [ ] Reduced-transparency preference is respected where supported.
- [ ] Contrast is checked over the brightest background.
- [ ] Blur does not cause visible performance problems.

### Accessibility and responsive behavior
- [ ] WCAG 2.2 AA contrast checks pass.
- [ ] Keyboard operation and visible focus work.
- [ ] Icon-only controls have accessible names.
- [ ] 320px width and 200% zoom are usable.
- [ ] Reduced motion is respected.
- [ ] Important states are not conveyed by color alone.

### Content integrity
- [ ] Product features and availability are verified.
- [ ] Screenshots and logos are authentic.
- [ ] No unsupported security, privacy or compliance claims appear.
- [ ] No sensitive vault/authenticator data is requested or processed.
