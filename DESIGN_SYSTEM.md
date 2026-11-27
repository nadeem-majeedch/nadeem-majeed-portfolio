# Design System — Engr. Dr. Muhammad Nadeem Majeed

The visual language for the portfolio. Two stylesheets carry it:

| File | Responsibility |
|---|---|
| `assets/styles.css` | Design tokens, reset, typography, header, footer, buttons, hero, portrait, stat strip, utilities, responsive and print rules |
| `assets/multipage.css` | Inner-page components: page banners, sub-navigation, cards, project grid, publication list, badges, affiliation, timeline, CTA bands |

No framework, no CSS build step, no third-party script. The only external request is the Google Fonts stylesheet.

---

## 1. Palette

Defined once as custom properties at the top of `styles.css` and referenced by name everywhere else — no component hard-codes a hex value.

| Token | Hex | Role |
|---|---|---|
| `--navy` | `#101B35` | Midnight navy — hero and dark sections, primary ink on light |
| `--navy-deep` | `#0A1225` | Gradient floor for dark surfaces |
| `--navy-soft` | `#1A2A4C` | Raised dark surface, monogram plate |
| `--royal` | `#244A91` | Deep royal blue — links, eyebrows, card metadata |
| `--royal-deep` | `#1B3A73` | Hover state for royal text |
| `--electric` | `#3D73D9` | Gradient partner, focus ring, badge outline |
| `--teal` | `#16A6A1` | Accent on dark; bullet and rule detail |
| `--teal-deep` | `#0E7C79` | Teal as readable text on white |
| `--gold` | `#C9A45C` | Champagne gold — rules, borders, accents on dark |
| `--gold-soft` | `#E0C48C` | Gold in the hero name and dark-section links |
| `--gold-ink` | `#85661F` | Same hue, dark enough to read as small text on white |
| `--ivory` | `#F7F8FC` | Tinted section background |
| `--charcoal` | `#202938` | Body copy |
| `--grey` | `#E9EDF4` | Chip and technology-tag fill |
| `--grey-deep` | `#D8DFEA` | Hairline on tinted ground |
| `--ink` | `#1B2434` | Default text |
| `--muted` | `#56617A` | Secondary text |
| `--muted-light` | `#7E889C` | Captions, meta |

**Why `--gold-ink` exists.** Champagne gold measures about 2.3:1 against white — well under the 4.5:1 required for body-size text. Gold is therefore used on white only for rules, borders and large display numerals, and every small gold label (year, timeline period, affiliation role, eyebrow in a card) uses `--gold-ink` at roughly 4.9:1. Gold on navy is about 7.4:1 and needs no adjustment.

---

## 2. Typography

| Role | Family | Notes |
|---|---|---|
| Display | **Fraunces** (variable, optical size 9–144) | Editorial serif for `h1`–`h4`, the hero name, publication titles, stat numerals. Weights 400/500/600, italic for the hero surname and pull quotes |
| Interface & body | **Inter** | Navigation, body copy, buttons, labels, tables |
| Numerals in code contexts | system monospace stack | Technology chips, DOI strings, project artwork captions |

- Body: 16.5 px / 1.68, `text-rendering: optimizeLegibility`, kerning and ligatures on.
- Scale: `h1` `clamp(2.4rem, 5vw, 4rem)`; `h2` `clamp(1.85rem, 3.4vw, 2.9rem)`; hero name `clamp(2.15rem, 4vw, 3.4rem)`.
- Headings use `text-wrap: balance`; letter-spacing tightens as size grows (−0.022em to −0.03em).
- Small caps labels (`eyebrow`, `postnominal`, table heads) run at 0.63–0.72 rem with 0.13–0.16em tracking.

---

## 3. Layout and rhythm

- Shell: `max-width: 1200px`, fluid gutter `clamp(20px, 4.4vw, 56px)`.
- Section padding: `clamp(66px, 8.5vw, 118px)`; page banners `clamp(38px, 5vw, 68px)`.
- Deliberate light/dark alternation so no two adjacent sections share a background. On the homepage: dark hero → ivory introduction → navy identities → white expertise → ivory projects → white research → navy credentials → ivory affiliation → white invitation.
- Radii are restrained (2–6 px). Cards are separated by hairlines, not shadows, until hover.

## 4. Surfaces and gradients

Three gradients only, each doing one job:

1. **Hero** — `linear-gradient(158deg, #0A1225, #101B35, #16294C)` with two radial glows (electric blue top-right, teal bottom-left) and a 96 px grid overlay masked to an ellipse.
2. **Section band** — `linear-gradient(165deg, navy-deep, navy, #16274A)` for dark sections.
3. **Accent rule** — a four-stop royal → electric → teal → gold line, used at the top of the header (2 px), the top of every page banner (3 px) and the top of the footer.

Everything else is flat colour. No gradient sits behind body copy.

## 5. Components

**Header** — sticky, translucent white with saturate/blur, 2 px brand gradient rule, monogram plate in navy with a gold hairline, nine-item navigation with a gold underline that scales from the left on hover. Collapses to a full-width menu panel at ≤1120 px.

**Buttons** — `.btn-primary` (royal→electric gradient with a soft shadow), `.btn-gold` (champagne gradient, dark ink), `.btn-ghost` (hairline), `.btn-outline-light` and a hero-specific ghost variant for dark ground. All lift 2 px on hover; the transition is disabled under `prefers-reduced-motion`.

**Portrait** — 4:5 frame with 9 px padding, gold hairline border, inner white hairline and layered shadow. The photograph is never distorted: `object-fit: cover` with a fixed focal position.

**Cards** — 1 px hairline, 2 px gradient reveal along the top edge on hover, 3 px lift, `--shadow-md`. Category is set in royal small caps; the artefact type is a pill.

**Project artwork** — a generated CSS panel per category (gradient + masked grid + monospace category caption). No stock photography, no fabricated screenshots.

**Badge gallery** — 212 px minimum card width, issuer artwork at 120 px, "Verified" pill, title, issuer, issue/expiry dates, up to four attested skills, and a "Verify on Credly" affordance. Expired credentials show their expiry date in amber rather than being hidden.

**Affiliation** — two-up grid; the Punjab crest is displayed near native size, the PUCIT wordmark sits on a navy plate because it is white artwork.

**Timeline, tables, definition rows, notices, Q&A lists** — hairline separators, uppercase micro-labels, no boxes inside boxes.

## 6. Motion

Only three effects exist: a hover lift on interactive surfaces, a scaling underline in the navigation, and the scroll reveal (`.reveal` → `.is-in`). All are removed under `prefers-reduced-motion: reduce`, which also disables smooth scrolling.

## 7. Accessibility

- Skip link to `#main` on every page.
- One `h1` per page (the build fails if not).
- Visible focus ring: 2 px `--electric` with 3 px offset.
- Minimum body contrast 4.5:1; gold reserved for rules and large numerals on light ground.
- Decorative artwork is `aria-hidden`; every image carries descriptive alternative text; external links announce that they open in a new tab.
- Landmarks: `header`, `nav[aria-label]`, `main#main`, `footer`; `aria-current="page"` on the active navigation item and sub-page.

## 8. Responsive breakpoints

| Width | Behaviour |
|---|---|
| ≥1121 px | Full navigation, two-column hero |
| ≤1120 px | Menu button; two-column stat strip |
| ≤1080 px | Page banners stack; affiliation and card grids reflow |
| ≤900 px | Hero portrait above copy; three-up grids become two-up |
| ≤640 px | Everything single column; full-width buttons; two-up badge grid |

Print stylesheet removes navigation, buttons and backgrounds, and forces dark sections to black on white.
