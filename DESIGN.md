# cursi. design system

## Visual direction

Refine the existing monochrome studio identity. The studio positioning is platform-independent: “Apps independentes. Feitos com cuidado.” / “Independent apps. Thoughtfully made.” Individual platform targets belong on the app labels. Real, colorful app icons distinguish
products. Keep equivalent English and Brazilian Portuguese copy, preserving `#top`, `#apps`, `#studio` and `#lasso-ri` anchors.
Design variance 5/10, motion intensity 3/10, visual density 3/10.

## Color and themes

Use semantic CSS variables in `app/globals.css`, never component-specific color overrides.

| Role | Light | Dark |
| --- | --- | --- |
| Background | `#fafafa` | `#141414` |
| Foreground | `#202020` | `#f4f4f4` |
| Muted text | `#606060` | `#ababab` |
| Line | `#dedede` | `#363636` |
| App surface | `#f0f0f0` | `#1e1e1e` |
| Selected control | `#e4e4e4` | `#383838` |

The entire page follows one theme. System preference is the default; manual overrides
use `data-theme` and `localStorage`. Official app artwork retains its own palette in both themes. Status, platform and integration labels add restrained semantic color: amber for development, blue for QA and Apple devices, teal for Web, green for Android and violet for MCP. Shared ink/fill/border tokens have light and dark values; text and icons convey meaning independently of color. MCP uses a connection icon alongside the platform labels and remains integration metadata, not an operating system.

## Typography

Manrope variable from Google Fonts, self-hosted by `next/font/google` with `display: swap`.
One family, different weights, with Arial/Helvetica fallbacks.

- Small labels and links: 14px.
- Body: 16px, line height 1.6; app copy limited to 42ch.
- App titles: 24px, weight 650, line height 1.25.
- Section headings: fluid 32–48px; studio heading 32–60px.
- Hero description: fluid 28–44px.
- Wordmark: fluid 72–96px, weight 750; tracking no tighter than -0.04em.

## Layout and spacing

Content shell max-width 1248px, with fluid 24–64px gutters. Use shared `--space-*`
tokens in multiples of 4px. Desktop section spacing is 64–80px; mobile spacing 48px.
Three equally sized app columns at 1100px and above use a 32px gap;
two columns at intermediate widths become one column below 768px.
Below 768px, language and appearance controls occupy a second header row so all targets remain usable.

## Components

- App artwork: 280px high desktop, 240px mobile, 12px corner radius, one border, no shadow.
- App icons: 176px desktop, 144px mobile, 16px corner radius, reserved square dimensions.
- App content: product stage (QA or development), category, 24px title, short description, platform labels and explicit domain link. Keep labels in the content flow, not over artwork. Platform labels are informational, not buttons or download links.
- Desktop and tablet cards share content rows with CSS subgrid: status, heading, description, platforms and destination stay aligned even when translations wrap. Mobile flows naturally; never truncate copy or set a fixed text height. Roadmap dates, names and categories share rows too.
- The entire app entry is one anchor. Avoid nested links or multiple tab stops for the same destination.
- Interactive controls and circular arrows: 44px; appearance group uses a pill outline.
- Icons: Phosphor regular, 20px directional icons, 16px theme controls.

## Motion and accessibility

Motion intensity 3: one short wordmark entrance and restrained pointer hover feedback.
Gate transforms behind `prefers-reduced-motion: no-preference`; hover transforms also
require a fine pointer. Content is visible without JavaScript or animations.
Meng To’s Animation Systems guidance informs shared 180ms feedback / 240ms emphasis tokens and small transform-only hover motion. Arrow contrast and underlines also respond to keyboard focus. No scroll observers, continuous loops or new motion dependencies.
Keyboard focus has a 2px foreground outline, offset 6px. Skip link sits at layer 10;
all other content uses normal document order. No scroll interception.

## Asset sources

Book pages reuse the same shell, Manrope, semantic theme tokens, Phosphor icons and
44px controls. A split hero pairs the title and purchase anchor with the full,
uncropped official cover; below 768px, the introduction precedes the cover.
Synopsis and author copy sit beside a semantic edition list on desktop, stacking
on mobile. Four bookstore links form a two-column list, then one column on mobile.
Booklover is a separate comparison link. Keep the artwork colorful in both themes.
Translations live in lib/i18n.ts; edition data and canonical paths in lib/book.ts.

`public/apps/lasso-ri.webp`, `public/apps/luneta.webp` and `public/apps/linha.webp`
are optimized 512px versions of the official product icons. Source URLs are
documented in README.md. Preserve the approved Risco artwork for linha.

## Localization

Keep both translations in lib/i18n.ts. Use complete translated sentences and translate
accessible labels too. Language links show the destination language in its own language.
Test the longer Portuguese headings and footer at 320px. The HTML lang is set statically
by each root layout, not changed after hydration.

## Brand symbol

The approved compact mark is a white c. on a charcoal square. Its source is
public/brand/cursi-icon.png (1024px). Preserve the exact artwork and its safe margins;
do not approximate it using a font glyph. The existing cursi. page wordmark remains typography.

Run npm run brand:generate after replacing the source. It exports the ICO, 16–512px
PNG icons and 1200 × 630px EN/PT-BR social covers. Covers use the approved symbol,
studio name and translated tagline. The manifest, page metadata and Organization.logo
all reference this asset family.

## Product order and roadmap

Use linha., Lasso RI, Luneta in the app grid, hero lineup, structured data and roadmap. The roadmap is an unboxed three-stop line at desktop and a vertical sequence on mobile, with blue/amber/plum milestone accents. Milestones show a current stage (linha. in QA) or a founder-supplied estimated release window; no invented day, percentage or progress animation. Preserve the page theme, readable contrast and keyboard links back to each app.
