# cursi. design system

## Visual direction

A quiet ground with one ultramarine accent. The studio line is “Apps independentes. Feitos com cuidado.” / “Independent apps. Thoughtfully made.” Platform targets belong on each app. Real, colorful app icons and product screens distinguish the products. Keep equivalent English and Brazilian Portuguese copy, preserving `#top`, `#apps`, `#studio`, `#linha`, `#lasso-ri`, `#luneta` and `#contact`. There is no `#roadmap` anchor.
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

The entire page follows one theme. System preference is the default; manual overrides use `data-theme` and `localStorage`. A single control cycles system, light and dark and shows the current mode. Official app artwork keeps its own palette. Status badges are green for QA and amber for development. Platform and MCP chips are neutral text, not colored operating-system badges. MCP is an integration, not an operating system. Text carries the meaning; color is secondary.

## Typography

Allo variable, SIL Open Font License, self-hosted with `next/font/local` from `fonts/AlloVariableFriendly.woff2`. It is the same file linha. uses. Round dots on i and the period match symbol A. Arial and Helvetica are the fallbacks. The header and footer use the approved wordmark SVG, not a live text logo.

- Small labels and links: 14px.
- Body: 16px, line height 1.55.
- Hero: 68px desktop, 40px mobile, weight 720. The second line is ultramarine.
- Studio and contact headings: 52px desktop, 36px mobile.
- App titles: 40px desktop, 32px mobile.

## Layout and spacing

Content shell max-width 1248px, with fluid 20–64px gutters on the header, app cards, studio, contact and footer. The hero cancels that gutter on purpose: in the approved mockup the headline is wider than the logo, so “Apps independentes.” stays on one line. Do not put the gutter back on the hero. Below 768px the header stays one row: wordmark, language and the appearance control. App, studio and contact links move to their own row. Do not wrap language and appearance onto a second row.

The last showcase keeps the same 28px gap as the cards above it before the dark studio block. The book band still meets the contact block. The contact block keeps clear space above the footer divider. Footer links and the footer wordmark stay 44px tall even when the row looks compact.

## Components

- Hero lineup cards link to each showcase. Each showcase has one external call to action. There are no store links.
- linha. and Lasso RI share one front-facing iPhone frame. The frame is the bezel only. Each screen already includes the status bar and Dynamic Island, so the frame does not draw a second island. Light and dark captures swap with the page theme.
- Luneta’s screen is transparent around the device so the panel color shows in both themes.
- Status and the release window live on the card. There is no separate roadmap grid.
- Platform chips are text. MCP stays a chip, not an operating system.
- Language and appearance controls are 44px pills. Calls to action are 52px.
- Icons: Phosphor regular.

## Motion and accessibility

Motion intensity 3: a short hero entrance and restrained pointer hover feedback. The wordmark itself does not animate.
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

`public/apps/linha.webp`, `public/apps/lasso-ri.webp` and `public/apps/luneta.webp` are the 512px official icons. The page uses the 216px copies (`*-216.webp`). Product screens are `linha-screen.webp`, `lasso-ri-screen.webp` and `luneta-screen.webp`, plus `linha-screen-dark.webp` and `lasso-ri-screen-dark.webp`. Luneta’s screen has a transparent surround. linha. screens are the native iPhone Week captures (build 1.0.0, sample data). Lasso RI screens are the team’s iPhone Home renders. Preserve the approved Risco artwork for linha.

A branded bilingual 404 lives in `app/global-not-found.tsx` (`experimental.globalNotFound`). It offers `/pt-br/` and `/en/` and is not indexed.

## Localization

Keep both translations in lib/i18n.ts. Use complete translated sentences and translate
accessible labels too. Language links show the destination language in its own language.
Test the longer Portuguese headings and footer at 320px. The HTML lang is set statically
by each root layout, not changed after hydration.

## Brand symbol

Symbol A is the approved mark: the Allo c with a round ultramarine dot (`#3a50ca` on light, `#9eaeff` on the dark app icon). Sources in `public/brand/` are the wordmarks, lockups, naked symbol and rounded app icon (`cursi-favicon.svg`). Do not use the diagonal-stroke symbol. `npm run brand:generate` rasterizes that SVG into `favicon.ico` and the 16–96px PNG favicons with the tile’s 24% corner radius and transparent corners. The 180px Apple icon, the 192 and 512px PWA icons, and the 1024px `cursi-icon.png` stay full-bleed squares, because those platforms mask the icon. The same command writes the 1200×630 EN/PT-BR covers in `public/social/`. The manifest, page metadata and `Organization.logo` use this family through content-hashed `/media/` URLs. `/favicon.ico` and the Apple touch icon keep their stable paths. The page wordmark is the SVG, not a font glyph.

## Product order

Use linha., Lasso RI, Luneta in the hero, the showcases and the structured data. Each card shows the current stage or the founder-supplied release window. No invented day, percentage or progress animation. Preserve readable contrast and a keyboard path to each product site.
