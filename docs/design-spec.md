# HELLFIRE AI Solutions — Website Design Spec

**Status: reconstructed, not original.** A "Design Spec" document was referenced in
`company-docs/HELLFIRE-Website-Update-Partners-Treasury-Prompt.md` ("per Design Spec,
Document handed to Claude Design earlier") but never existed anywhere in this project —
confirmed by a full-tree `grep -ril "design spec"` in session 07 (2026-08-07), re-confirmed
here. Bob confirmed: stop searching, write this file from what is actually live instead of
recovering a document that isn't coming back.

**Method: extracted, not invented.** Every value below is copied from
`website/src/styles/global.css`, `website/src/layouts/Layout.astro`, and the site's five
live pages (`index.astro`, `communicator.astro`, `legal.astro`, `partners.astro`,
`treasury.astro`) as of commit `26e76f3` (working tree clean at time of writing). Nothing
here is a new design decision. Where the live pages disagree with each other, that's called
out explicitly in [Known divergences](#known-divergences) rather than silently resolved —
this is a spec, not a refactor.

**This is the canonical source of truth going forward.** Any new page or component should
match the system below. If a new page needs something not covered here, extend this file in
the same session, don't invent silently.

---

## 1. Color system

All colors are CSS custom properties defined once in `global.css:1-16`, consumed everywhere
via `var(--token)`. Never hardcode a hex value in a new component — the few hardcoded hexes
that exist today (`#F2B705`, `#141414`, `#FAFAF8` in inline SVGs and `.cta-section`) are
pre-existing drift, see [§5](#known-divergences), not the pattern to follow.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#FAFAF8` | Primary page background (warm off-white, not pure white) |
| `--bg-alt` | `#F3F2EE` | Secondary/alternating section background |
| `--ink` | `#141414` | Primary text color, near-black (not pure black) |
| `--black` | `#000000` | True black — footer background, hero CTA section only |
| `--gold` | `#F2B705` | Brand accent — CTAs, highlights, the "dot" motif, top borders |
| `--gold-dark` | `#B8860B` | Muted/darker gold — labels, eyebrows, hover states, links |
| `--muted` | `#5C5A54` | Secondary/body-muted text (warm gray, not neutral gray) |
| `--hairline` | `rgba(20,20,20,0.08)` | Light-mode dividers, borders, grid-cell seams |
| `--hairline-dark` | `rgba(250,250,248,0.12)` | Dividers on dark (`--ink`/`--black`) surfaces |
| `--glass` | `rgba(255,255,255,0.55)` | Base for frosted/backdrop-blur panels (see [§4.5](#45-glass-panels)) |

**Selection color:** `::selection` uses `--gold` background with `--ink` text (`global.css:33`).

**Two-tone rule:** the site never introduces a third accent hue. Gold (`--gold`/`--gold-dark`)
is the only chromatic color; everything else is ink/bg/muted grayscale. Emphasis is built with
weight, size, and the gold accent — not additional colors.

---

## 2. Typography

Three typefaces, self-hosted: `Layout.astro` imports the `@fontsource` packages (bundled into
`/_astro/`, no request to Google). Families and weights:

```
Chakra Petch:wght@500;600;700
Inter:wght@400;500;600
JetBrains Mono:wght@400;500
```

| Token | Family | Used for |
|---|---|---|
| `--font-display` | Chakra Petch | All headings (`h1`–`h3`), the wordmark, buttons (`.btn-gold`), card/module titles, stat values, CTA titles. Weight is almost always **600**; 700 appears only on the header wordmark. |
| `--font-body` | Inter | Body copy — paragraphs, form inputs, chat messages. Default `font-family` on `body` (`global.css:26`), so anything that doesn't explicitly set a font falls back to Inter. |
| `--font-mono` | JetBrains Mono | All-caps micro-labels: section-label eyebrows, nav links, badges, tags, stamps/timestamps, `SEND` buttons, form field labels. Always paired with wide `letter-spacing` (0.1em–0.22em) and `text-transform: uppercase` (implicit — labels are written pre-uppercased in markup, not via CSS `text-transform` except `.legal-nav`/nav which set it explicitly). |

**Sizing is fluid, not fixed breakpoints.** Headings use `clamp(min, preferred-vw, max)`
throughout instead of media queries — e.g. `h1 { font-size: clamp(34px, 5.6vw, 68px) }` on the
homepage hero. There is no documented fixed breakpoint system; treat `clamp()` + CSS Grid
`auto-fit` as the responsive strategy for any new page (see [§3](#3-layout--spacing)).

**Micro-label sizing convention:** mono-font eyebrows/labels sit in a narrow band —
10–12px, letter-spacing 0.1em–0.22em. This is the site's most consistent typographic
signature; reuse it verbatim for any new label rather than approximating.

---

## 3. Layout & spacing

- **Max content width:** `1200px` by default (`Header`/`Footer` `maxWidth` prop default),
  narrowed to `1080px` on `legal.astro` (denser, text-heavy content) — the only page that
  overrides it.
- **Section padding:** `clamp(56px, 8vw, 96px) 24px` is the standard `.section-inner` padding
  used identically across `index.astro`, `partners.astro`, and `treasury.astro`.
- **Grid pattern:** every multi-item grid uses `grid-template-columns: repeat(auto-fit,
  minmax(Xpx, 1fr))` — no fixed column counts, no manual breakpoints. `X` varies by content
  (170px for communicator tiles, 200–280px for cards/cells).
- **Two card-grid treatments coexist** (see [§4.1](#41-hairline-grid-cells) and
  [§4.2](#42-glass-cards)) — pick based on density/emphasis, not arbitrarily.
- **Borders between sections:** every full-width section is separated by
  `border-bottom: 1px solid var(--hairline)`. Sections alternate `--bg` / `--bg-alt`
  background in sequence to create visual rhythm without extra dividers.

---

## 4. Component library

Reusable patterns already implemented at least twice across the live pages. New pages should
reuse these, not invent variants.

### 4.1 Hairline-grid cells

The most common card pattern. A grid container with `gap: 1px`, `background: var(--hairline)`,
`border: 1px solid var(--hairline)`; each child cell sets its own opaque background
(`--bg` or `--bg-alt`), so the 1px gap reads as a seam/divider between cells rather than a
visible gutter.

Used by: `.gap-grid` (homepage §01), `.segments-grid` (homepage §04), `.path2-grid` (homepage,
dark variant on `--ink`), `.contrib-grid` (partners §07), `.steps-row` (partners §08),
`.stat-grid` (treasury §11/§12).

### 4.2 Glass cards

Individually-bordered cards with a frosted background: `background: rgba(255,255,255,0.55)`,
`backdrop-filter: blur(8–16px)`, `border: 1px solid var(--hairline)`, hover state changes
border color to `--gold`. Used where each item is a clickable/standalone unit rather than part
of a dense comparison grid — homepage `.module-card` grid, and single-panel treatments like
`.eligibility-panel` (partners), `.price-panel` (treasury), `.gap-cell--highlight` (homepage).

### 4.3 The "dot" motif

An 8×8px solid `--gold` square (`<span class="dot">` or `::before`), always placed immediately
before a number, label, or status word. Appears in: module numbers (`.module-num`), segment
numbers, `.contrib-cell`, the communicator HUD label, the communicator status tile, the header
brand mark's sibling elements. Treat this as the site's standard "bullet"/live-indicator glyph
— use it instead of inventing a new bullet style.

### 4.4 Buttons

- **Primary CTA** — `.btn-gold`: `background: var(--gold)`, `color: var(--ink)`,
  `font-family: var(--font-display)`, weight 600, hover inverts to `background: var(--ink)`,
  `color: var(--bg)`. This exact hover-invert behavior is the site's only button interaction
  pattern — reuse it rather than a new hover treatment.
- **Small variants** (`.btn-gold-small` filled, `.btn-outline-small` outlined; same
  font/weight/letter-spacing as `.btn-gold`, smaller padding) were used only by the former
  cookie-consent panel on `legal.astro`. That panel was replaced by a plain statement because the
  site sets no cookies; reuse the spec if a small button is needed again.
- **Text links with underline accent** — `.link-underline`: mono font, bottom border, used for
  secondary CTAs ("SEE THE TWO PATHS ↓", "HOW PARTNERSHIP WORKS →").

### 4.5 Glass panels

`backdrop-filter: blur()` over a translucent white/bg fill, used for the sticky header
(`Header.astro`), the chat widget (`ChatWidget.astro`), the legal-page side nav, and several
single-panel emphasis blocks (§4.2 above). This is the site's one "elevated surface" treatment
— there is no drop-shadow-card pattern; elevation is always glass + blur, not shadow (the one
exception is the chat widget's `box-shadow: 0 24px 64px rgba(20,20,20,0.18)`, layered on top of
its own blur, for its floating/overlay context specifically).

### 4.6 Dark "flip" panels

A block that inverts to `background: var(--ink)` / light text, always marked with a
`border-top: 3px solid var(--gold)` cap. Used for `.path2-panel` (homepage Path 2 block) and
the `.cta-section` (homepage contact section, on `--black` specifically, not `--ink`). Signals
"this block is the emphasized/final beat of the section" — reuse for a new page's closing CTA
rather than another gold-panel treatment.

### 4.7 Empty-state / placeholder pattern

Two distinct sub-patterns, both meaning "content intentionally not filled in yet," used only
on `treasury.astro` and `legal.astro`:

- **`.empty-panel`** (treasury) — `border: 1px dashed rgba(20,20,20,0.2)`, no fill, used for
  whole sections not yet live (verified addresses, capital allocation, transparency reports).
- **`.missing`** (legal) — inline mono span with a dashed gold border reading
  "noch nicht angegeben", rendered automatically for every empty field in `src/config/site.ts`
  (Handelsregister number, Geschäftsführung, etc.). **`.review`** marks a statement that still
  needs legal review ("Rechtlich zu prüfen: …").

Both deliberately avoid making unfinished content look finished — never style a placeholder to
match real/live content. `treasury.astro` additionally timestamps every static figure with a
`.stamp` element ("Last updated: {date} · static") so visitors can tell live data (labeled
"· live"; the BTC price feed is off while the treasury is unfunded) from dated static content at a glance — reuse this stamp pattern for any
future page that mixes live and static figures.

### 4.8 Status / audit badges

Bordered, uppercase, mono-font tags communicating a state:
`ChatWidget.astro`'s `.chat-status` ("GOES TO OUR INBOX — READ BY A PERSON") and
`communicator.astro`'s `.badge`/`.badge--muted` pair (facts checkable in the code, such as
"NO ANALYTICS · NO COOKIES", vs. muted not-yet states such as "EU AI ACT — IN PREPARATION"). The muted variant
(`border-color: rgba(20,20,20,0.3)`, `color: var(--muted)`) is specifically for
claims that are not yet true/verified — same honesty principle as §4.7's empty-state pattern,
applied to a single badge instead of a whole section. Do not badge a claim as active/audited
unless it actually is; use the muted variant instead.

### 4.9 BrandMark

`BrandMark.astro` — the five-polygon flame glyph, as a reusable component with `width`/
`height`/`fill` props (default `#F2B705`). This is the only component-ized visual asset on the
site; every other repeated shape is either markup (buttons, badges) or, in three places,
duplicated raw SVG rather than this component — see [§5](#known-divergences).

---

## 5. Section numbering

**Rule:** `index.astro`, `partners.astro`, and `treasury.astro` share **one continuous,
site-wide sequence** of numbered sections, rendered as a `.section-label` mono eyebrow reading
`"NN — LABEL"` (em dash). The count does not reset per page — it continues across the three
pages in their narrative/nav order:

| Page | Sections |
|---|---|
| `index.astro` | `01 — THE GAP`, `02 — PRODUCTS`, `03 — WHAT WE DO`, `04 — STRATEGIC PARTNERS`, `05 — WHO IT'S FOR`, `06 — CONTACT` (numbers are computed: a section whose switch is off — `publish.products_block` for Products, `publish.partners` for Strategic Partners — is not rendered and the later sections move up) |
| `partners.astro` | `06 — STRATEGIC PARTNERS`, `07 — WHAT YOU BRING`, `08 — HOW ADMISSION WORKS`, `09 — ELIGIBILITY`, `10 — APPLY` |
| `treasury.astro` | `11 — TREASURY BALANCE`, `12 — BTC HOLDINGS`, `13 — VERIFIED TREASURY ADDRESSES`, `14 — CAPITAL ALLOCATION`, `15 — TRANSPARENCY REPORTS`, `16 — ROADMAP` |

**Styling:** `.section-label` is mono, 12px, `letter-spacing: 0.22em`, `color: var(--muted)`.
The **last section on each of these three pages** switches to `.section-label--gold`
(`color: var(--gold-dark)`) — a consistent "this is the closing/action section" signal
(§05 Contact, §10 Apply, §16 Roadmap all get it).

**If a fourth narrative page is added to this sequence** (i.e., something that belongs in the
homepage → partners → treasury flow, reached via footer/nav the same way), continue the count
from `17`, don't restart at `01`.

**Explicit exception — `communicator.astro` and `legal.astro` are not part of this sequence.**
- `communicator.astro` uses its own **local, page-scoped** numbering on individual
  tiles (`.tile-label`, e.g. `"01 — EMAIL"` … `"MEET"`), computed from the channels that are
  configured in `src/config/site.ts` — restarts at 1, and several
  tiles (chat, gold panel, HUD, audit, status) carry no number at all. This is a different
  numbering *purpose* (labeling grid tiles, not page sections) rather than a continuation.
- `legal.astro` uses no numeric section-label system at all. Its `.legal-eyebrow` slots instead
  carry the actual German statute citation (`§ 5 DDG / § 18 MStV`, `DSGVO / GDPR`, etc.) — the
  numbering that matters there is legal, not editorial.

This split (narrative pages numbered sequentially; utility pages either locally numbered or
citation-labeled) was never written down before this document, only followed by convention.
Treat it as now-formalized: a new narrative/sales page joins the `§NN` sequence; a new utility
page (another legal-style or communicator-style page) picks whichever local scheme fits its
content, not the global sequence.

---

## 6. Known divergences

Found while extracting this spec. Documented, not silently fixed — these are page-content/
maintenance decisions outside this document's scope.

1. **BrandMark is duplicated inline instead of reused as a component.** `Footer.astro:13-21`
   and `communicator.astro:52-60` both hardcode the same five-`<polygon>` SVG that
   `BrandMark.astro` already exports as a component (with configurable `fill`/`width`/`height`).
   Three independent copies of the same shape data exist in the codebase. Not fixed here —
   flagging for whoever next touches any of these three files: prefer importing `BrandMark`
   over a fourth copy-paste.

2. **Section numbering has no exception is written anywhere in code** — the
   `01–16` continuation across `index`/`partners`/`treasury` versus `communicator`/`legal`'s
   separate schemes ([§5](#5-section-numbering)) was inferred purely from reading all five
   pages side by side; nothing in the codebase comments on it. This document is now that
   record.

3. **Historical §03 content mismatch — already resolved in code, but `STATE.md` row 15 still
   reads as if it's open.** Session 15 (2026-07-24) flagged that homepage §03 described the
   *contractor* network while linking to the new *capital* Strategic Partners page. Session
   fixed it 2026-07-26 (`3439298`) — confirmed live in the current `index.astro:184-203`: §03
   is genuinely Strategic Partners copy, consistent with `partners.astro`'s own §06. **No
   current mismatch exists** between these two pages' content. `STATE.md`'s row 15 summary
   text was not updated after the fix landed in the "Still open" section (which does show it
   struck through) — a bookkeeping-only staleness in `STATE.md` itself, not a live design
   issue. Flagging here since this document's kickoff prompt specifically named it; not
   correcting `STATE.md` row 15's wording beyond what this session's own status update below
   does, since that's the Session Manager's row to own.

4. **A handful of raw hex values bypass the token system.** The homepage hero watermark SVG
   (`index.astro:61-79`), the `.cta-section` background (`#000000`/`#FAFAF8` instead of
   `var(--black)`/`var(--bg)`), and `BrandMark.astro`'s own default `fill = '#F2B705'` prop all
   hardcode colors that have tokens in `global.css`. Functionally identical (the hex values do
   match the tokens), but any future rebrand/theme pass would miss these. Not fixed here —
   flagging for the same reason as #1.
