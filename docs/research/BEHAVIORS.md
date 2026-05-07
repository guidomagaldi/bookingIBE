# JetSMART CL — Interaction Behaviors

## Header (`ac-header`)

- **Sticky:** the header is fixed at the top through scroll. No size change at scroll thresholds (no shrinking on scroll detected at desktop).
- **Nav menus:** "Ofertas / Destinos", "Mi Reserva", "Beneficios JetSMART", "Información para tu viaje" each have caret-down. They open a wide hover/focus dropdown — we render the closed state and let dropdowns be visual-only chevrons.
- **Country selector:** "Chile" with flag and chevron — opens country list. Static for clone.
- **Iniciar Sesión:** dark navy pill with arrow icon. Cart shows 0 badge.

## Topbar (`#topbar`)

- Static alert ribbon. Soft pink/red bg. "AQUÍ" right-aligned button, cream/white pill with red text.

## Hero / Carousel (`#carousel`)

- Auto-advancing slides with manual L/R arrows. We reproduce a single static slide (the live one we captured). Arrows are visible but non-functional.
- The composition layers: full-bleed background image (Star Wars themed) + offer-card PNG overlay (top-right) showing "HASTA 40% DTO. EN VUELOS NACIONALES / 35% DTO. EN VUELOS INTERNACIONALES" + promo code MAY4 + CTA.
- Important: we will substitute the Star Wars artwork (copyrighted 3rd-party IP) with a generic JetSMART promotional fallback to avoid IP issues. The actual offer-card and promo copy is JetSMART's own.

## Booking widget

- Tabs at top edge of widget: "Vuelos" (active, yellow underline), "Administra tu vuelo", "Check-in", "Estado del vuelo".
- Product chips below: "Vuelos" (active cyan pill), "Hoteles", "Traslado".
- Trip-type radios: "Solo ida" / "Ida y vuelta" (default Ida y vuelta).
- 5 form inputs (Origen, Destino, Fecha de ida, Fecha de vuelta, Pasajeros). Visual only — placeholder text + chevron.
- Bottom: "Buscar Vuelos" red CTA.

## Highlights

- Travel Up banner: dark navy bg, capybara mascot illustration (left), Travel UP wordmark, partner logos row (BCI / MACH BANK / Lider Bci), benefits copy with 100% cashback message, two outlined white pills "Saca tu tarjeta MACHBANK" / "Saca tu tarjeta BCI" with chevron.
- All You Can Fly banner: split layout, dark/cyan gradient bg, ALL YOU CAN FLY wordmark, "Suscribirme" cyan CTA (pill).
- Lower 2-up: "Encuentra tu Destino Favorito" + "Explora nuestros Beneficios" cards, each with photo + button.

## Shortcuts (`#shortcuts`)

- Row of 4 white tiles with thin grey rule, icon left + label + chevron right. Hover: subtle bg tint.

## Alianzas (`#alianzas`)

- Big section header with tiny cyan globe icon. 3 cards in a row, each: full-bleed image header + title bold + description + "Ver más >" cyan link.

## FAQs (`#faqs`)

- 3 columns. Each: cyan filled icon (clipboard / paw / ticket), uppercase title (#1B365D), 2-3 line description, underlined link.
- Bottom: centered "Ver más ▼" toggle.

## Newsletter (`#register`)

- Dark navy band, megaphone icon left, headline next to it, big rounded white email input, cyan SUSCRÍBETE pill on the right with chevron, small "Política de Privacidad" white text underneath the input.

## Footer (`#footer`)

- Row A: "Medios de pago" left (8 partner logos), "Síguenos en" right (5 social icons).
- Row B: 4 link columns + horizontal divider, ending each list with italic "Ver más" link.
- Bottom strip: copyright left, certifications + faded logo right.

## Floating chatbot

- Penguin mascot in lower-right corner with speech bubble "¿Tienes alguna duda? 🙂". Render static.

## Responsive

- At ≤1024 the header collapses to a hamburger drawer, the booking widget stacks vertically, FAQs and Alianzas become 1-column. We will implement single-breakpoint responsive (md:) since the original's full responsive behavior is not in scope.
