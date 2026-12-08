# The Flat Iron Hotel: high-fidelity rebuild (Phase 2)

A static rebuild of ashevilleflatiron.com that keeps Shane's live Bricks design (desktop is the reference) and removes WordPress, Bricks, Splide, the AJAX filters and jQuery-era plugins.

## Build

```
node tools/images.mjs   # optimise photos from "Website New" into dist/assets/img (AVIF + WebP, 5 widths)
node tools/build.mjs    # write all pages into dist/
node tools/serve.mjs    # local preview on http://localhost:8081 (Brotli, like Netlify)
```

Deploy: drag `dist/` onto the Netlify project, or connect the folder to Git with `netlify.toml` (publish = dist).

## What is the same as the live site
Header bar, centred wordmark, framed Book button, 1926/2026 tab, full-screen menu, hero slider, "Welcome, fellow traveler" collage, awards, rooms slider, drifting photo strips, the Luminosa band with its brass border, "Flavor on Every Floor" cards, Savor the Stars, Heart of Asheville map and filters, private events band, the red footer with the iron stamp, every venue page layout (rooftop hours and menus, the caffé, Red Ribbon Society's dark "Descend… and Delight… in" sequence), events spaces and the Tripleseat form, offers, gallery and FAQs. Colours, type scale, button shapes and spacing come from the live stylesheets.

## Kept from the first draft
- The bullets under the homepage welcome text
- The homepage booking widget (also on the rooms, room and bookable-offer pages)
- "Wrong floor" 404 page
- The $25 Nook note on the Rooftop Caffé page
- One page per room type (/rooms-and-suites/apex/ and so on), schema for every page, FAQPage schema, sitemap, llms.txt, 301 redirects from the WordPress URLs

## Mobile notes (my calls)
- **Bottom dock (Menu / Call / Book):** kept from the live site; it is the best mobile pattern on it.
- **Home hero:** photo fills about 60% of the screen; headline and a two-column booking form sit underneath, so booking is one thumb-reach away.
- **Collages:** the overlapping photo pair stays, but the text no longer gets pulled up over the photos.
- **Rooms:** swipeable rail with a peek of the next room; arrows sit on the photo edge. On the rooms page, alternating beige bands separate each room (live pattern).
- **Venue cards and occasions:** swipe with a peek of the next card.
- **Savor the Stars:** photo on top, framed card below.
- **Heart of Asheville:** live map-first layout kept: full-bleed map, category picker on top, place cards swiping along the bottom.
- **Menus:** chips become a single picker (live pattern); descriptions drop below dish names so prices never wrap.
- **Centennial intro mark:** shows on desktop first visit only, and fades in about a second. On phones it is skipped so the hero appears immediately.

## Performance
- No WordPress, jQuery, Splide or Bricks runtime. About 16 KB of JavaScript.
- Mapbox loads only when the map nears the screen; a static map image stands in before that.
- Klaviyo loads when the footer nears; GTM after the first interaction (or 4 s), and never if a visitor declines cookies or sends Global Privacy Control.
- Lighthouse (mobile): home 97 performance / 100 accessibility / 100 SEO.

## Still to swap in
- **Font:** Germaine (Red Ribbon Society headings; Storica stands in). It isn't in "Website New/Typography". To restore it, drop `germaine.woff2` into `assets/fonts/` and add an `@font-face` for it in `src/fi.css`.
- **Photos the live site uses but "Website New" doesn't have:** rooftop "patio 2-b", caffé "SED07342-2" and "Z2B5989", events "luminosa-gather" and "lb-jackson-conference-b", and the gallery "album-footer". Nearby photos stand in. Add any of them to `content/images.json` and rerun the two build commands.
- All other photos are the originals from "Website New" (66 were swapped in on Dec 8).
- **Brand colour tweak:** rooftop orange and green are a shade darker (#a84d09, #367459) so white text on them passes contrast checks.
