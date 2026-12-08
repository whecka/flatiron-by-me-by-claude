// Shared helpers and the page shell for the high-fidelity Flat Iron build.
// Markup and styling mirror the live Bricks site (desktop is the reference);
// mobile layouts follow the live site where it works and are redesigned where it doesn't.
import fs from 'node:fs';
import path from 'node:path';

export const root = path.resolve(new URL('..', import.meta.url).pathname);
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, 'content', f), 'utf8'));

export const site = read('site.json');
export const images = read('images.json');
export let imeta = {};
try { imeta = read('_image-meta.json'); } catch { console.warn('No image meta yet: run tools/images.mjs'); }

export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const attr = esc;
export const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const tel = (p) => 'tel:+1' + p.replace(/\D/g, '');

export function bookUrl(opts = {}) {
  let u = site.booking;
  if (opts.room) u += `&room=${encodeURIComponent(opts.room)}`;
  if (opts.rate) u += `&rate=${encodeURIComponent(opts.rate)}`;
  return u;
}

/** Responsive <picture>. key from images.json. */
export function pic(key, { sizes = '100vw', cls = '', eager = false, alt, imgCls = '', fetchpriority, bg = true } = {}) {
  const m = imeta[key];
  const item = images[key];
  if (!item) throw new Error('Unknown image ' + key);
  const a = alt ?? item.alt ?? '';
  if (!m) return `<img class="${imgCls}" src="/assets/img/${key}.webp" alt="${attr(a)}" loading="lazy">`;
  const set = (ext) => m.widths.map((w) => `/assets/img/${key}-${w}.${ext} ${w}w`).join(', ');
  const largest = m.widths.at(-1);
  const h = Math.round((m.h / m.w) * largest);
  const fallback = m.widths.includes(960) ? 960 : m.widths.includes(720) ? 720 : largest;
  const load = eager ? `loading="eager" fetchpriority="${fetchpriority || 'high'}"` : 'loading="lazy"';
  const style = !m.cutout && bg ? ` style="background-color:${m.color}"` : '';
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img${imgCls ? ` class="${imgCls}"` : ''} src="/assets/img/${key}-${fallback}.webp" srcset="${set('webp')}" sizes="${sizes}" width="${largest}" height="${h}" alt="${attr(a)}" ${load} decoding="async"${style}></picture>`;
}

export function preloadImg(key, sizes = '100vw') {
  const m = imeta[key];
  if (!m) return '';
  const set = m.widths.map((w) => `/assets/img/${key}-${w}.avif ${w}w`).join(', ');
  return `<link rel="preload" as="image" type="image/avif" imagesrcset="${set}" imagesizes="${sizes}" fetchpriority="high">`;
}

const svgCache = {};
export function svg(name, { cls = '', label = '', mono = false } = {}) {
  const px = name.replace(/[^a-z0-9]/gi, '');
  let s = svgCache[name] ??= fs.readFileSync(path.join(root, 'assets/svg', name + '.svg'), 'utf8');
  s = s.replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\sid="([^"]+)"/g, (m, id) => ` id="${px}-${id}"`).replace(/url\(#([^)]+)\)/g, (m, id) => `url(#${px}-${id})`).replace(/href="#([^"]+)"/g, (m, id) => `href="#${px}-${id}"`)
    .replace(/(<svg[^>]*?)\s(id|data-name|class)="[^"]*"/g, '$1').replace(/(<svg[^>]*?)\s(id|data-name|class)="[^"]*"/g, '$1').replace(/(<svg[^>]*?)\s(id|data-name|class)="[^"]*"/g, '$1');
  if (mono) s = s.replace(/fill(:\s*|=")#[0-9a-fA-F]{3,6}/g, (m, p) => `fill${p}currentColor`).replace(/stroke(:\s*|=")#[0-9a-fA-F]{3,6}/g, (m, p) => `stroke${p}currentColor`);
  return s.replace('<svg', `<svg${cls ? ` class="${cls}"` : ''} ${label ? `role="img" aria-label="${attr(label)}"` : 'aria-hidden="true" focusable="false"'}`).trim();
}

export const icon = {
  walk: () => '<svg class="ico" aria-hidden="true" focusable="false"><use href="#i-walk"/></svg>',
  walkSymbol: () => { const w = svg('live-walk', { mono: true }); const vb = (w.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 24 24'; return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-walk" viewBox="${vb}">${w.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</symbol></svg>`; },
  arrowL: () => svg('live-arrow-prev', { cls: 'ico' }),
  arrowR: () => svg('live-arrow-prev', { cls: 'ico ico--flip' }),
  menu: () => svg('live-menu', { cls: 'ico', mono: true }),
  close: () => svg('live-icon-xcsiop', { cls: 'ico', mono: true }),
  call: () => svg('live-icon-jzkdbn', { cls: 'ico', mono: true }),
  mail: () => svg('live-icon-syhhgl', { cls: 'ico', mono: true }),
  pin: () => svg('live-icon-sxhebp', { cls: 'ico', mono: true }),
  ig: () => svg('live-icon-syykim', { cls: 'ico', mono: true }),
  igF: () => svg('live-icon-pkwude', { cls: 'ico', mono: true }),
  callF: () => svg('live-icon-pqrara', { cls: 'ico', mono: true }),
  mailF: () => svg('live-icon-isgduw', { cls: 'ico', mono: true }),
  pinF: () => svg('live-icon-yyclgj', { cls: 'ico', mono: true }),
  chev: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
};

/** The brand button: framed pill with a rounded base. variant: red | dark | light */
export function btn(href, label, variant = 'red', extra = '') {
  return `<a class="btn btn--${variant}" href="${href}"${extra}>${label}</a>`;
}
/** Heading with rules on both sides, as on the live site. */
export function ruled(text, id = '', tag = 'h2') {
  return `<${tag} class="ruled"${id ? ` id="${id}"` : ''}><span>${text}</span></${tag}>`;
}

/* ---------- Structured data ---------- */
export const hotelId = `${site.url}/#hotel`;
export function hotelSchema() {
  const a = site.address;
  return {
    '@type': ['Hotel', 'LodgingBusiness'],
    '@id': hotelId,
    name: site.name,
    alternateName: ['The Flat Iron', 'Flat Iron Hotel Asheville'],
    description: site.description,
    url: site.url + '/',
    telephone: '+1-' + site.phone,
    email: site.email,
    image: [`${site.url}/assets/img/og-default.jpg`],
    logo: `${site.url}/assets/svg/logo-dark.svg`,
    priceRange: '$$$',
    address: { '@type': 'PostalAddress', streetAddress: a.street, addressLocality: a.city, addressRegion: a.region, postalCode: a.zip, addressCountry: a.country },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.map,
    checkinTime: site.checkin, checkoutTime: site.checkout,
    numberOfRooms: site.rooms,
    petsAllowed: true,
    smokingAllowed: false,
    currenciesAccepted: 'USD',
    paymentAccepted: 'Credit Card',
    foundingDate: '2024-05',
    award: site.awards.map((x) => `${x.title}, ${x.by}`),
    amenityFeature: ['Free high-speed Wi-Fi', 'Valet parking', 'Pet friendly', 'Restaurant', 'Rooftop bar', 'Speakeasy bar', 'Breakfast café', 'Meeting rooms', 'Event spaces', 'Restored 1926 elevator', 'Wheelchair-accessible public spaces', 'Luggage storage', 'Concierge', 'Daily housekeeping']
      .map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    containsPlace: [
      { '@id': `${site.url}/dining/#restaurant` },
      { '@id': `${site.url}/rooftop/#bar` },
      { '@id': `${site.url}/rooftop-caffe/#cafe` },
      { '@id': `${site.url}/red-ribbon-society/#bar` },
    ],
    parentOrganization: { '@type': 'Organization', name: site.parent.name, url: site.parent.url },
    sameAs: [site.social.instagram, site.social.facebook, 'https://en.wikipedia.org/wiki/Flat_Iron_Building_(Asheville,_North_Carolina)'],
  };
}
export function breadcrumbs(trail) {
  return { '@type': 'BreadcrumbList', itemListElement: trail.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + href })) };
}

/* ---------- Shell ---------- */
const dine = [['Luminosa', '/dining/'], ['The Flat Iron Rooftop', '/rooftop/'], ['The Rooftop Caffé', '/rooftop-caffe/'], ['Red Ribbon Society', '/red-ribbon-society/']];

function header(bookOpts, p = '/') {
  const in1926 = p === '/1926/';
  return `<header class="hdr" id="top">
  <div class="hdr__bar">
    <a class="hdr__logo" href="/" aria-label="The Flat Iron Hotel">${svg('logo-light', { cls: 'hdr__logo-svg', mono: true })}</a>
    <div class="hdr__items">
      <button class="hdr__menu" type="button" aria-controls="menu" aria-expanded="false" aria-label="Open menu" data-menu-open>${icon.menu()}</button>
      <a class="hdr__book" href="${bookUrl(bookOpts)}" data-book>Book</a>
    </div>
  </div>
  <a class="era${in1926 ? ' era--1926' : ''}" href="${in1926 ? '/' : '/1926/'}" aria-label="${in1926 ? '1926 2026: return to today' : '1926 2026: step back to the Flat Iron Gazette'}"><span>1926</span><span class="era__switch" aria-hidden="true"></span><span>2026</span></a>
</header>
<nav class="dock" aria-label="Quick actions">
  <button type="button" aria-controls="menu" aria-expanded="false" data-menu-open>Menu</button>
  <a href="${tel(site.phone)}">Call</a>
  <a class="dock__book" href="${bookUrl(bookOpts)}" data-book>Book</a>
</nav>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Site menu" hidden>
  <div class="menu__main">
    <button class="menu__close" type="button" aria-label="Close menu" data-menu-close>${icon.close()}</button>
    <a class="menu__iron" href="/" aria-label="Home">${pic('cut-iron', { sizes: '80px', alt: '' })}</a>
    <nav aria-label="Main">
      <ul class="menu__list">
        <li><a href="/rooms-and-suites/">Rooms &amp; Suites</a></li>
        <li class="menu__drop">
          <button type="button" aria-expanded="false" aria-controls="menu-dine">Dine &amp; Drink ${icon.chev}</button>
          <ul id="menu-dine" hidden>${dine.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
        </li>
        <li><a href="/events/">Gather &amp; Celebrate</a></li>
        <li><a href="/special-offers/">Special Offers</a></li>
        <li><a href="/gallery/">Gallery</a></li>
      </ul>
    </nav>
    <ul class="menu__contact">
      <li><a href="${tel(site.phone)}">${icon.call()}<span>Call</span></a></li>
      <li><a href="mailto:${site.email}">${icon.mail()}<span>Email</span></a></li>
      <li><a href="${site.map}">${icon.pin()}<span>Find</span></a></li>
      <li><a href="${site.social.instagram}">${icon.ig()}<span>Follow</span></a></li>
    </ul>
  </div>
  <div class="menu__photo">${pic('space-rooftop', { sizes: '40vw', alt: '' })}</div>
</div>`;
}

function footer() {
  const a = site.address;
  return `<footer class="ftr">
  <div class="ftr__photo">${pic('home-footer', { sizes: '100vw' })}</div>
  <a class="ftr__stamp" href="/" aria-label="Home">${pic('cut-stamp', { sizes: '120px', alt: '' })}</a>
  <div class="ftr__cols">
    <section class="ftr__box ftr__news" aria-labelledby="ftr-news-h">
      <h2 id="ftr-news-h"><span class="ftr__kicker">Subscribe to</span> Postcards from the Flat Iron</h2>
      <p>Stories, scoops, deals, and other assorted dessert for your inbox</p>
      <div class="ftr__form klaviyo-form-${site.klaviyo.form}" data-klaviyo></div>
      <a class="ftr__follow" href="${site.social.instagram}">${icon.igF()}<span>Follow Us</span></a>
    </section>
    <div class="ftr__box ftr__nav">
      <nav aria-label="Footer">
        <a class="ftr__big" href="/rooms-and-suites/">Rooms &amp; Suites</a>
        <details class="ftr__dine"><summary class="ftr__big">Dine &amp; Drink</summary><div>${dine.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</div></details>
        <a class="ftr__big" href="/events/">Gather &amp; Celebrate</a>
        <a class="ftr__big" href="/special-offers/">Special Offers</a>
        <a class="ftr__big" href="/gallery/">Gallery</a>
        <a class="ftr__big" href="/frequently-asked-questions/">FAQs</a>
      </nav>
      <address class="ftr__contact">
        <a href="${tel(site.phone)}">${icon.callF()}<span>${site.phone}</span></a>
        <a href="mailto:${site.email}">${icon.mailF()}<span>${site.email}</span></a>
        <a href="${site.map}">${icon.pinF()}<span>${a.street}, ${a.city} ${a.region}</span></a>
      </address>
      <ul class="ftr__small">
        <li><a href="${site.careers}">Careers</a></li>
        <li><a href="${site.giftCards}">Gift Cards</a></li>
        <li><a href="/press/">Press</a></li>
        <li><a href="/privacy-policy/">Privacy</a></li>
        <li><a href="/accessibility-statement/">Accessibility</a></li>
        <li><button type="button" data-consent="open">Cookies</button></li>
      </ul>
    </div>
  </div>
  <div class="ftr__base">
    <a href="/frequently-asked-questions/#faq-marriott" class="ftr__bonvoy"><img src="/assets/svg/marriott-light.webp" alt="A member of Design Hotels, part of Marriott Bonvoy" width="200" height="35" loading="lazy"></a>
    <a href="${site.parent.url}" class="ftr__indigo" aria-label="Served with love by The Indigo Road">${svg('live-indigo')}</a>
  </div>
</footer>`;
}

export function layout({ path: p, title, description, body, schema = [], ogImage, preload = '', noindex = false, bookOpts = {}, bodyClass = '', intro = false, css }) {
  const url = site.url + p;
  const fullTitle = title.includes('Flat Iron') ? title : `${title} | The Flat Iron`;
  const ogW = ogImage && imeta[ogImage] ? (imeta[ogImage].widths.includes(1600) ? 1600 : imeta[ogImage].widths.at(-1)) : 0;
  const og = ogW ? `${site.url}/assets/img/${ogImage}-${ogW}.webp` : `${site.url}/assets/img/og-default.jpg`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url + '/', name: site.name, publisher: { '@id': hotelId } }, ...schema] };
  return `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${attr(description)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="max-image-preview:large">'}
<meta name="theme-color" content="#243532">
<meta property="og:type" content="website"><meta property="og:site_name" content="${site.name}"><meta property="og:title" content="${attr(fullTitle)}"><meta property="og:description" content="${attr(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${og}"><meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/svg/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.png" sizes="270x270"><link rel="apple-touch-icon" href="/favicon.png">
${preload}
<link rel="preload" href="/assets/fonts/storica-semibold.woff2" as="font" type="font/woff2" crossorigin>
<style>${css || ASSETS.cssInline}</style>
<link rel="preconnect" href="https://use.typekit.net" crossorigin>
<link rel="stylesheet" href="https://use.typekit.net/${site.typekit}.css" media="print" onload="this.media='all'">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script src="${ASSETS.js}" defer></script>
</head>
<body class="${bodyClass}">
${intro ? `<div class="intro-mark" aria-hidden="true"><img src="/assets/svg/live-100years.svg" alt="" width="300" height="300"></div><script>try{if(sessionStorage.fiSeen||localStorage.visitedBefore||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('seen');sessionStorage.fiSeen=1}catch(e){}</script>` : ''}
<a class="skip" href="#main">Skip to main content</a>
${header(bookOpts, p)}
<main id="main">
${body}
</main>
${footer()}
<div class="consent" id="consent" hidden role="region" aria-label="Cookie preferences">
  <p>We use cookies on this site to help provide a great experience. <a href="/privacy-policy/">Privacy policy</a></p>
  <div><button class="btn btn--light btn--sm" data-consent="deny">Deny</button><button class="btn btn--red btn--sm" data-consent="accept">Accept</button></div>
</div>
<script>window.FI={gtm:"${site.gtm}",klaviyo:"${site.klaviyo.company}",booking:"${site.booking}"};</script>
</body>
</html>`;
}

export const ASSETS = { css: '/assets/fi.css', js: '/assets/fi.js', cssInline: '' };
