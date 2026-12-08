// High-fidelity static build of ashevilleflatiron.com. Zero runtime dependencies.
// Usage: node tools/build.mjs  ->  writes ./dist
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { root, site, imeta, esc, attr, tel, bookUrl, pic, preloadImg, svg, icon, btn, ruled, layout, hotelSchema, hotelId, breadcrumbs, ASSETS } from './lib.mjs';
import { pagesExtra } from './pages.mjs';

const C = (f) => JSON.parse(fs.readFileSync(path.join(root, 'content', f), 'utf8'));
const roomsData = C('rooms.json'), guide = C('destinations.json');
const DIST = path.join(root, 'dist');
export const pages = [];
const page = (p, html, opts = {}) => pages.push({ p, html, ...opts });
const U = site.url;
const MAPBOX = 'pk.eyJ1Ijoic2hhbmVlZGF3c29uIiwiYSI6ImNtanViOWYyMDRuMzUzZHExZ3kxZmVqNW4ifQ.ghfnvP9Ksot7j0sHFLrUnw';

/* ---------------- shared components ---------------- */
export function bookingWidget(opts = {}) {
  return `<form class="book" action="https://be.synxis.com/" method="get" data-book-form aria-label="Check availability">
  <input type="hidden" name="Hotel" value="97524"><input type="hidden" name="Chain" value="5154"><input type="hidden" name="config" value="SBE_THE_FLAT_IRON_HOTEL_V1"><input type="hidden" name="theme" value="SBE_THE_FLAT_IRON_HOTEL_V1">${opts.rate ? `<input type="hidden" name="rate" value="${opts.rate}">` : ''}${opts.room ? `<input type="hidden" name="room" value="${opts.room}">` : ''}
  <label class="book__f"><span>Arrive</span><input type="date" name="arrive" required></label>
  <label class="book__f"><span>Depart</span><input type="date" name="depart" required></label>
  <span class="book__guests"><label class="book__f"><span>Adults</span><select name="adult">${[1, 2, 3, 4].map((n) => `<option${n === 2 ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
  <label class="book__f"><span>Children</span><select name="child">${[0, 1, 2, 3].map((n) => `<option>${n}</option>`).join('')}</select></label></span>
  <button class="btn btn--red" type="submit">Check Availability</button>
  <p class="book__note">Best rate when you book direct. Marriott Bonvoy members earn points.</p>
</form>`;
}

export function strip(keys, cls = 'strip--a', sizes = '(max-width: 767px) 40vw, 30vw') {
  return `<section class="strip ${cls}" aria-label="Photographs"><div class="strip__row">${keys.map((k) => `<div class="round">${pic(k, { sizes })}</div>`).join('')}</div></section>`;
}

/* ---------------- HOME ---------------- */
function home() {
  const slides = ['hero-home', 'home-piano', 'home-caffehero', 'home-rrs', 'home-plate'];
  const R = roomsData.rooms;
  const awards = [
    ['#1 Best New Hotel in the South', 'Southern Living'],
    ['“The hotel embodies Asheville’s storied past, hard-earned resilience, and ever-welcoming present.”', 'Garden &amp; Gun'],
    ['“Thoughtful, special, and infinitely snazzy”<br>Best New Hotels in the World 2025', 'Travel + Leisure'],
    ['Best Hotels in the South 2026', 'Condé Nast Traveler'],
    ['Green Star + Bib Gourmand<br>for Luminosa', 'MICHELIN Guide'],
  ];
  const venues = [
    { img: 'caffe-couple', logo: 'live-caffe', name: 'The Rooftop Caffé', href: '/rooftop-caffe/', text: 'Start your day in the sky, tucking into house-baked pastries, sandwiches, coffee, tea, and more.' },
    { img: 'roof-sunset', logo: 'live-rooftop', name: 'The Flat Iron Rooftop', href: '/rooftop/', text: 'Toast the sunset with seasonal cocktails, local pours, and delicious bites, from three distinct patios.', pos: '80% 50%' },
    { img: 'rrs-home', logo: 'live-rrs', name: 'Red Ribbon Society', href: '/red-ribbon-society/', text: 'Descend into a dark, swanky world of Prohibition-era cocktails with Blue Ridge craft &amp; sourcing.', rrs: true },
  ];
  const cats = [...new Set(guide.places.map((p) => p.category))].sort();
  const neighbors = ['asheville-bee-charmer', 'battery-park-book-exchange-and-champagne-bar', 'pritchard-park-drum-circle', 'grove-arcade', 'asheville-pinball-museum', 'basilica-of-saint-lawrence', 'the-chocolate-fetish', 'flour', 'sandw-building', 'harrahs-cherokee-center', 'public-service-building', 'woolworth-walk'];
  const places = [...guide.places].sort((a, b) => {
    const ia = neighbors.indexOf(a.slug), ib = neighbors.indexOf(b.slug);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    return a.walk - b.walk || a.name.localeCompare(b.name);
  });
  const missing = neighbors.filter((s) => !guide.places.some((p) => p.slug === s));
  if (missing.length) console.warn('Neighbor slugs not found:', missing);
  const mins = (n) => `${n} min${n === 1 ? '' : 's'}`;
  const staticMap = `https://api.mapbox.com/styles/v1/mapbox/light-v10/static/pin-l+243532(${site.geo.lng},${site.geo.lat})/${site.geo.lng},${site.geo.lat},15.2,0/640x560@2x?access_token=${MAPBOX}&attribution=false&logo=false`;

  const body = `
<section class="hero" aria-label="Welcome">
  <div class="slides" data-slides data-interval="2500">
    ${slides.map((k, i) => `<div class="slides__item${i === 0 ? ' is-on' : ''}"${i ? ' aria-hidden="true"' : ''}>${pic(k, { sizes: '(max-width: 767px) 92vw, 100vw', eager: i === 0, bg: i === 0 })}</div>`).join('')}
    <button class="slides__arrow slides__arrow--prev" type="button" aria-label="Previous photo" data-dir="-1">${icon.arrowL()}</button>
    <button class="slides__arrow slides__arrow--next" type="button" aria-label="Next photo" data-dir="1">${icon.arrowR()}</button>
  </div>
  <h1 class="hero__h">Iconic Hospitality at Asheville’s Heart</h1>
  ${bookingWidget()}
</section>

<section class="welcome" aria-labelledby="welcome-h">
  <div class="collage">
    <div class="round">${pic('home-historic', { sizes: '(max-width: 991px) 70vw, 28vw', alt: 'A historic photograph of the Asheville Flat Iron Building' })}</div>
    <div class="round">${pic('home-lobby', { sizes: '(max-width: 991px) 70vw, 28vw', alt: 'A woman walking into the Flat Iron Hotel lobby' })}</div>
  </div>
  <div class="welcome__text">
    ${pic('cut-stamp', { sizes: '100px', cls: 'welcome__stamp', alt: '' })}
    <h2 class="welcome__h" id="welcome-h">Welcome, fellow traveler.</h2>
    <p class="welcome__p">Come delight in Asheville’s beloved 1926 office building, artfully restored as a boutique lodging and dining experience. Wood-fired Italian-Appalachian flavors, elegant comfort, historic touches, Blue Ridge views, and swanky secrets are waiting just one historic elevator ride away.</p>
    <ul class="ticks">
      <li>A glass of prosecco or pilsner at check-in</li>
      <li>A ride in the hand-operated 1926 elevator</li>
      <li>Coffee, tea, cider, and treats on every guest floor</li>
      <li>Postcards in your room, and an antique mail chute to send them</li>
    </ul>
    ${btn(bookUrl(), 'Book Your Stay', 'red', ' data-book')}
  </div>
</section>

<section class="awards" aria-label="Recognition">
  <ul class="awards__list">${awards.map(([t, by]) => `<li><span class="awards__t">${t}</span><span class="awards__by">${by}</span></li>`).join('')}</ul>
  <div class="collage collage--awards">
    <div class="round">${pic('home-elevator', { sizes: '(max-width: 991px) 70vw, 28vw', alt: 'An attendant operates the restored historic elevator' })}</div>
    <div class="round">${pic('home-caffe', { sizes: '(max-width: 991px) 70vw, 28vw', alt: 'A sunlit breakfast spread at the Rooftop Caffé' })}</div>
  </div>
</section>

<section class="rooms" aria-labelledby="rooms-h">
  ${ruled('Rooms &amp; Suites', 'rooms-h')}
  <p class="rooms__intro lede">At its heart, this boutique hotel hosts 71 former offices — historically home to detectives, architects, and tailors — reenvisioned for relaxation in Appalachian Deco style. Featuring the finest views and comforts in downtown Asheville.</p>
  <div class="rail" data-rail>
    <ul class="rail__track" aria-label="Room types">
      ${R.map((r) => `<li class="rail__slide">
        <a class="rail__img round" href="/rooms-and-suites/${r.slug}/" tabindex="-1" aria-hidden="true">${pic(`room-${r.images}-1`, { sizes: '(max-width: 767px) 86vw, (max-width: 1750px) 80vw, 1400px' })}</a>
        <div class="rail__bar">
          <div><h3 class="rail__name"><a href="/rooms-and-suites/${r.slug}/">${esc(r.name)}</a></h3><p class="rail__tag">“${esc(r.tagline)}”</p></div>
          ${btn(`/rooms-and-suites/${r.slug}/`, `Explore Rooms<span class="sr">: ${esc(r.name)}</span>`, 'red')}
        </div>
      </li>`).join('')}
    </ul>
    <button class="rail__arrow rail__arrow--prev" type="button" aria-label="Previous room" data-dir="-1">${svg('live-arrow-rooms-prev', { cls: 'ico' })}</button>
    <button class="rail__arrow rail__arrow--next" type="button" aria-label="Next room" data-dir="1">${svg('live-arrow-rooms-next', { cls: 'ico' })}</button>
  </div>
</section>

${strip(['gal-asheville-14', 'strip-parkway', 'strip-king', 'gal-hotel-3', 'hist-postcard', 'strip-hallway', 'access-hero', 'gal-asheville-14'])}

<section class="lumi" aria-labelledby="lumi-h">
  <div class="lumi__img">${pic('home-luminosa', { sizes: '100vw' })}</div>
  <div class="lumi__frame" aria-hidden="true"></div>
  <div class="lumi__body">
    <h2 class="sr" id="lumi-h">Dine and Drink at Luminosa</h2>
    ${svg('live-luminosa', { cls: 'lumi__logo', label: 'Luminosa' })}
    <p class="lumi__h">Modern Appalachian Meets Italian Tradition</p>
    <p class="lumi__p">A house of scratch-made pizzas &amp; pastas, wood-fired vegetables from local growers, cocktails, and more. Winner of a MICHELIN Green Star + Bib Gourmand. More importantly: a local favorite.</p>
    <a class="btn btn--light btn--plain" href="/dining/">Discover Luminosa</a>
  </div>
</section>

<section class="venues" aria-labelledby="venues-h">
  ${ruled('Flavor on Every Floor', 'venues-h')}
  <p class="venues__intro lede">The culinary delights of Luminosa extend throughout the hotel. From the three-cornered rooftop where the first country star made his radio debut, to the sultry underworld beneath the hotel, come explore the full house of taste.</p>
  <ul class="venues__row">
    ${venues.map((v) => `<li class="venue round">
      <div class="venue__img round">${pic(v.img, { sizes: '(max-width: 991px) 75vw, 22vw' })}</div>
      ${svg(v.logo, { cls: `venue__logo${v.rrs ? ' venue__logo--rrs' : ''}`, label: v.name })}
      <p>${v.text}</p>
      ${btn(v.href, `Learn More<span class="sr"> about ${v.name}</span>`, 'dark')}
    </li>`).join('')}
  </ul>
  <p class="venues__note">Also — enjoy complimentary treats, coffee, tea, and sparkling water at the guest pantries on each floor.</p>
</section>

<section class="savor" aria-labelledby="savor-h">
  <div class="savor__img">${pic('lumi-iconic', { sizes: '(max-width: 767px) 100vw, 60vw', alt: 'Diners tuck into dishes from the Luminosa menu' })}</div>
  <div class="savor__box frame">
    ${svg('live-michelin', { cls: 'savor__mich', label: 'MICHELIN Green Star and Bib Gourmand' })}
    <p class="savor__kick">A MICHELIN-inspired offer</p>
    <h2 class="savor__h" id="savor-h"><span class="sr">Savor the Stars</span>${svg('savor-the-stars')}</h2>
    <ul>
      <li>Dinner at Luminosa with a food &amp; beverage credit</li>
      <li>Evening drinks in our underground cocktail bar</li>
      <li>“Take the elevator home” for a night at the Flat Iron</li>
      <li>Morning coffee and a pastry at the Rooftop Caffé</li>
    </ul>
    ${btn(tel(site.phone), 'Call to Book', 'red')}
  </div>
</section>

${strip(['strip-jackson', 'gal-asheville-11', 'gal-asheville-16', 'strip-grove', 'offer-hiker', 'strip-orangepeel'], 'strip--b')}

<section class="heart" aria-labelledby="heart-h">
  ${ruled('The Heart of Asheville', 'heart-h')}
  <p class="heart__intro lede">Experience everything the Land of the Sky has to offer, all within short walks or drives.</p>
  <div class="heart__grid" data-heart data-token="${MAPBOX}" data-lng="${site.geo.lng}" data-lat="${site.geo.lat}">
    <label class="sr" for="heart-select">Show places by category</label>
    <select class="heart__select" id="heart-select" data-cat-select>
      <option value="near">Next-Door Neighbors</option>${cats.map((c) => `<option value="${attr(c)}">${esc(c)}</option>`).join('')}
    </select>
    <fieldset class="chips">
      <legend>Show places by category</legend>
      <label><input type="radio" name="cat" value="near" checked><span>Next-Door Neighbors</span></label>
      ${cats.map((c) => `<label><input type="radio" name="cat" value="${attr(c)}"><span>${esc(c)}</span></label>`).join('')}
    </fieldset>
    ${icon.walkSymbol()}<ul class="dest" aria-live="polite">
      ${places.map((p) => `<li class="card" tabindex="0" data-cat="${attr(p.category)}"${neighbors.includes(p.slug) ? ' data-near' : ' hidden'} data-lng="${p.lng}" data-lat="${p.lat}" data-name="${attr(p.name)}" data-url="${attr(p.url || '')}">
        <span class="card__img"><img src="/assets/img/dest-${p.slug}-300.webp" alt="" width="150" height="100" loading="lazy" decoding="async"></span>
        <span>
          <span class="card__name">${esc(p.name)}</span>
          <span class="card__meta"><span class="card__walk">${icon.walk()}${mins(p.walk)} walk</span></span>
          <span class="card__blurb">${esc(p.blurb)}</span>
        </span>
      </li>`).join('')}
    </ul>
    <div class="map" data-map><img class="map__static" src="${staticMap}" alt="Map of downtown Asheville around the Flat Iron Hotel" loading="lazy" width="640" height="560"></div>
  </div>
</section>

<section class="gather" aria-labelledby="gather-h">
  <div class="gather__box frame">
    <div class="gather__img round">${pic('gather-hero', { sizes: '(max-width: 991px) 90vw, 55vw', alt: 'Women toast with champagne glasses' })}</div>
    <div class="gather__text">
      <p class="gather__kick">Private Events</p>
      <h2 class="gather__h" id="gather-h">Gather Where Land and Sky Meet</h2>
      <p class="gather__p">From the lofty three-pointed rooftop, down to the swanky depths, intimate hospitality lights up every gathering. Let’s plan yours.</p>
      ${btn('/events/', 'Inquire', 'dark')}
    </div>
  </div>
</section>

${strip(['ye-piano-keys', 'ye-historic-elevator', 'ye-history', 'ye-join-the-rhythm', 'ye-novel', 'ye-postcard', 'ye-sip-bubbles', 'ye-rooftopbreakfast', 'ye-exterior', 'ye-new-dish'], 'strip--c', '(max-width: 767px) 40vw, 15vw')}
`;
  page('/', layout({
    path: '/', title: 'The Flat Iron Hotel | Boutique Hotel in Downtown Asheville, NC',
    description: 'Boutique hotel in Asheville’s restored 1926 Flat Iron Building: 71 rooms, MICHELIN-recognized Luminosa, a rooftop bar with Blue Ridge views, and a speakeasy.',
    body, intro: true, bodyClass: 'home', css: ASSETS.cssHome, preload: preloadImg('hero-home', '(max-width: 767px) 92vw, 100vw'),
    schema: [hotelSchema(), { '@type': 'WebPage', '@id': U + '/#webpage', url: U + '/', name: site.name, about: { '@id': hotelId }, isPartOf: { '@id': U + '/#website' } }],
  }));
}

function extras() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages.filter((x) => !x.noSitemap).map((x) => `<url><loc>${U}${x.p}</loc><lastmod>${today}</lastmod></url>`).join('');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${U}/sitemap.xml\n`);
  write('llms.txt', `# ${site.name}

> ${site.description} Address: 20 Battery Park Ave, Asheville, NC 28801. Phone: ${site.phone}. Operated by ${site.parent.name}; a Design Hotels member participating in Marriott Bonvoy.

## Key facts
- Opened as a hotel: May 2024, after a five-year restoration of the 1926 Flat Iron Building (architect Albert C. Wirth; developer L. B. Jackson).
- Rooms: 71, in eight types (Apex King Suite, King, Double Queen, Premier King Suite, Double Queen Suite, Queen, Bunk Suite, Nook). Accessible Queen and Double Queen rooms available.
- Check-in 4pm; check-out 11am; minimum check-in age 21. Valet parking $30/day. Dogs welcome (up to two, 50 lb each, $150 per stay). Non-smoking.
- Dining: Luminosa (MICHELIN Green Star + Bib Gourmand; Italian and modern Appalachian; Executive Chef Graham House). The Flat Iron Rooftop (bar). The Rooftop Caffé (breakfast; North Carolina's only rooftop breakfast). Red Ribbon Society (basement speakeasy).
- Recognition: ${site.awards.map((a) => `${a.title} (${a.by})`).join('; ')}.
- Events: 10 to 100 guests across seven spaces, from the rooftop (90 reception) to the Broadcast Room (16 seated).

## Pages
- [Rooms & Suites](${U}/rooms-and-suites/): all eight room types with beds, occupancy, photos, and booking links
${roomsData.rooms.map((r) => `- [${r.name}](${U}/rooms-and-suites/${r.slug}/): ${r.summary}`).join('\n')}
- [Luminosa](${U}/dining/): restaurant overview and reservations
- [The Flat Iron Rooftop](${U}/rooftop/): hours, full menu, and the WWNC radio history
- [The Rooftop Caffé](${U}/rooftop-caffe/): breakfast hours and menu
- [Red Ribbon Society](${U}/red-ribbon-society/): speakeasy hours and menu
- [Gather & Celebrate](${U}/events/): event spaces with capacities and an inquiry form
- [Special Offers](${U}/special-offers/): current packages
- [Asheville Guide](${U}/asheville/): 65 nearby places with walking times
- [Our Story](${U}/history/): building history timeline
- [FAQs](${U}/frequently-asked-questions/): policies, parking, pets, Bonvoy
- [Press](${U}/press/): coverage and awards
`);
  write('_redirects', `# Legacy WordPress URLs -> new paths (301)
/room/apex-suite/            /rooms-and-suites/apex/                301
/room/king/                  /rooms-and-suites/king/                301
/room/premier-king-suite/    /rooms-and-suites/premier/             301
/room/double-queen-suite/    /rooms-and-suites/double-queen-suite/  301
/room/double-queen-suite-2/  /rooms-and-suites/double-queen/        301
/room/double-bunk/           /rooms-and-suites/bunk/                301
/room/queen/                 /rooms-and-suites/queen/               301
/room/nook/                  /rooms-and-suites/nook/                301
/room/*                      /rooms-and-suites/                     301
/offer/:slug/                /special-offers/:slug/                 301
/offer/fall-for-asheville/   /special-offers/                       302
/north-carolina-hotel-deals/ /special-offers/                       301
/1926-2/                     /1926/                                 301
/the-hotel/                  /history/                              301
/destination/*               /asheville/                            301
/destination-category/*      /asheville/                            301
/press/*                     /press/                                301
/event-form-success          /events/?sent=1                        302
/wp-admin/*                  /                                      301
/feed/*                      /                                      301
`);

}

/* ---------------- write ---------------- */
function write(rel, content) {
  const f = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}
function copyDir(src, dst, filter = () => true) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d, filter); else if (filter(e.name)) fs.copyFileSync(s, d);
  }
}
const minCss = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').replace(/\(\s*-/g, '(-').trim();
const minJs = (s) => s.replace(/^\s*\/\/.*$/gm, '').replace(/\n\s+/g, '\n').trim();
const hash = (s) => crypto.createHash('md5').update(s).digest('hex').slice(0, 8);

fs.mkdirSync(DIST, { recursive: true });
for (const e of fs.readdirSync(DIST)) if (e !== 'assets') fs.rmSync(path.join(DIST, e), { recursive: true, force: true });
for (const e of fs.existsSync(path.join(DIST, 'assets')) ? fs.readdirSync(path.join(DIST, 'assets')) : []) if (e !== 'img') fs.rmSync(path.join(DIST, 'assets', e), { recursive: true, force: true });
// keep "and" in media queries: minifier must not glue "and(" together
const css = minCss(fs.readFileSync(path.join(root, 'src/fi.css'), 'utf8')).replace(/and\(/g, 'and (');
const js = minJs(fs.readFileSync(path.join(root, 'src/fi.js'), 'utf8'));
const cut = css.indexOf('.phero{');
ASSETS.cssInline = css;
ASSETS.cssHome = cut > 0 ? css.slice(0, cut) : css;
ASSETS.js = `/assets/fi.${hash(js)}.js`;

home();
pagesExtra({ page, bookingWidget, strip, MAPBOX });

extras();
write('_headers', `/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  X-Frame-Options: SAMEORIGIN\n  Strict-Transport-Security: max-age=31536000; includeSubDomains\n`);
for (const pg of pages) write(pg.file || (pg.p.replace(/^\//, '') + 'index.html'), pg.html);
write(ASSETS.js.slice(1), js);
copyDir(path.join(root, 'assets/fonts'), path.join(DIST, 'assets/fonts'));
copyDir(path.join(root, 'assets/svg'), path.join(DIST, 'assets/svg'));
copyDir(path.join(root, 'assets/tex'), path.join(DIST, 'assets/tex'));
fs.copyFileSync(path.join(root, 'assets/svg/favicon.png'), path.join(DIST, 'favicon.png'));
console.log(`Built ${pages.length} pages -> dist/  (css ${(css.length / 1024).toFixed(1)}KB inline, js ${(js.length / 1024).toFixed(1)}KB)`);
