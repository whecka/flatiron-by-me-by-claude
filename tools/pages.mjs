// Inner pages for the high-fidelity build. Each mirrors the live Bricks page structure;
// shared pieces (page hero, gallery slider, events band, "you may enjoy" strip) are components here.
import fs from 'node:fs';
import path from 'node:path';
import { root, site, imeta, images, esc, attr, tel, bookUrl, pic, preloadImg, svg, icon, btn, ruled, layout, hotelSchema, hotelId, breadcrumbs } from './lib.mjs';

const C = (f) => JSON.parse(fs.readFileSync(path.join(root, 'content', f), 'utf8'));
const U = site.url;
let ctx;

/* ---------------- components ---------------- */
export function pageHero({ img, cut = 'cut-stamp', title, tagline, intro, alt, cutAlt = '' }) {
  return `<section class="phero">
  <div class="phero__img">${pic(img, { sizes: '90vw', eager: true, alt })}</div>
  <div class="phero__text">
    ${cut ? pic(cut, { sizes: '160px', cls: 'phero__cut', alt: cutAlt }) : ''}
    <h1 class="phero__h">${title}</h1>
    ${tagline ? `<p class="phero__tag">“${tagline}”</p>` : ''}
    <hr class="phero__rule">
    ${intro ? `<p class="phero__intro">${intro}</p>` : ''}
  </div>
</section>`;
}

/** Image slider with lightbox, as on the live rooms page. */
function gallerySlider(keys, label) {
  return `<div class="gslider" data-gslider>
  <ul class="gslider__track" aria-label="${attr(label)}">${keys.map((k, i) => `<li class="gslider__slide round"><a href="/assets/img/${k}-${imeta[k] ? imeta[k].widths.at(-1) : 960}.webp" data-lightbox="${attr(label)}" aria-label="View photo ${i + 1} of ${keys.length}">${pic(k, { sizes: '(max-width: 991px) 92vw, 45vw' })}</a></li>`).join('')}</ul>
  ${keys.length > 1 ? `<button class="gslider__arrow gslider__arrow--prev" type="button" aria-label="Previous photo" data-dir="-1">${icon.arrowL()}</button><button class="gslider__arrow gslider__arrow--next" type="button" aria-label="Next photo" data-dir="1">${icon.arrowR()}</button>` : ''}
</div>`;
}

export function eventsBand({ img, kick = 'Private Events', title, text, href = '/events/', label = 'Inquire', variant = 'dark', alt }) {
  return `<section class="eband">
  <div class="eband__box dual-frame">
    <div class="eband__img round">${pic(img, { sizes: '(max-width: 991px) 90vw, 55vw', alt })}</div>
    <div class="eband__text">
      <p class="eband__kick">${kick}</p>
      <h2 class="eband__h">${title}</h2>
      <p>${text}</p>
      ${btn(href, label, variant)}
    </div>
  </div>
</section>`;
}

export const mayEnjoy = (keys = ['ye-exterior', 'ye-new-dish', 'ye-history', 'ye-postcard', 'ye-novel', 'ye-sip-bubbles', 'ye-piano-keys', 'ye-historic-elevator', 'ye-join-the-rhythm', 'ye-rooftopbreakfast']) =>
  `<section class="strip strip--c strip--enjoy" aria-label="Photographs"><div class="strip__row">${keys.map((k) => `<div class="round">${pic(k, { sizes: '(max-width: 767px) 40vw, 16vw' })}</div>`).join('')}</div></section>`;

/* ---------------- ROOMS ---------------- */
// Live copy (Dec 2026), with occupancy corrected per Shane: Double Queen sleeps 4, Bunk Suite sleeps 8.
const roomCopy = {
  apex: { beds: 'King Bed &amp; Lounge', guests: 2, desc: 'Several floors up at Asheville’s most iconic intersection, you’ll luxuriate in the glow of an Appalachian sunrise on brilliant soft Bellino linens. To your right — the best shower of your life in a sunlit and tiled-up bathroom. To your left — the private lounge that’s really got a chaise lounge. All summed up, it’s the peak of hospitality in Asheville.' },
  king: { beds: 'King Bed', guests: 2, desc: 'Settle in for the perfect stay in the land of the sky. Where once detectives and stenographers had their desks, you’ll have a king-sized bed, land-of-the-sky artwork and furnishings, and the luxurious shower you’ll dream about every night until you return.' },
  'double-queen': { beds: '2 Queen Beds', guests: 4, desc: 'Settle in for the perfect stay in this iconic former office building. Where florists and lawyers once plied their trades, you’ll unwind in two queen-sized beds, land-of-the-sky artwork and furnishings (including a classic writing desk), and a luxurious shower to dream about every night until you return.' },
  premier: { beds: 'King Bed &amp; Lounge', guests: 2, desc: 'A gem. A complete one-off. The most expansive and residential suite in the building. A posh living room of your own, anchored by a discreet pullout bed with a kingly view of downtown Asheville. A king-sized bed and a bathroom that send weariness packing. The sense, rather quickly sensed, that you’ve really made it.' },
  'double-queen-suite': { beds: '2 Queen Beds &amp; Lounge', guests: 4, desc: 'There’s room for every soul to stretch in the Double Queen Suite. Unbutton and unwind with a sweet private lounge, bathrooms with a downtown view, and two cozy queen beds in a fully reimagined former office space.' },
  queen: { beds: 'Queen Bed', guests: 2, desc: 'Up to two can tango in this sweet downtown retreat. Savor the full Flat Iron experience, with all the amenities, custom artwork, and stress-melting shower pressure, before winding down in a cozy queen-sized bed.' },
  bunk: { beds: '4 Double Beds &amp; Lounge', guests: 8, desc: 'One unforgettable Asheville party, coming right up. Past the private lounge (of course there’s one) and the bathroom with city views (ditto), this corner suite is furnished with two handcrafted decks of two full-sized beds each — for your family or group’s delight. As they say — in Buncombe County, bunk ’em. (They sure ought to say that.)' },
  nook: { beds: 'Double Bed', guests: 2, desc: 'Wonder awaits the one who nabs this pocket room. Experience the same full set of amenities as any other room, plus the Nook-exclusive joys of free parking and a $25 credit for food and drinks across all our outlets. All this, surrounding a wood-framed, full-sized bed for up to two. Pairs perfectly with a day of adventuring, if you ask us.' },
};
const amenities = ['Beverage station with coffee, tea, &amp; still/sparkling water', 'Complimentary Wi-Fi', 'Luxurious shower pressure', 'Organic Italian bath products', 'Daily housekeeping', 'Souvenir postcards', '43-inch HD TV', 'Steamer', 'Umbrella', 'Robe &amp; slippers', 'Hairdryer', 'Minifridge'];
const roomImgs = (slug) => Object.keys(imeta).filter((k) => k.startsWith(`room-${slug}-`)).sort((a, b) => +a.split('-').pop() - +b.split('-').pop());

function roomSection(r, { detail = false } = {}) {
  const c = roomCopy[r.slug];
  const h = detail ? 'h2' : 'h2';
  return `<section class="rsec" id="${r.slug === 'premier' ? 'premier' : r.slug}" data-type="${r.type}">
  ${gallerySlider(roomImgs(r.images), `${r.name} photos`)}
  <div class="rsec__card${detail ? ' is-expanded' : ''}">
    <${h} class="rsec__name">${detail ? 'Inside the ' + esc(r.name) : `<a href="/rooms-and-suites/${r.slug}/">${esc(r.name)}</a>`}</${h}>
    <p class="rsec__beds">${c.beds}<span aria-hidden="true">|</span>${c.guests} Guests</p>
    <p class="rsec__desc">${c.desc}</p>
    <div class="rsec__amen" id="amen-${r.slug}"><ul>${amenities.map((a) => `<li>${a}</li>`).join('')}</ul></div>
    ${detail ? '' : `<button class="rsec__toggle" type="button" aria-expanded="false" aria-controls="amen-${r.slug}" data-amen>View Amenities</button>`}
    <div class="rsec__btns">
      ${btn(bookUrl({ room: r.code }), `Book<span class="sr"> the ${esc(r.name)}</span>`, 'red', ' data-book')}
      ${r.accessibleCode ? btn(bookUrl({ room: r.accessibleCode }), `Book Accessible<span class="sr"> ${esc(r.name)}</span>`, 'dark') : ''}
    </div>
  </div>
</section>`;
}

function rooms() {
  const data = C('rooms.json');
  const R = data.rooms;
  const body = `
${pageHero({ img: 'rooms-hero', title: 'Rooms and Suites', tagline: 'A Stay in the Sky', intro: 'Seventy-one antique offices, once home to dancers, detectives, and tailors, now fitted with the finest furnishings and amenities in Asheville. Settle into a luxurious stay where land meets sky.' })}
<section class="rfilter">
  <fieldset class="rfilter__box dual-frame">
    <legend class="sr">Show</legend>
    <label><input type="radio" name="rtype" value="all" checked><span>All</span></label>
    <label><input type="radio" name="rtype" value="room"><span>Rooms</span></label>
    <label><input type="radio" name="rtype" value="suite"><span>Suites</span></label>
  </fieldset>
</section>
<div class="rlist" data-rlist>
${R.map((r) => roomSection(r)).join('\n')}
</div>
<div class="bookwrap">${ctx.bookingWidget()}</div>
${mayEnjoy()}
${eventsBand({ img: 'strip-king', title: 'Seize the Day, Spend the Night', text: 'We would be delighted to help you plan your group’s stay — whether for a retreat, a celebration, or a good old-fashioned reunion.', alt: 'Details of the King room, including the TV and bed' })}`;
  ctx.page('/rooms-and-suites/', layout({
    path: '/rooms-and-suites/', title: 'Rooms & Suites | Boutique Hotel Rooms in Downtown Asheville',
    description: '71 rooms and suites in Asheville’s 1926 Flat Iron Building: King, Queen, Double Queen, the Apex and Premier suites, a Bunk Suite for groups, and the Nook.',
    body, ogImage: 'rooms-hero', preload: preloadImg('rooms-hero', '90vw'),
    schema: [breadcrumbs([['Home', '/'], ['Rooms & Suites', '/rooms-and-suites/']]), { '@type': 'ItemList', name: 'Rooms and suites at the Flat Iron Hotel', itemListElement: R.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: `${U}/rooms-and-suites/${r.slug}/`, name: r.name })) }],
  }));

  // Room detail pages (addition: one indexable URL per room type)
  R.forEach((r, idx) => {
    const imgs = roomImgs(r.images);
    const c = roomCopy[r.slug];
    const others = R.filter((x) => x.slug !== r.slug);
    const body = `
${pageHero({ img: imgs[0], title: esc(r.name), tagline: esc(r.tagline), intro: `${c.beds} · Up to ${c.guests} guests`, alt: `The ${r.name} at the Flat Iron Hotel` })}
<div class="rlist rlist--one">${roomSection(r, { detail: true })}</div>
<div class="bookwrap">${ctx.bookingWidget({ room: r.code })}</div>
<section class="rmore" aria-labelledby="rmore-h">
  ${ruled('More Rooms &amp; Suites', 'rmore-h')}
  <ul class="rmore__list">${others.map((o) => `<li><a href="/rooms-and-suites/${o.slug}/"><span class="round">${pic(`room-${o.images}-1`, { sizes: '(max-width: 767px) 60vw, 22vw' })}</span><span class="rmore__name">${esc(o.name)}</span><span class="rmore__tag">“${esc(o.tagline)}”</span></a></li>`).join('')}</ul>
</section>
${eventsBand({ img: 'strip-king', title: 'Seize the Day, Spend the Night', text: 'We would be delighted to help you plan your group’s stay — whether for a retreat, a celebration, or a good old-fashioned reunion.', alt: 'Details of the King room, including the TV and bed' })}`;
    ctx.page(`/rooms-and-suites/${r.slug}/`, layout({
      path: `/rooms-and-suites/${r.slug}/`, title: `${r.name} | Rooms & Suites`,
      description: `${r.name} at the Flat Iron Hotel in downtown Asheville: ${c.beds.replace('&amp;', 'and').toLowerCase()}, up to ${c.guests} guests. ${r.summary}`,
      body, ogImage: imgs[0], bookOpts: { room: r.code }, preload: preloadImg(imgs[0], '90vw'),
      schema: [breadcrumbs([['Home', '/'], ['Rooms & Suites', '/rooms-and-suites/'], [r.name, `/rooms-and-suites/${r.slug}/`]]),
        { '@type': r.type === 'suite' ? 'Suite' : 'HotelRoom', name: r.name, description: c.desc, url: `${U}/rooms-and-suites/${r.slug}/`, image: imgs.slice(0, 3).map((k) => `${U}/assets/img/${k}-960.webp`), occupancy: { '@type': 'QuantitativeValue', maxValue: c.guests }, bed: c.beds.replace('&amp;', 'and'), amenityFeature: amenities.map((n) => ({ '@type': 'LocationFeatureSpecification', name: n.replace('&amp;', 'and'), value: true })), containedInPlace: { '@id': hotelId } }],
    }));
  });
}


/* ---------------- VENUES ---------------- */
const venues = C('venues.json');
const menus = C('menus.json');
const DAY = { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' };
function venueSchema(v, id, extra = {}) {
  const spec = (v.hoursSpec || []).map((r) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: r.slice(0, -2).map((d) => DAY[d]), opens: r.at(-2), closes: r.at(-1) }));
  return { '@type': v.schemaType, '@id': `${U}/${v.slug}/#${id}`, name: v.name, description: v.lede, url: `${U}/${v.slug}/`, telephone: '+1-' + (v.phone || site.phone), address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: 'Asheville', addressRegion: 'NC', postalCode: '28801', addressCountry: 'US' }, geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng }, containedInPlace: { '@id': hotelId }, ...(spec.length ? { openingHoursSpecification: spec } : {}), ...(v.menu ? { hasMenu: `${U}/${v.slug}/#menu` } : {}), ...extra };
}
const hoursTable = (rows, cls = '') => `<table class="hours ${cls}"><tbody>${rows.map(([d, t]) => `<tr><td>${esc(d)}</td><td>${esc(t)}</td></tr>`).join('')}</tbody></table>`;

/** Menu with category chips (desktop), a picker (phone) and a scrolling list, as on the live venue pages. */
function menuBlock(key, { title = 'Menu', cls = '' } = {}) {
  const m = menus[key];
  return `<div class="vmenu ${cls}" data-menu>
  <h2 class="vmenu__h">${title}</h2>
  <label class="sr" for="mcat-${key}">Menu section</label>
  <select class="vmenu__select" id="mcat-${key}" data-menu-select><option value="all">All</option>${m.map((s) => `<option>${esc(s.name)}</option>`).join('')}</select>
  <fieldset class="vmenu__chips dual-frame"><legend class="sr">Menu section</legend>
    <label><input type="radio" name="m-${key}" value="all" checked><span>All</span></label>${m.map((s) => `<label><input type="radio" name="m-${key}" value="${attr(s.name)}"><span>${esc(s.name)}</span></label>`).join('')}
  </fieldset>
  <div class="vmenu__list" tabindex="0" aria-label="${attr(title)}">
    ${m.map((s) => `<section data-cat="${attr(s.name)}"><h3 class="vmenu__cat">${esc(s.name)}</h3>${s.items.map(([n, d, pr]) => `<div class="vmenu__item"><p><span class="vmenu__name">${esc(n)}</span>${d ? `<span class="vmenu__desc">${esc(d)}</span>` : ''}</p><span class="vmenu__price">${pr ?? ''}</span></div>`).join('')}</section>`).join('')}
  </div>
  ${key === 'rrs' && menus.notes && menus.notes.rrs ? `<p class="vmenu__note">${esc(menus.notes.rrs)}</p>` : ''}
</div>`;
}

function venueHero({ img, logo, name, alt }) {
  return `<section class="vhero">
  <h1 class="sr">${name}</h1>
  ${pic(img, { sizes: '100vw', eager: true, alt })}
  ${svg(logo, { cls: 'vhero__logo', label: name })}
</section>`;
}

function dining() {
  const v = venues.luminosa;
  const q = (t, logo = '', tone = 'plain') => `<blockquote class="mq mq--${tone}"><p>${t}</p>${logo}</blockquote>`;
  const im = (k, alt) => pic(k, { sizes: '(max-width: 478px) 92vw, (max-width: 991px) 45vw, 460px', alt });
  const items = [
    im('lumi-spread', 'Pizza, pasta, and vegetable dishes from the Luminosa menu'),
    `<div class="mcard">${q('“Executive Chef Graham House and his team strive for zero-waste, butchering whole cows in-house, and sourcing from local farmers’ markets. Theirs is a crowd-pleasing menu of wood-fired pizza (perhaps topped with lemon, smoked mozzarella and arugula), impressive pastas (bucatini with summer squash, ricotta salata, chili breadcrumb); and hearty main items like bone-in pork chop with cherry mostarda. Basil poundcake with grilled peaches and honey caramel seals the deal.”', `<a class="mcard__logo" href="https://guide.michelin.com/us/en/north-carolina/asheville_2147494/restaurant/luminosa" aria-label="Read the MICHELIN Guide review">${svg('live-michelin-guide-word', { mono: true })}</a>`, 'card')}</div>`,
    `<div class="mlogo">${svg('live-michelin', { label: 'MICHELIN Green Star and Bib Gourmand' })}</div>`,
    `<div class="mpair">${im('lumi-server', 'A server at Luminosa')}${q('“This space is beautiful and nestled in downtown Asheville. The entire staff was incredibly kind and attentive.”')}</div>`,
    `<div class="mpair">${im('lumi-dough', 'A chef at Luminosa tossing pizza dough')}${q('“This is a gem that focuses on locally sourced ingredients that anyone in Asheville or traveling through should not miss.”')}</div>`,
    im('lumi-kitchen', 'The kitchen at Luminosa'),
    im('lumi-green-pasta', 'A green pasta dish from the Luminosa menu'),
    `<div class="mcard">${q('“The restaurant blends Appalachian ingredients and ingenuity with Italian-American grit and flavor profiles, harnessing an intrepid hybrid of culture and cuisine that is simultaneously inspiring and absolutely delicious.”', `<span class="mcard__pub">${svg('live-dining-pub1', { mono: true })}</span>`, 'card')}</div>`,
    `<div class="mpair">${im('lumi-rutabaga', 'A bowl of roasted rutabaga with herbs at Luminosa')}${q('“Luminosa is hands-down one of the best dining experiences I’ve had in Asheville.”')}</div>`,
    im('lumi-graham-plating', 'Chef Graham House plating a dish at Luminosa'),
    `<div class="mcard mcard--list"><h2 class="mcard__h">Featuring</h2><ul>${['In-house whole animal butchery', 'Extensive wine collection', 'Signature cocktails crafted with seasonal and remnant ingredients, including zero-proof options', 'Courses prepared over a live oakwood fire', 'Family-style dining upon request', 'The finest hospitality in Asheville'].map((t) => `<li>${t}</li>`).join('')}</ul></div>`,
    `<div class="mpair">${im('lumi-host-desk', 'The host stand at the entrance to Luminosa')}${q('“The chefs beautifully blend Appalachian and Italian cuisines. Both the bone marrow tater tots and carpaccio were stunning — carpaccio was one of the best I’ve had in years.”')}</div>`,
    `<div class="mpair mpair--dish">${im('lumi-lemon-pizza', 'Cheese being grated over a lemon pizza')}<h2 class="mdish__h">Lemon Pizza</h2><p class="mdish__p">Originally created by Chef House for his wife, in homage to the lemon tree outside her childhood home.<br><em>Smoked mozzarella | Ricotta | Fennel | Basil</em></p></div>`,
    im('lumi-woodfired', 'Food cooking over the live wood fire at Luminosa'),
    `<div class="mpair">${im('lumi-guests', 'A couple having dinner at Luminosa')}${q('“Executive chef Graham House and this team have truly elevated the dining experience. Best restaurant my wife and I have ever experienced.”')}</div>`,
    `<div class="mcard">${q('“Sean and I are very veg-focused chefs; we love treating vegetables with the same care that someone treats a ribeye steak,” says House. “We’re really excited about the entire menu right now.”', `<span class="mcard__pub">${svg('live-dining-pub2', { mono: true })}</span>`, 'card')}</div>`,
    im('lumi-semifreddo', 'Semifreddo dessert at Luminosa'),
  ];
  const body = `
${pageHero({ img: 'lumi-pasta-plate', cut: 'cut-lemon', title: 'Luminosa', tagline: 'Wood-Fired Italian Tradition, the Blue Ridge Way', intro: 'Luminosa is a genre-breaking experience where wood-fired Italian recipes meet modern Appalachian foodways. A coveted reservation in Asheville.', alt: 'A triangolini dish with charred vegetables and freshly shredded cheese' })}
<div class="vbtns">
  ${btn(v.reserve, 'Book a Table', 'green')}
  <a class="btn btn--paper btn--single" href="${v.site}">Visit Site</a>
</div>
<section class="mason" aria-label="Luminosa in pictures and press"><div class="mason__cols">${items.map((x) => `<div class="mason__item">${x}</div>`).join('')}</div></section>
${eventsBand({ img: 'lumi-candlelit', kick: 'Private Events', title: 'Dine in style with the people who matter most', text: 'Private dining rooms or a full restaurant bookout are available.', variant: 'red', alt: 'A candlelit table set for dinner at Luminosa' })}`;
  ctx.page('/dining/', layout({
    path: '/dining/', title: 'Luminosa | MICHELIN Green Star Restaurant in Asheville',
    description: 'Luminosa, at the Flat Iron Hotel, pairs wood-fired Italian tradition with modern Appalachian foodways. MICHELIN Green Star and Bib Gourmand. Reserve on OpenTable.',
    body, ogImage: 'lumi-pasta-plate', preload: preloadImg('lumi-pasta-plate', '90vw'),
    schema: [breadcrumbs([['Home', '/'], ['Luminosa', '/dining/']]), venueSchema({ ...v, slug: 'dining' }, 'restaurant', { servesCuisine: v.cuisine, acceptsReservations: v.reserve, award: v.awards, sameAs: [v.site] })],
  }));
}

function rooftop() {
  const v = venues.rooftop;
  const body = `
${venueHero({ img: 'roof-interior', logo: 'live-rooftop-hero', name: 'The Flat Iron Rooftop', alt: 'The Flat Iron Rooftop bar, with banquettes and tall windows' })}
<section class="vpoem">
  <div class="vpoem__text">
    <h2 class="vpoem__h">Spirits, Song, and Sky</h2>
    <p>On the site of Asheville’s first radio station, a new tune plays.</p>
    <p>A bright cocktail; a plate of bites from Luminosa.</p>
    <p>A murmur; a knowing laugh.</p>
    <p>Birds flock from one distant roofline to another.</p>
    <p>A dozen strands of music float on the airways — rhythmic drums from the park on the left, a trumpet down by the flatiron sculpture, cherry-colored funk from the speakers.</p>
    <p>Cool glass, soft breeze, a lightly crackling firepit. Gentle bliss as Asheville sighs.</p>
  </div>
  ${pic('cut-olives', { sizes: '180px', cls: 'vpoem__cut', alt: '' })}
</section>
${ctx.strip(['roof-bunting', 'roof-wwnc', 'roof-sunset', 'roof-jimmie', 'roof-drinks', 'roof-patio2'], 'strip--v')}
<section class="vhours">
  <div class="vhours__main">
    <h2 class="vhours__h">Hours</h2>
    ${hoursTable(v.hours)}
    <p class="vaddr"><a href="${v.map}">${esc(v.where)}</a><br>Asheville, North Carolina 28801<br><a href="${tel(v.phone)}">${v.phone}</a></p>
  </div>
  <div class="vhours__img round">${pic('hist-postcard', { sizes: '(max-width: 991px) 90vw, 40vw', alt: 'A vintage postcard of the Flat Iron Building' })}</div>
</section>
<section class="vmenusec" id="menu">
  <div class="vmenusec__img">${pic('roof-towers', { sizes: '(max-width: 991px) 80vw, 40vw', alt: 'WWNC staff gathered beneath the radio towers on the Flat Iron roof' })}</div>
  ${menuBlock('rooftop')}
</section>
<section class="vpromo vpromo--caffe">
  <div class="vpromo__img round">${pic('caffe-granola', { sizes: '(max-width: 767px) 80vw, 40vw', alt: 'A spoonful of granola at the Rooftop Caffé' })}</div>
  <div class="vpromo__text">
    <p>And when the day breaks, breakfast awaits.</p>
    <a class="vpromo__logo" href="/rooftop-caffe/" aria-label="The Rooftop Caffé">${svg('live-caffe-hero')}</a>
    <a class="btn btn--orange btn--single-light" href="/rooftop-caffe/">Visit the Caffé</a>
  </div>
  <div class="vpromo__bg dual-frame" aria-hidden="true"></div>
</section>
${eventsBand({ img: 'space-rooftop', title: 'Toast the Town from Above', text: 'Three patios and a firelit bar for rehearsal dinners, receptions, and parties of up to 90.', alt: 'Aerial view of the Flat Iron rooftop' })}`;
  ctx.page('/rooftop/', layout({
    path: '/rooftop/', title: 'The Flat Iron Rooftop | Rooftop Bar in Downtown Asheville',
    description: 'Cocktails, local beer and wine, and bites from Luminosa on three rooftop patios above downtown Asheville, on the site of the city’s first radio station.',
    body, ogImage: 'roof-sunset', preload: preloadImg('roof-interior'), bodyClass: 'v-rooftop',
    schema: [breadcrumbs([['Home', '/'], ['The Flat Iron Rooftop', '/rooftop/']]), venueSchema(v, 'bar')],
  }));
}

function caffe() {
  const v = venues.caffe;
  const body = `
${venueHero({ img: 'caffe-couple-wide', logo: 'live-caffe-hero', name: 'The Rooftop Caffé', alt: 'A couple sips coffee on the rooftop above Asheville' })}
<section class="vintro">
  ${pic('cut-iced', { sizes: '100px', cls: 'vintro__cut', alt: '' })}
  <div class="vintro__text">
    <h2 class="vintro__h">Start Your Day in the Sky</h2>
    <p>We’ll keep it simple: it’s breakfast, on a rooftop. The breakfast is superbly crafted coffee, tea, pastries, and sandwiches, from the hyperlocal culinary world of Luminosa. The rooftop: a former radio station-turned-cafe, lying between three distinct patios. Each looks out onto the borderlines where city meets land, and land meets sky.</p>
    <p class="vnote">Staying with us in the Nook? Your $25 credit works here.</p>
    <hr class="vintro__rule">
    <h4 class="vintro__hours">Hours</h4>
    ${hoursTable(v.hours)}
    <p class="vaddr"><a href="${v.map}">${esc(v.where)}</a><br>Asheville, North Carolina 28801<br><a href="${tel(v.phone)}">${v.phone}</a></p>
  </div>
</section>
${ctx.strip(['caffe-sunrise', 'caffe-overlook', 'caffe-bacon', 'caffe-granola', 'caffe-muffins', 'caffe-pour', 'caffe-peek'], 'strip--v')}
<section class="vmenusec vmenusec--solo" id="menu">${menuBlock('caffe')}</section>
<section class="vpromo vpromo--bar">
  <div class="vpromo__img round">${pic('caffe-wwnc', { sizes: '(max-width: 767px) 80vw, 40vw', alt: 'A WWNC radio announcer at work in the 1930s' })}</div>
  <div class="vpromo__text">
    <p>As the day wanes, return to the sky for…</p>
    <a class="vpromo__logo" href="/rooftop/" aria-label="The Flat Iron Rooftop">${svg('live-rooftop-hero')}</a>
    <a class="btn btn--paper btn--single" href="/rooftop/">Visit the Bar</a>
  </div>
  <div class="vpromo__bg dual-frame" aria-hidden="true"></div>
</section>`;
  ctx.page('/rooftop-caffe/', layout({
    path: '/rooftop-caffe/', title: 'The Rooftop Caffé | Breakfast with a View in Asheville',
    description: 'Breakfast on a rooftop in downtown Asheville: coffee, tea, pastries, and breakfast sandwiches from the Luminosa kitchen, every morning at the Flat Iron.',
    body, ogImage: 'caffe-couple-wide', preload: preloadImg('caffe-couple-wide'), bodyClass: 'v-caffe',
    schema: [breadcrumbs([['Home', '/'], ['The Rooftop Caffé', '/rooftop-caffe/']]), venueSchema(v, 'cafe', { servesCuisine: ['Breakfast', 'Coffee'] })],
  }));
}

function rrs() {
  const v = venues.rrs;
  const word = (w) => `<p class="rrs__word">${w}</p>`;
  const body = `
<section class="rrs__descend" aria-label="Descend and delight in Red Ribbon Society">
  <div class="rrs__top"><p class="rrs__word">DESCEND</p>${svg('live-rrs-a', { cls: 'rrs__ribbon' })}</div>
  <div class="rrs__band">${pic('rrs-hallway', { sizes: '100vw', alt: 'The hallway down to Red Ribbon Society' })}</div>
  ${word('and')}
  <div class="rrs__band">${pic('rrs-descent', { sizes: '100vw', alt: 'Stairs descending to the speakeasy' })}</div>
  ${word('DELIGHT')}
  <div class="rrs__band">${pic('rrs-descent-3', { sizes: '100vw', alt: 'The tiled stair turning down into Red Ribbon Society' })}</div>
  ${word('in')}
</section>
<section class="rrs__main">
  <h1 class="sr">Red Ribbon Society</h1>
  ${svg('live-rrs-b', { cls: 'rrs__logo', label: 'Red Ribbon Society' })}
  ${pic('rrs-hero', { sizes: '100vw', alt: 'Inside Red Ribbon Society, the speakeasy beneath the Flat Iron' })}
</section>
<section class="rrs__intro">
  ${pic('cut-meetcute', { sizes: '130px', cls: 'rrs__cut', alt: '' })}
  <h2 class="rrs__h">Prohibition Cocktails with Asheville Flair</h2>
  <p class="rrs__p">The basement boiler room, reborn with swanky velvet and brass. Home to Asheville’s truest speakeasy bar, where we’ll stir you up an old-fashioned the old-fashioned way, with a distinctly hyperlocal approach to ingredients.</p>
  ${hoursTable(v.hours, 'hours--rrs')}
  <a class="rrs__ig" href="${v.instagram}" aria-label="Red Ribbon Society on Instagram">${svg('live-rrs-ig', { mono: true })}</a>
  <p class="rrs__addr"><a href="${v.map}">${esc(v.where)}</a><br><a href="${v.map}">Asheville, North Carolina 28801</a><br><a href="${tel(v.phone)}">${v.phone}</a><br><a href="mailto:luminosa@theindigoroad.com">Email Us</a></p>
</section>
<section class="rrs__menu" id="menu">${menuBlock('rrs', { title: 'Menu', cls: 'vmenu--rrs' })}</section>
<section class="rrs__collage" aria-label="Red Ribbon Society in pictures">
  ${['rrs-bar', 'rrs-chemist', 'rrs-rosita', 'rrs-tray', 'rrs-kewanee'].map((k) => `<div class="round">${pic(k, { sizes: '(max-width: 767px) 50vw, 30vw' })}</div>`).join('')}
</section>
${eventsBand({ img: 'rrs-events', title: 'The Most Secluded Gatherings in Town', text: 'Book the speakeasy for cocktail parties, rehearsal dinners, and late nights for up to 40.', variant: 'red', alt: 'Red Ribbon Society set for a private event' })}`;
  ctx.page('/red-ribbon-society/', layout({
    path: '/red-ribbon-society/', title: 'Red Ribbon Society | Speakeasy Cocktail Bar in Asheville',
    description: 'Red Ribbon Society, the speakeasy in the Flat Iron’s basement boiler room: Prohibition-style cocktails with Blue Ridge ingredients, velvet, and brass.',
    body, ogImage: 'rrs-hero', bodyClass: 'v-rrs',
    schema: [breadcrumbs([['Home', '/'], ['Red Ribbon Society', '/red-ribbon-society/']]), venueSchema(v, 'bar', { sameAs: [v.instagram] })],
  }));
}


/* ---------------- EVENTS ---------------- */
function events() {
  const S = C('spaces.json');
  const occ = [
    ['Private Dinners', 'Dine and drink in style and swank, with the ones that matter. Our hyperlocal approach to food &amp; drink, from wood-fired Italian kitchen Luminosa to rooftop pours to speakeasy cocktails straight from the 1920s, has made headlines; now let us make your night.', 'gather-dinner'],
    ['Wedding &amp; Elopement Events', 'Intimate vows on the rooftop, banquet dinners in a private speakeasy, and, yes indeed, the honeymoon suite of your dreams. All that, and more.', 'gather-wedding'],
    ['Social Gatherings', 'Exit the groupchat and enter the party you’ve all been antsy for. We offer a variety of spaces for a delightful time with your crew, club, or cadre — and the catering will astound.', 'gather-party'],
    ['Corporate Meetings', 'Our second floor spaces — the Broadcast room, L. B. Jackson room, and Iron Works lounge — offer a sunlit and secluded space in the heart of downtown for the conversations that truly move a business forward.', 'gather-meeting'],
    ['Team Retreats', 'Seated dinners to remember at Luminosa; cocktail hours in the rooftop sunlight; laid-back time to stretch and connect in a lounge of your own.', 'gather-retreat'],
  ];
  const spaceImgs = { rooftop: ['space-rooftop', 'roof-patio3', 'roof-patio2', 'roof-patio1', 'roof-night'], 'red-ribbon-society': ['space-rrs', 'gather-rrs-2', 'space-rrs-2', 'gather-rrs-4'], 'iron-works': ['space-ironworks', 'gather-iw-2', 'gather-iw-3', 'space-ironworks-2', 'gather-iw-5', 'gather-iw-6'], luminosa: ['space-luminosa', 'gather-lumi-2', 'gather-lumi-3', 'gather-lumi-4', 'gather-lumi-5', 'gather-lumi-6', 'gather-lumi-7', 'gather-lumi-pdr'], 'luminosa-apex': ['space-apex', 'gather-apex-2', 'gather-apex-3', 'gather-apex-4'], 'lb-jackson': ['space-lbjackson'], broadcast: ['space-broadcast'] };
  const copy = { rooftop: 'The site of Asheville’s first radio station, now a soulful bar &amp; caffé in the sky. Feast your eyes and heart on 300 degrees of views over bustling downtown and Blue Ridge horizons, with three distinct patios and an indoor space.', 'red-ribbon-society': 'A swanky subterranean hideaway decked in velvet and leather, to the tune of jazz classics, whispered conversations, &amp; the mixing of Prohibition-age cocktails.', 'iron-works': 'A grand suite of second-floor flex space. Lush, lovely, and filled with light — the quintessential retreat for any and all gatherings.', luminosa: 'The much-loved and lauded kitchen where Italian and Appalachian flavors unite — bookable in its entirety for your special occasion.', 'luminosa-apex': 'It’s the whole point. Dine and delight in the ample suite that presides over the corners of Wall Street and Battery Park.', 'lb-jackson': 'A storied space that’s as well-suited to board meetings as to banquets.', broadcast: 'Up the grand marble stairway and into the room where it really happens.' };
  const body = `
${pageHero({ img: 'gather-hero', cut: 'cut-dogwood', title: 'Gather and Celebrate', tagline: 'Where the land meets the sky . . . meet me.', intro: 'A delicious Appalachian-Italian restaurant. A lush, light-filled lounge. An iconic rooftop. A boiler room speakeasy. For gatherings both intimate &amp; grand, there’s no better spot than the Flat Iron Hotel.', alt: 'Friends toast with champagne glasses' })}
<section class="occ" aria-label="Occasions">
  <div class="occ__rail" data-rail>
    <ul class="rail__track occ__track">${occ.map(([h, t, img]) => `<li class="occ__card">
      <div class="occ__img round">${pic(img, { sizes: '(max-width: 767px) 80vw, 30vw' })}</div>
      <div class="occ__body"><h3 class="occ__h">${h}</h3><p>${t}</p><a class="btn btn--plain-frame" href="#inquire">Plan Your Event</a></div>
    </li>`).join('')}</ul>
    <button class="rail__arrow rail__arrow--prev" type="button" aria-label="Previous occasion" data-dir="-1">${svg('live-arrow-rooms-prev', { cls: 'ico' })}</button>
    <button class="rail__arrow rail__arrow--next" type="button" aria-label="Next occasion" data-dir="1">${svg('live-arrow-rooms-next', { cls: 'ico' })}</button>
  </div>
</section>
<section class="spaces" aria-labelledby="spaces-h">
  ${ruled('Explore Spaces', 'spaces-h')}
  ${S.spaces.map((sp) => `<article class="space" id="space-${sp.slug}">
    ${gallerySlider((spaceImgs[sp.slug] || [sp.img]).filter((k) => imeta[k]), `${sp.name} photos`)}
    <div class="space__info">
      <h2 class="space__h">${esc(sp.name.replace(/^The /, ''))}</h2>
      <div class="space__row">
        <p class="space__p">${copy[sp.slug] || esc(sp.text)}</p>
        <p class="space__cap"><span>Seats ${sp.seated}</span><span>Reception ${sp.reception}</span><span>${sp.sqft.toLocaleString('en-US')} Sq Ft</span><span>${esc(sp.privacy)}</span></p>
      </div>
      <a class="btn btn--plain-frame" href="#inquire" data-space="${attr(sp.name)}">Book This Space</a>
    </div>
  </article>`).join('')}
</section>
<section class="inquire" id="inquire" aria-labelledby="inquire-h">
  <h2 class="inquire__h" id="inquire-h">Let’s get in touch.</h2>
  <p class="inquire__p">Tell us about your gathering and our events team will reply within one business day. Prefer email? Write to <a href="mailto:${S.contact.email}">${S.contact.email}</a>.</p>
  <div class="inquire__form" data-tripleseat><p class="inquire__wait">Loading the inquiry form…</p></div>
</section>`;
  ctx.page('/events/', layout({
    path: '/events/', title: 'Private Events, Weddings & Meetings in Asheville',
    description: 'Weddings, private dinners, meetings, and retreats for 10 to 100 guests in downtown Asheville: a rooftop, a speakeasy, Luminosa, and private lounges.',
    body, ogImage: 'gather-hero', preload: preloadImg('gather-hero', '90vw'),
    schema: [breadcrumbs([['Home', '/'], ['Gather & Celebrate', '/events/']]), { '@type': 'ItemList', name: 'Event spaces at the Flat Iron Hotel', itemListElement: S.spaces.map((sp, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'EventVenue', name: sp.name, description: sp.text, maximumAttendeeCapacity: sp.reception, containedInPlace: { '@id': hotelId } } })) }],
  }));
  const ts = fs.readFileSync(path.join(root, 'content/tripleseat-embed.html'), 'utf8').replace(/window\.parent\.location\.href\s*=\s*'[^']*'/, "window.parent.location.href = '/events/?sent=1'");
  ctx.page('/tripleseat-form.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Event inquiry</title>
<link rel="stylesheet" href="https://use.typekit.net/${site.typekit}.css">
<style>@font-face{font-family:"Storica";src:url(/assets/fonts/storica-semibold.woff2) format("woff2")}@font-face{font-family:"Cheltenham";src:url(/assets/fonts/cheltenham.woff2) format("woff2")}html,body{margin:0;background:transparent}#tripleseat_embed_form{margin:0 auto!important}</style></head><body>${ts}
<script>new ResizeObserver(()=>parent.postMessage({tsHeight:document.documentElement.scrollHeight},location.origin)).observe(document.body)</script></body></html>`, { file: 'tripleseat-form.html', noSitemap: true });
}

/* ---------------- OFFERS ---------------- */
function offersPages() {
  const O = C('offers.json');
  const list = O.offers.filter((o) => o.active !== false);
  const cta = (o) => (o.cta === 'book' ? btn(bookUrl({ rate: o.rate }), 'Book This Offer', 'red', ' data-book') : btn(tel(site.phone), 'Call to Book', 'red'));
  const body = `
${pageHero({ img: 'offer-winter', cut: 'cut-star', title: 'Special Offers', tagline: 'Your stay, with a cherry on top', intro: esc(O.intro.lede), alt: 'A winter evening at the Flat Iron' })}
<section class="offers">${list.map((o, i) => `<article class="offer${i % 2 ? ' offer--rev' : ''}">
  <a class="offer__img round" href="/special-offers/${o.slug}/" tabindex="-1" aria-hidden="true">${pic(o.img, { sizes: '(max-width: 991px) 90vw, 45vw' })}</a>
  <div class="offer__body dual-frame">
    <p class="offer__kick">${esc(o.season)}</p>
    <h2 class="offer__h"><a href="/special-offers/${o.slug}/">${esc(o.name)}</a></h2>
    <p>${esc(o.teaser)}</p>
    ${o.includes ? `<ul class="offer__list">${o.includes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <p class="offer__terms">${esc(o.terms)}</p>
    <div class="offer__btns">${cta(o)}<a class="offer__more" href="/special-offers/${o.slug}/">Offer Details</a></div>
  </div>
</article>`).join('')}</section>
${eventsBand({ img: 'gather-hero', kick: 'Private Events', title: 'Bring the whole crew', text: 'Weddings, retreats, and celebrations from 10 to 100 guests, on the rooftop, below ground, and everywhere in between.', alt: 'Friends toast with champagne glasses' })}`;
  ctx.page('/special-offers/', layout({ path: '/special-offers/', title: 'Hotel Deals & Packages in Asheville', description: 'Book direct for Flat Iron Hotel packages: Winter Escape savings, the MICHELIN-inspired Savor the Stars night, and a guided fly fishing experience.', body, ogImage: 'offer-winter', preload: preloadImg('offer-winter', '90vw'),
    schema: [breadcrumbs([['Home', '/'], ['Special Offers', '/special-offers/']]), { '@type': 'ItemList', itemListElement: list.map((o, i) => ({ '@type': 'ListItem', position: i + 1, url: `${U}/special-offers/${o.slug}/`, name: o.name })) }] }));
  list.forEach((o) => {
    const b = `
${pageHero({ img: o.img, cut: o.slug === 'savor-the-stars' ? '' : 'cut-star', title: esc(o.name), tagline: esc(o.teaser), intro: '', alt: '' })}
${o.slug === 'savor-the-stars' ? `<div class="offer__mark">${svg('live-michelin', { cls: 'savor__mich', label: 'MICHELIN Green Star and Bib Gourmand' })}${svg('savor-the-stars', { cls: 'offer__savor' })}</div>` : ''}
<section class="offerpage">
  <div class="offerpage__text">
    <p class="offerpage__lede">${esc(o.text)}</p>
    ${o.includes ? `<h2 class="offerpage__h">Included</h2><ul class="offer__list">${o.includes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <p class="offer__terms">${esc(o.terms)}</p>
    ${cta(o)}
  </div>
</section>
${o.cta === 'book' ? `<div class="bookwrap">${ctx.bookingWidget({ rate: o.rate })}</div>` : ''}
${mayEnjoy()}`;
    ctx.page(`/special-offers/${o.slug}/`, layout({ path: `/special-offers/${o.slug}/`, title: `${o.name} | Special Offers`, description: `${o.name} at the Flat Iron Hotel, Asheville. ${o.teaser}`, body: b, ogImage: o.img, bookOpts: { rate: o.rate }, preload: preloadImg(o.img, '90vw'),
      schema: [breadcrumbs([['Home', '/'], ['Special Offers', '/special-offers/'], [o.name, `/special-offers/${o.slug}/`]]), { '@type': 'Offer', name: o.name, description: o.text, url: `${U}/special-offers/${o.slug}/`, offeredBy: { '@id': hotelId } }] }));
  });
}

/* ---------------- ASHEVILLE GUIDE ---------------- */
function asheville() {
  const guide = C('destinations.json');
  const cats = [...new Set(guide.places.map((p) => p.category))].sort();
  const sl = (c) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-');
  const body = `
${pageHero({ img: 'ash-cityhall', cut: 'cut-angel', title: 'Guide to Asheville', tagline: 'The city with a hundred faces', intro: esc(guide.intro.lede), alt: 'Asheville City Hall against an evening sky' })}
<section class="guide" aria-label="Places">
  <fieldset class="chips chips--guide"><legend>Filter by category</legend>
    <label><input type="radio" name="gcat" value="all" checked><span>All</span></label>
    ${cats.map((c) => `<label><input type="radio" name="gcat" value="${sl(c)}"><span>${esc(c)}</span></label>`).join('')}
  </fieldset>
  ${icon.walkSymbol()}<ol class="places" data-guide>${guide.places.map((d) => `<li class="place" data-cat="${sl(d.category)}" id="${d.slug}">
    <span class="place__img">${pic('dest-' + d.slug, { sizes: '150px', alt: '' })}</span>
    <div class="place__body"><h2 class="place__h">${esc(d.name)}</h2><p class="place__meta"><span class="card__walk">${icon.walk()}${d.walk} min walk</span><span>${esc(d.category)}</span></p><p class="place__p">${esc(d.blurb)}</p>
    <p class="place__links">${d.url ? `<a href="${attr(d.url)}" rel="noopener">Website</a>` : ''}<a href="https://www.google.com/maps/dir/?api=1&amp;origin=20+Battery+Park+Ave+Asheville+NC&amp;destination=${encodeURIComponent(d.name + ', ' + (d.address || 'Asheville, NC'))}&amp;travelmode=walking" rel="noopener">Directions</a></p></div>
  </li>`).join('')}</ol>
</section>
${eventsBand({ img: 'gal-asheville-12', kick: 'Concierge', title: 'Let us plan the day', text: 'Our team will build your Asheville itinerary before you arrive, from dinner reservations to the best running routes.', href: `mailto:${site.email}`, label: 'Email the Concierge', alt: 'An Asheville street' })}`;
  ctx.page('/asheville/', layout({ path: '/asheville/', title: 'Things to Do Near the Flat Iron Hotel in Downtown Asheville', description: '65 favorite restaurants, bars, galleries, museums, and music venues near the Flat Iron Hotel in downtown Asheville, sorted by walking time.', body, ogImage: 'ash-cityhall', preload: preloadImg('ash-cityhall', '90vw'),
    schema: [breadcrumbs([['Home', '/'], ['Asheville Guide', '/asheville/']]), { '@type': 'ItemList', name: 'Places near the Flat Iron Hotel', itemListElement: guide.places.map((d, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Place', name: d.name, description: d.blurb, ...(d.lat ? { geo: { '@type': 'GeoCoordinates', latitude: d.lat, longitude: d.lng } } : {}), ...(d.url ? { url: d.url } : {}) } })) }] }));
}

/* ---------------- HISTORY ---------------- */
function history() {
  const tl = [
    ['1925', 'An idea on a wedge', 'At the height of Asheville’s 1920s boom, developer L. B. Jackson announces an office tower for the sharp corner of Battery Park Avenue and Wall Street. New York–trained architect Albert C. Wirth draws a nine-story, Beaux-Arts wedge in tan brick and limestone, crowned with copper.', 'hist-rendering'],
    ['1926', 'Built in about a year', 'The Flat Iron takes its first tenants in January 1926. Over the decades its halls fill with doctors and dentists, florists and barbers, dance instructors, architects, and private detectives.', 'home-historic'],
    ['1927', 'Asheville goes on the air', 'On February 21, WWNC, the city’s first radio station, signs on from studios at the top of the building, with an antenna strung between towers on the roof. That year, a young Jimmie Rodgers, later called the Father of Country Music, gives his first radio performance here.', 'hist-towers'],
    ['1929', 'A star over the city', 'A great illuminated star is fixed to the radio towers to encourage holiday giving, the start of a tradition Asheville remembers fondly.', 'roof-star'],
    ['1979', 'Part of the historic district', 'The Flat Iron is recognized as a contributing building in the Downtown Asheville Historic District.', 'hist-lobby'],
    ['2019–2024', 'A five-year restoration', 'The building is carefully restored as a hotel: original terrazzo, the hand-operated elevator, and antique signage for the businesses that once filled its halls.', 'hist-hallway'],
    ['2024', 'Doors open again', 'In May 2024, the Flat Iron Hotel welcomes its first guests and diners. That December, a handcrafted star shines from the roof once more.', 'hist-opening'],
  ];
  const body = `
${pageHero({ img: 'hist-postcard', cut: 'cut-sign', title: 'The Story', tagline: 'What a century of love can do', intro: 'For nearly 100 years, the Flat Iron was an office building. Announced, built, and occupied in just a one-year period ending in 1926, at the peak of Asheville’s boom decade, the Flat Iron attracted the best and brightest in town. These halls played host to detectives, dancers, secretaries, therapists, architects, and hundreds of others. Come meet the folks.', alt: 'A 1920s postcard of the Flat Iron Building', cutAlt: '' })}
<section class="origins" aria-labelledby="origins-h">
  <div class="origins__strip">${pic('hist-skyline-strip', { sizes: '(max-width: 767px) 90vw, 600px', alt: 'The Asheville skyline in 1926' })}</div>
  <p class="origins__kick">Part One</p>
  <h2 class="origins__h" id="origins-h">Origins</h2>
  <p class="origins__sub">or, how a quiet mountain town briefly became the next Miami</p>
  <div class="origins__grid">${['hist-o1', 'hist-o2', 'hist-o3', 'hist-o4', 'hist-o5', 'hist-o6', 'hist-o7', 'hist-o8', 'hist-o9', 'hist-o10'].map((k) => `<figure class="origins__fig"><a href="/assets/img/${k}-${imeta[k].widths.at(-1)}.webp" data-lightbox="origins" class="round">${pic(k, { sizes: '(max-width: 478px) 92vw, (max-width: 991px) 45vw, 30vw' })}</a><figcaption>${esc(images[k].alt)}</figcaption></figure>`).join('')}</div>
</section>
<section class="tline" aria-label="Timeline"><ol>${tl.map(([y, h, t, img], i) => `<li class="tline__item${i % 2 ? ' tline__item--rev' : ''}">
  <div class="tline__img round">${pic(img, { sizes: '(max-width: 991px) 90vw, 40vw' })}</div>
  <div class="tline__body"><p class="tline__year">${y}</p><h2 class="tline__h">${h}</h2><p>${t}</p></div>
</li>`).join('')}</ol></section>
<section class="pull dual-frame"><blockquote><p>“${esc(site.quote.text)}”</p><cite>${esc(site.quote.by)}</cite></blockquote></section>
${eventsBand({ img: 'hist-wwnc', kick: '1926', title: 'Read all about it', text: 'Stories from the building, the kitchen, and the street, in the Flat Iron Gazette.', href: '/1926/', label: 'Open the Gazette', alt: 'The WWNC radio studio' })}`;
  ctx.page('/history/', layout({ path: '/history/', title: 'History of the Flat Iron Building, Asheville (1926)', description: 'The story of Asheville’s 1926 Flat Iron Building: architect Albert C. Wirth, WWNC radio, Jimmie Rodgers’ first broadcast, and its 2024 rebirth as a hotel.', body, ogImage: 'hist-postcard', preload: preloadImg('hist-postcard', '90vw'),
    schema: [breadcrumbs([['Home', '/'], ['Our Story', '/history/']]), { '@type': 'LandmarksOrHistoricalBuildings', name: 'Flat Iron Building (Asheville, North Carolina)', address: { '@type': 'PostalAddress', streetAddress: '20 Battery Park Ave', addressLocality: 'Asheville', addressRegion: 'NC', postalCode: '28801' }, description: 'A nine-story Beaux-Arts wedge-shaped office building designed by Albert C. Wirth, completed in 1926 and restored as the Flat Iron Hotel in 2024.', sameAs: 'https://en.wikipedia.org/wiki/Flat_Iron_Building_(Asheville,_North_Carolina)' }] }));
}

function gazette() {
  // Live story order and copy from the 1926 page; teasers end mid-sentence on purpose, like a front page.
  const S = (h, t, href, more, img) => ({ h, t, href, more, img });
  const stories = [
    S('Entranced by the Entrance!', 'To step into the lobby of the Flat Iron is to be immediately enveloped in a fantasia of dancing cats, prankster pigs, and rolling hills…', '/history/', 'The Story', 'g-piano'),
    S('Breakfast in the Sky – A First for North Carolina', 'You’d be hard-pressed to find a lovelier way to start the day. Biscuit sandwiches, refreshing iced coffee, fresh cookies (why, of course you can start the day with cookies)…', '/rooftop-caffe/', 'Rooftop Caffé', 'g-caffe'),
    S('Historic Elevator Rides Again!', 'A century of service resumes after years of restoration. Step in past the sliding gates with an attendant, and your ascent begins.', '/history/', 'The Story', 'g-lobby'),
    S('Locals Found Cozying Up on Rooftop', 'Are you a grand patio, cozy patio, or pointy patio sort of person? One can find out pretty quick up here.', '/rooftop/', 'Rooftop Bar', 'g-rooftop'),
    S('Is the Apex Suite the Peak of Everything?', 'Sidle up to this scene: you’ve just returned from a full day and night of gallivanting across Asheville, and look! There’s a chaise lounge just waiting for a happy soul to plop down…', '/rooms-and-suites/apex/', 'Rooms & Suites', 'g-apex'),
    S('Chefs Fight Floods with Fire', 'In a hurricane’s wake, where others might have gone packing, Graham House, Sean McMullen, and their intrepid team dug deep. The result? A MICHELIN-winning stake in the ground.', '/dining/', 'Luminosa', 'g-the-boys'),
    S('The Club Gathers in the Suite', 'A world where no one’s ever heard of a group chat but everyone’s in the group.', '/rooms-and-suites/', 'Rooms & Suites', 'g-legs'),
    S('Asheville and its Musicians', 'The first time the nation heard the voice of its first country star, the broadcast came from this spot on the rooftop. Now, you’ll hear the clink of Nick & Nora glasses…', '/rooftop/', 'Rooftop', 'g-flack'),
    S('Patio Welcomes All for Brunch', 'MICHELIN-winning, wood-fired eats served with love along the facade of one of Asheville’s most iconic architectural…', '/dining/', 'Luminosa', 'g-brunch'),
    S('Italian Cuisine, the Appalachian Way', 'Says Chef House, “We work hard to utilize all trim from our kitchen in sustainable ways such as an extensive fermentation program and close collaboration with the bar team as well. We also practice full snout-to-tail butchery in-house.”', '/dining/', 'Luminosa', 'g-tweezers'),
    S('—The Only Room of Its Kind—', 'In the process of putting hotel rooms into old offices, interesting arrangements tend to arise. Nowhere is this truer than in…', '/rooms-and-suites/', 'Rooms & Suites', 'g-suite'),
    { quote: 'This hotel is genuinely amazing', by: 'Mark, two-time guest' },
    S('Cocktails Born from Weeds and Cuttings', 'So many great new beverages begin with an unnoticed ingredient. In a kitchen where obscure local vegetables…', '/red-ribbon-society/', 'Red Ribbon Society', 'g-cocktail'),
    S('Housekeepers Tell All!', 'Each ribbon is hand-tied in batches of a hundred or more. But that’s just the start of a…', '/rooms-and-suites/', 'Rooms & Suites', 'g-iron-on-bed'),
    S('Lemon Pizza Astonishes and Delights', 'Chef House introduces the world to his must-try pie — a crispy, cheesy, tangy experience that has swept Asheville into culinary euphoria.', '/dining/', 'Luminosa', 'g-lemon'),
    S('On Fridays, We Go Drumming', 'The Flat Iron Hotel looks right out over Pritchard Park, where a revered tradition continues to this day.', '/asheville/', 'Asheville', 'g-drums'),
    S('“Death before Spring Mix!” Say Chefs', '“Sean and I cook very vegetable-forward. We treat vegetables like a protein — we give them the respect they deserve.”', '/dining/', 'Luminosa', 'g-graham'),
    { michelin: true },
    S('Secret Hangout Discovered Beneath Wall Street', '', '/red-ribbon-society/', 'Red Ribbon Society', 'g-ribbon'),
    S('A New Day Dawns for Asheville', 'One would think a hurricane and flood would put the kibosh on this city’s spirits, but one would need to rethink. Indeed, over a year out from the…', '/asheville/', 'Asheville', null),
    S('Brides and Grooms Rejoice!', 'Word on the street is, there’s no snazzier spot to tie a knot. And we should know, seeing as how…', '/events/', 'Gatherings', 'g-wedding'),
  ];
  const card = (x) => {
    if (x.quote) return `<aside class="gz__quote"><p>“${esc(x.quote)}”</p><cite>${esc(x.by)}</cite></aside>`;
    if (x.michelin) return `<aside class="gz__box"><p class="gz__boxkick">MICHELIN-Acclaimed Dining</p>${svg('live-michelin', { cls: 'gz__mich', label: 'MICHELIN Green Star and Bib Gourmand' })}<a href="https://guide.michelin.com/us/en/north-carolina/asheville_2147494/restaurant/luminosa" rel="noopener">Green Star + Bib Gourmand for Luminosa</a></aside>`;
    return `<article${x.img ? '' : ' class="gz__text"'}><a href="${x.href}">${x.img ? `<span class="gz__img">${pic(x.img, { sizes: '(max-width: 900px) 90vw, 30vw' })}</span>` : ''}<h2>${esc(x.h)}</h2>${x.t ? `<p>${esc(x.t)}</p>` : ''}<span class="gz__more">More at ${esc(x.more)}</span></a></article>`;
  };
  const body = `
<div class="gz">
  <header class="gz__mast">
    <p class="gz__dateline"><span>Asheville, N.C.</span><span>Est. 1926</span><span>Price: one elevator ride</span></p>
    <h1 class="gz__title">The Flat Iron Gazette</h1>
    <p class="gz__sub">Asheville icon reborn as hotel &amp; restaurant</p>
  </header>
  <section class="gz__lead">
    <a href="/history/"><span class="gz__img">${pic('g-wedge', { sizes: '(max-width: 900px) 100vw, 60vw', eager: true })}</span><span><h2>Hundred-Year-Old Office Tower Strides Into Its Second Century</h2><p>From its start as an office tower, built in just over a year and occupied by 1926, the Flat Iron Building quickly became synonymous with city fame and power in the 1920s. Here, the city’s Art Deco wonders were designed. Here, Asheville’s first radio station made its first broadcast — including the debut of the world’s first country star. Here, dentists and detectives and dancers plied their…</p><span class="gz__more">More at The Story</span></span></a>
    <a class="gz__tl" href="https://www.travelandleisure.com/flat-iron-hotel-asheville-north-carolina-8654372" rel="noopener">Voted one of the <strong>World’s Best New Hotels</strong> 2025 by <em>Travel + Leisure</em></a>
  </section>
  <section class="gz__grid">${stories.map(card).join('')}</section>
  <p class="gz__back"><a class="btn btn--dark" href="/">Return to 2026</a></p>
</div>`;
  ctx.page('/1926/', layout({ path: '/1926/', title: 'The Flat Iron Gazette | Welcome to 1926', description: 'Headlines from the Flat Iron Hotel: the historic elevator, rooftop breakfast, Luminosa’s lemon pizza, a speakeasy beneath Wall Street, and more.', body, bodyClass: 'v-1926', preload: preloadImg('g-wedge', '(max-width: 900px) 100vw, 60vw'), schema: [breadcrumbs([['Home', '/'], ['1926 Gazette', '/1926/']])] }));
}

/* ---------------- GALLERY ---------------- */
function gallery() {
  const groups = { hotel: 'Hotel', fb: 'Food &amp; Drink', asheville: 'Asheville' };
  const live = ["gal-asheville-11", "gal-hotel-12", "gal-fb-3", "gal-hotel-1", "gal-hotel-2", "gal-hotel-7", "gal-asheville-9", "gal-fb-2", "gal-hotel-13", "gal-fb-9", "gal-hotel-3", "gal-fb-8", "gal-fb-12", "gal-hotel-10", "gal-fb-5", "gal-fb-10", "gal-hotel-11", "gal-asheville-13", "gal-asheville-12", "gal-asheville-16", "gal-fb-1", "gal-asheville-1", "gal-asheville-8", "gal-asheville-14", "gal-hotel-14", "gal-hotel-9", "gal-asheville-15", "gal-fb-7", "gal-hotel-5", "gal-fb-6", "gal-fb-14", "gal-fb-11", "gal-hotel-6", "gal-asheville-10", "gal-hotel-4", "gal-asheville-7", "gal-fb-4", "gal-asheville-2", "gal-asheville-3", "gal-asheville-6", "gal-asheville-4", "gal-asheville-5", "gal-hotel-8"];
  const keys = [...live.filter((k) => imeta[k]), ...Object.keys(imeta).filter((k) => k.startsWith('gal-') && !live.includes(k))];
  const body = `
${pageHero({ img: 'gal-hotel-1', cut: 'cut-kyle', title: 'Gallery', tagline: 'A sight to behold', intro: 'The hotel, the plates and pours, and the city just outside.', alt: 'Inside the Flat Iron Hotel' })}
<section class="gal" aria-label="Photos">
  <fieldset class="rfilter__box dual-frame gal__filter"><legend class="sr">Filter photos</legend>
    <label><input type="radio" name="gal" value="all" checked><span>All</span></label>
    ${Object.entries(groups).map(([k, v]) => `<label><input type="radio" name="gal" value="${k}"><span>${v}</span></label>`).join('')}
  </fieldset>
  <ul class="gal__grid">${keys.map((k) => `<li data-cat="${k.split('-')[1]}"><a href="/assets/img/${k}-${imeta[k].widths.at(-1)}.webp" data-lightbox="gallery" class="round">${pic(k, { sizes: '(max-width: 478px) 92vw, (max-width: 991px) 45vw, 30vw' })}</a></li>`).join('')}</ul>
</section>`;
  ctx.page('/gallery/', layout({ path: '/gallery/', title: 'Photo Gallery', description: 'Photos of the Flat Iron Hotel in downtown Asheville: rooms and suites, Luminosa, the rooftop bar and caffé, Red Ribbon Society, and the city around us.', body, ogImage: 'gal-hotel-1', preload: preloadImg('gal-hotel-1', '90vw'), schema: [breadcrumbs([['Home', '/'], ['Gallery', '/gallery/']])] }));
}

/* ---------------- FAQ ---------------- */
function faqPage() {
  const faq = C('faq.json');
  const linkify = (s) => esc(s)
    .replace(/828-579-2106/g, `<a href="${tel(site.phone)}">828-579-2106</a>`)
    .replace(/([\w.-]+@[\w.-]+\.\w+)/g, '<a href="mailto:$1">$1</a>')
    .replace('our special offers', '<a href="/special-offers/">our special offers</a>')
    .replace('our Asheville guide', '<a href="/asheville/">our Asheville guide</a>')
    .replace('our event inquiry form', '<a href="/events/#inquire">our event inquiry form</a>')
    .replace('Book on OpenTable', `Book on <a href="${venues.luminosa.reserve}">OpenTable</a>`);
  const body = `
${pageHero({ img: 'faq-1926', cut: 'cut-chandelier', title: 'FAQs', tagline: esc(faq.intro.title), intro: linkify(faq.intro.lede), alt: 'A forest road in the Blue Ridge Mountains' })}
<nav class="faqnav" aria-label="FAQ topics">${faq.groups.map((g) => `<a href="#${g.id}">${esc(g.name)}</a>`).join('')}</nav>
<div class="faq">${faq.groups.map((g) => `<section id="${g.id}" aria-labelledby="${g.id}-h">${ruled(esc(g.name), g.id + '-h')}${g.items.map(([q, a]) => `<details class="faq__item"><summary>${esc(q)}</summary><div><p>${linkify(a)}</p></div></details>`).join('')}</section>`).join('')}</div>`;
  ctx.page('/frequently-asked-questions/', layout({ path: '/frequently-asked-questions/', title: 'FAQs: Parking, Pets, Check-in & More', description: 'Flat Iron Hotel FAQs: check-in 4pm, check-out 11am, valet parking, dog-friendly rooms, Marriott Bonvoy points, accessibility, dining, and events.', body, ogImage: 'faq-1926', preload: preloadImg('faq-1926', '90vw'),
    schema: [breadcrumbs([['Home', '/'], ['FAQs', '/frequently-asked-questions/']]), { '@type': 'FAQPage', mainEntity: faq.groups.flatMap((g) => g.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))) }] }));
}

/* ---------------- PRESS ---------------- */
function pressPage() {
  const press = C('press.json');
  const body = `
${pageHero({ img: 'press-hero', cut: 'cut-press', title: 'News &amp; Press', tagline: 'Read all about it', intro: 'When reporters come to rest under this copper-ridged roof, they leave with plenty to say. Press inquiries: <a href="mailto:theflatironhotel@sprouthouseagency.com">theflatironhotel@sprouthouseagency.com</a>', alt: 'The Flat Iron Hotel' })}
<section class="press"><ul>${press.items.map((p) => `<li class="press__item"><a href="${attr(p.url)}" rel="noopener"><span class="press__outlet">${esc(p.outlet)}</span><span class="press__title">${esc(p.title)}</span><span class="press__ex">${esc(p.excerpt)}</span><span class="press__go">Read the Story</span></a></li>`).join('')}</ul></section>`;
  ctx.page('/press/', layout({ path: '/press/', title: 'Press & Awards', description: 'The Flat Iron Hotel in the news: Travel + Leisure, Southern Living, Garden & Gun, CNN, U.S. News, and the MICHELIN Guide on Luminosa.', body, ogImage: 'press-hero', preload: preloadImg('press-hero', '90vw'), schema: [breadcrumbs([['Home', '/'], ['Press', '/press/']])] }));
}

/* ---------------- LEGAL ---------------- */
function legal(file, p, title, desc, heroImg) {
  const lines = fs.readFileSync(path.join(root, 'content/legal', file), 'utf8').split('\n').filter(Boolean);
  let html = '', inList = false;
  for (const l of lines) {
    if (l.startsWith('H2: ')) { if (inList) { html += '</ul>'; inList = false; } html += `<h2>${esc(l.slice(4))}</h2>`; continue; }
    const m = l.match(/^([A-Z][\w ]{2,40}): (.+)$/);
    const short = l.length < 90 && !/[.:]$/.test(l) && !m;
    if (short) { if (!inList) { html += '<ul>'; inList = true; } html += `<li>${esc(l)}</li>`; continue; }
    if (inList) { html += '</ul>'; inList = false; }
    const t = esc(l).replace(/([\w.-]+@[\w.-]+\.\w+)/g, '<a href="mailto:$1">$1</a>');
    html += m ? `<p><strong>${esc(m[1])}:</strong> ${t.slice(esc(m[1]).length + 2)}</p>` : `<p>${t}</p>`;
  }
  if (inList) html += '</ul>';
  const body = `${pageHero({ img: heroImg, cut: '', title, tagline: '', intro: '', alt: '' })}<article class="prose">${html}</article>`;
  ctx.page(p, layout({ path: p, title, description: desc, body, preload: preloadImg(heroImg, '90vw'), schema: [breadcrumbs([['Home', '/'], [title, p]])] }));
}

function notFound() {
  const body = `<section class="nf">
  <div class="nf__img round">${pic('404-elevator', { sizes: '(max-width: 767px) 90vw, 40vw', eager: true, alt: 'The historic elevator' })}</div>
  <div class="nf__text">
    <p class="nf__kick">404</p>
    <h1 class="nf__h">Wrong floor</h1>
    <p class="nf__p">The page you’re after isn’t on this floor. Let the attendant take you somewhere better.</p>
    <ul class="nf__links"><li><a href="/rooms-and-suites/">Rooms &amp; Suites</a></li><li><a href="/dining/">Luminosa</a></li><li><a href="/rooftop/">The Rooftop</a></li><li><a href="/red-ribbon-society/">Red Ribbon Society</a></li><li><a href="/">The Lobby</a></li></ul>
  </div>
</section>`;
  ctx.page('/404.html', layout({ path: '/404.html', title: 'Page not found', description: 'This page could not be found.', body, noindex: true }), { file: '404.html', noSitemap: true });
}

/* ---------------- entry ---------------- */
export function pagesExtra(c) {
  ctx = c;
  rooms(); dining(); rooftop(); caffe(); rrs(); events(); offersPages(); asheville(); history(); gazette(); gallery(); faqPage(); pressPage();
  legal('privacy.txt', '/privacy-policy/', 'Privacy Policy', 'How the Flat Iron Hotel collects, uses, and protects personal information.', 'privacy-hero');
  legal('accessibility.txt', '/accessibility-statement/', 'Accessibility Statement', 'Our commitment to an accessible website and hotel, and how to reach us for help.', 'access-hero');
  notFound();
}
