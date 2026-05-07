# JetSMART CL — Design Tokens

## Brand colors (extracted from getComputedStyle across ~1500 sampled elements)

| Token | Value | Usage |
| --- | --- | --- |
| `jetsmart-navy` | `rgb(27, 54, 93)` `#1B365D` | Headings, primary text, primary buttons, footer columns |
| `jetsmart-navy-deep` | `rgb(21, 62, 105)` `#153E69` | Outlined-pill text variants |
| `jetsmart-navy-light` | `rgb(32, 64, 113)` `#204071` | Subnav / hover states |
| `jetsmart-cyan` | `rgb(0, 174, 199)` `#00AEC7` | Primary CTAs (Suscribirme, Ver más, login pill on dark bg), accent icons |
| `jetsmart-red` | `rgb(166, 39, 51)` `#A62733` | "Compra AQUÍ" hero CTA, alert highlights |
| `jetsmart-red-bright` | `rgb(178, 41, 46)` `#B2292E` | Alternate red on banners |
| `jetsmart-orange` | `rgb(255, 164, 0)` `#FFA400` | "Nueva membresía" badges, attention markers |
| `jetsmart-sky` | `rgb(240, 243, 247)` `#F0F3F7` | Section / card backgrounds |
| `jetsmart-mist` | `rgb(247, 247, 247)` `#F7F7F7` | Form panel background |
| `jetsmart-rule` | `rgb(193, 193, 193)` `#C1C1C1` | Borders, separators |
| `jetsmart-muted` | `rgb(99, 99, 99)` `#636363` | Body copy on light bg |
| `jetsmart-muted-2` | `rgb(68, 68, 68)` `#444444` | Secondary text |
| `jetsmart-muted-3` | `rgb(161, 161, 161)` `#A1A1A1` | Placeholder / hint text |
| white | `#FFFFFF` | Cards, header bg, button text on dark |
| black | `#000000` | Default text fallback |

## Typography

- **Family:** Lato (300 / 400 / 700 / 900, italic available). Some banner headings (Travel Up "ALL YOU CAN FLY" treatment) use display fonts but those come baked into hero artwork PNGs.
- **Body size:** 16px / 1.5 line-height.
- **Common ramps:** 12, 13, 14, 16 (body), 18, 20, then jumping to 28-32 for section headings, 40-48 for hero / banner display copy.
- **Common weights:** 400 / 700 / 900.

## Spacing & rhythm

- Base scale 4 / 8 / 12 / 16 / 24 / 32 / 48.
- Container max-width: ~1400px, page padding 16px mobile / 32-48px desktop.
- Section vertical rhythm: ~48-64px between major bands, with promo banners ranging 200-400px tall.

## Shape & elevation

- Border radius: 4px on inputs, 8-12px on cards, 24px / 32px / 9999px on pill buttons (cyan/red CTAs are pill-shaped).
- Subtle 1px `#C1C1C1` borders. Drop shadows are minimal — `0 2px 8px rgba(0,0,0,0.06)` on the booking widget and shortcut tiles.

## Motion

- Transitions on hover ~180ms ease for buttons.
- Hero carousel auto-advances (interval ~6-8s) and supports manual L/R arrows. We will reproduce as a static slide (single visible slide) plus dummy arrows.
- Floating chat bubble has a subtle bounce and breathing animation; we render it static.

## Iconography

- Cyan filled icons in FAQ headings (clipboard, paw, ticket).
- Outlined iconography (24px) in shortcuts and footer.
- Social icons in footer: Twitter/X, Facebook, YouTube, Instagram, LinkedIn — flat blue (#1B365D-ish navy).
