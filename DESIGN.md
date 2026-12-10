# cursi. design system

## Visual direction

Refine the existing monochrome studio identity. The studio positioning is platform-independent: “Apps independentes. Feitos com cuidado.” / “Independent apps. Thoughtfully made.” Individual platform targets belong on the app labels. Real, colorful app icons distinguish
products. Keep equivalent English and Brazilian Portuguese copy, preserving `#top`, `#apps`, `#studio` and `#lasso-ri` anchors.
Design variance 5/10, motion intensity 3/10, visual density 3/10.

## Color and themes

Use semantic CSS variables in `app/globals.css`, never one-off color overrides for text.

| Role | Light | Dark |
| --- | --- | --- |
| Background | `#f7f7f5` | `#121212` |
| Foreground | `#1b1b1b` | `#f3f3f1` |
| Muted text | `#5d5d5d` | `#a8a8a4` |
| Line | `#e3e3df` | `#2a2a2a` |
| Card | `#ffffff` | `#1a1a1a` |
| Accent | `#3a50ca` | `#9eaeff` |

The studio block stays `#171717` in both themes. Status badges stay green for QA and amber for development. The accent is ultramarine, including the second line of the hero and the linha. call to action.

The entire page follows one theme. System preference is the default; manual overrides
use `data-theme` and `localStorage`. Official app artwork retains its own palette in both themes. Status, platform and integration labels add restrained semantic color: amber for development, blue for QA and Apple devices, teal for Web, green for Android and violet for MCP. Shared ink/fill/border tokens have light and dark values; text and icons convey meaning independently of color. MCP uses a connection icon alongside the platform labels and remains integration metadata, not an operating system.

## Typography

Allo variable, SIL Open Font License, self-hosted with `next/font/local` from `fonts/AlloVariableFriendly.woff2`. It is the same file linha. uses. Round dots on i and the period match symbol A. Arial and Helvetica are the fallbacks. The header and footer use the approved wordmark SVG, not a live text logo.

- Small labels and links: 14px.
- Body: 16px, line height 1.55.
- Hero: 68px desktop, 40px mobile, weight 720. The second line is ultramarine.
- Studio and contact headings: 52px desktop, 36px mobile.
- App titles: 40px desktop, 32px mobile.

## Layout and spacing

Content shell max-width 1248px, with fluid 20–64px gutters. Desktop sections use the approved showcase rhythm. Below 768px the header stays one row: wordmark, language and a single appearance control. App, studio and contact links move to their own row. Do not wrap language and appearance onto a second row.

## Components

- Hero lineup cards link to each showcase. Each showcase has one external call to action. There are no store links.
- linha. shows a full phone frame. The screenshot fills the screen from the top. Do not fade the phone into the card.
- Luneta’s screen is transparent around the device so the panel color shows in both themes.
- Lasso RI’s illustration stays on a light panel because the artwork itself is light.
- Status and the release window live on the card. There is no separate roadmap grid.
- Platform chips are text. MCP stays a chip, not an operating system.
- Language and appearance controls are 44px pills. Calls to action are 52px.
- Icons: Phosphor regular.

## Motion and accessibility

Motion intensity 3: one short wordmark entrance and restrained pointer hover feedback.
Gate transforms behind `prefers-reduced-motion: no-preference`; hover transforms also
require a fine pointer. Content is visible without JavaScript or animations.
Meng To’s Animation Systems guidance informs shared 180ms feedback / 240ms emphasis tokens and small transform-only hover motion. Arrow contrast and underlines also respond to keyboard focus. No scroll observers, continuous loops or new motion dependencies.
Keyboard focus has a 2px foreground outline, offset 6px. Skip link sits at layer 10;
all other content uses normal document order. No scroll interception.

## Asset sources

Book pages reuse the same shell, Allo, semantic theme tokens, Phosphor icons and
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

Symbol A is the approved mark: the Allo c with a round ultramarine dot. Sources live in `public/brand/`: wordmarks, lockups, the naked symbol and the rounded app icon (`cursi-favicon.svg`). Do not use the diagonal-stroke symbol. `npm run brand:generate` rasterizes the favicon SVG into the ICO, 16–512px PNGs, the 1024px master and the 1200×630 social covers. The page wordmark is the SVG, not a font glyph.

Run npm run brand:generate after replacing the source. It exports the ICO, 16–512px
PNG icons and 1200 × 630px EN/PT-BR social covers. Covers use the approved symbol,
studio name and translated tagline. The manifest, page metadata and Organization.logo
all reference this asset family.

## Product order

Use linha., Lasso RI, Luneta in the hero, the showcases and the structured data. Each card shows the current stage or the founder-supplied release window. No invented day, percentage or progress animation. Preserve readable contrast and a keyboard path to each product site.
