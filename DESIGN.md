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
| Interface accent | `#3a50ca` | `#9eaeff` |
| Brand dot | `#3A50CA` | `#9EAEFF` |
| In design · text on background | `#00705e` on `#dcf6ed` | `#70e2c1` on `#10372f` |
| Up next · text on background | `#8d4b06` on `#ffefda` | `#ffc37c` on `#3a2817` |

The studio block stays `#171717` in both themes. The accent is ultramarine, including the second line of the hero and the Linha call to action.

The entire page follows one theme. System preference is the default; manual overrides use `data-theme` and `localStorage`. A single control cycles system, light and dark and shows the current mode. Official app artwork keeps its own palette. Use the same stage colors in the lineup and showcases. An ultramarine dot marks development, a teal diamond marks design and an amber ring marks up next. Pair each shape with its localized label on a matching tint. Reserve teal and amber for these stages. Platform and MCP chips are neutral text, not colored operating-system badges. MCP is an integration, not an operating system. Text carries the meaning; color is secondary.

## Typography

Allo Friendly variable, SIL Open Font License, self-hosted with `next/font/local` from `fonts/AlloVariableFriendly.woff2`. It is the same file Linha uses. Its round dots echo the Ponto justo lettering. Arial and Helvetica are the fallbacks. The header and footer use the approved wordmark SVG, not a live text logo.

- Small labels and links: 14px.
- Body: 16px, line height 1.55.
- Hero: 68px desktop, 40px mobile, weight 720. The second line is ultramarine.
- Studio and contact headings: 52px desktop, 36px mobile.
- App titles: 40px desktop, 32px mobile.

## Layout and spacing

The home page uses one content width up to 1248px for the header, hero, app cards, studio, contact and footer, with fluid side gutters of 20–64px. The hero headline scales with the viewport so the gutter stays visible on mobile. Below 768px the header stays one row with the wordmark, language and appearance controls. App, studio and contact links move to their own row.

The last showcase keeps the same 28px gap as the cards above it before the dark studio block. The book band still meets the contact block. The contact block keeps clear space above the footer divider. Footer links and the footer wordmark stay 44px tall even when the row looks compact.

## Components

- Hero lineup cards link to each showcase. Linha, Lasso RI and Luneta link to their sites. Lirumo opens an in-page Mac preview. There are no store links.
- All four products share the same front-facing iPhone frame. Switch screenshots with the page theme when both variants exist. Use both themes for Lirumo’s iPhone screenshot and Mac preview.
- Show the stage on the card. Keep web availability in the product action. Omit release estimates and separate roadmap grids.
- Show the localized product tagline between the app name and the description when available.
- Platform chips are text. Label the MCP integration as planned.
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

Store 512px masters and 216px display icons in `public/apps/`. Display icons have light and dark files that follow the page theme, including the manual choice. The four icons were approved on 2026-12-18: the crossed lines for Linha, the clipboard with three rising bars for Lasso RI, the usage ring with two round eyes for Lirumo and the telescope facing the viewer for Luneta. Do not redraw them here. Keep the Week screen for Linha, the iPhone Home renders for Lasso RI, the “Depois” child Hoje screens for Luneta, and the iPhone setup screen and macOS overview with sample data for Lirumo. Keep the four icons legible on the brand guide at 320px.

A branded bilingual 404 lives in `app/global-not-found.tsx` (`experimental.globalNotFound`). It offers `/pt-br/` and `/en/` and is not indexed.

## Localization

Keep both translations together in lib/i18n.ts or, for the brand guide, lib/brand.ts. Use complete translated sentences and translate
accessible labels too. Language links show the destination language in its own language.
Test the longer Portuguese headings and footer at 320px. The HTML lang is set statically
by each root layout, not changed after hydration.

## Ponto justo

The five letters are custom outlines. Preserve the spacing and equal diameter of the two dots. The symbol has a curved cutout at the lower terminal of the c. Keep the channel open, including in single-color artwork. Use Allo Friendly for supporting copy at 400 and headings at 720.

The dot follows the background: `#3A50CA` on light and `#9EAEFF` on ultramarine or dark. The rule covers every full-color wordmark, symbol, lockup, avatar, app icon and favicon. The icon, avatar and favicon sit on an ultramarine gradient from `#465BDA` to `#3347BF`, or from `#1F2A70` to `#121940` in the dark version. Use `#1B1B1B` lettering on `#F7F7F5` and `#F7F7F5` lettering on `#121212`. Dark interface accents also use `#9EAEFF`. Keep the black and white masters monochrome. Show the complete wordmark in the site header and footer. Use the standalone mark for profiles and small square surfaces. Preserve the backgrounds of each specimen regardless of the site theme.

The footer links to `/marca/` and `/en/brand/`. Keep the construction diagram aligned with `cursi-symbol-light.svg`. The five color codes can be copied directly. Download links work on the static export without JavaScript.

Edit the SVG masters in `public/brand/` and run `npm run brand:generate`. The micro master provides extra separation at 16 and 32 px. Favicons up to 128 px have transparent corners. Apple, PWA and 1024 px icons stay square for platform masking. The generator also builds the ZIP, both pairs of 1200 × 630 social images and the hashed media used in metadata. Keep the ICO and Apple touch paths stable.

## Product order

Use Linha, Lirumo, Luneta and Lasso RI in the hero, showcases, brand guide, sharing images and structured data. Follow the order and stages in `site.apps`. Avoid percentages and progress animations. Preserve readable contrast and a keyboard path to each product site.
