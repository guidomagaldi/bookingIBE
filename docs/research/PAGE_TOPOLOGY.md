# JetSMART CL — Page Topology (Desktop 1440px)

URL: https://jetsmart.com/cl/es/
Lang: es-cl
Total page height (logged out): ~3293px
Theme color: #0a396d
OG title: "JetSMART – Vuela SMART, Vuela a tu manera"

## Section ladder (top → bottom)

1. **`<ac-header>`** — Sticky top bar, white bg, ~88px tall on desktop. JetSMART logo (left), 4 nav menus + buttons cluster on right.
2. **`#topbar`** — Alert ribbon, ~48px, light pink bg, "Nuestro Contact Center presenta alto flujo de llamadas..." + "AQUÍ" pill button.
3. **`#carousel`** — Hero carousel (692px). Full-bleed bg image + offer card overlay (40% / 35% promo, MAY4 code). Left/right arrows. Booking widget overlaps the bottom of the carousel.
4. **Booking widget** (anchored to bottom of carousel, ~80px below): primary tabs (Vuelos / Administra tu vuelo / Check-in / Estado del vuelo), product chips (Vuelos / Hoteles / Traslado), trip-type radios (Solo ida / Ida y vuelta), 5 form fields (Origen, Destino, Fecha de ida, Fecha de vuelta, Pasajeros), "Buscar" CTA.
5. **`#highlights`** (806px) — Stack of promo banners:
   - Travel UP / capybara mascot + BCI / MACH / Lider Bci alliance, 100% cashback messaging, MACH BANK / BCI card CTAs (rounded white pills).
   - All You Can Fly membership banner (beach photo right + "ALL YOU CAN FLY" cyan CTA).
   - 2-up cards: "Encuentra tu Destino Favorito" + "Explora nuestros Beneficios" (BancoEstado partner).
6. **`#shortcuts`** (130px) — Row of 4 outlined tiles: Grupos, JetSMART 50, Entretención, Quiénes Somos. Each: round icon + label + chevron right, light grey rule between tiles.
7. **`#alianzas`** (494px) — "Explora más con la alianza JetSMART y American Airlines" header + 3 cards: Descubre nuestra alianza, Acumulación de millas, Canje de millas. Each card: image header + title + description + cyan "Ver más >" link.
8. **`#faqs`** (475px) — 3 columns of cyan icons + uppercase headings: HAZ TU CHECK IN, CÓMO LLEVAR TU MASCOTA A BORDO, RECIBE TU TARJETA DE EMBARQUE. Each: description + "¿Qué es...?" link. Bottom: "Ver más ▼" expand toggle.
9. **`#register`** (155px) — Newsletter band with dark navy bg, megaphone icon + "¡Sé el primero en conocer nuestros descuentos!" + email input + "SUSCRÍBETE" cyan pill + "Política de Privacidad" link.
10. **`#footer`** (404px) — Two rows:
    - Row A: "Medios de pago" logos (Webpay, Red Compra, Visa, Mastercard, Magna, Diners Club, Amex, Mercado Pago) + "Síguenos en" social icons (Twitter/X, Facebook, YouTube, Instagram, LinkedIn).
    - Row B: 4 link columns (JetSMART / ¿Necesitas Ayuda? / Transparencia / Trabaja con nosotros) — each ending in "Ver más" italic link except the last.
    - Footer bar: "© 2026 JetSMART Chile" left, certifications + AAdvantage badge + faded JetSMART logo right.
11. **Floating chatbot** (bottom-right, sticky overlay) — Penguin mascot + "¿Tienes alguna duda? 🙂" speech bubble.

## Skipped IDs

- `#contador` — height 0 (hidden / analytics widget)
- `#destinos` — height 0 (rendered empty in current state)
- `#popup` — height 0 (modal trigger, not visible)

## Custom elements present

`ac-header`, `ac-pcra-login-info-modal`, `loader`, plus a `botonic` chat widget root.

## Render stack notes

- Site uses Angular-style web components (Sitecore + custom elements) and several Sitecore-managed assets coming from `assets-us-01.kc-usercontent.com` (Kontent.ai CDN).
- 17 stylesheets, including `RT_grid`, `RT_style`, plus a Maven Pro Google Font (used in some headings on certain banners). Body is Lato.
- Booking widget is dynamic; we will reproduce the visual structure only (no live API).
