// The Flat Iron Hotel: replaces Bricks/Splide/AJAX filters with small vanilla modules.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Off-canvas menu ----
  const menu = $('#menu');
  if (menu) {
    const openers = $$('[data-menu-open]');
    let last = null;
    const set = (open) => {
      if (open) { last = document.activeElement; menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); document.body.classList.add('menu-open'); setTimeout(() => $('.menu__close', menu).focus(), 60); }
      else { menu.classList.remove('is-open'); document.body.classList.remove('menu-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 500); last && last.focus(); }
      openers.forEach((b) => b.setAttribute('aria-expanded', String(open)));
    };
    openers.forEach((b) => b.addEventListener('click', () => set(true)));
    $$('[data-menu-close]', menu).forEach((b) => b.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => {
      if (!menu.classList.contains('is-open')) return;
      if (e.key === 'Escape') set(false);
      if (e.key === 'Tab') {
        const f = $$('a,button', menu).filter((x) => x.offsetParent);
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
      }
    });
    $$('.menu__drop>button', menu).forEach((b) => b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      $('#' + b.getAttribute('aria-controls')).hidden = !open;
    }));
  }

  // ---- Hero fade slider ----
  $$('[data-slides]').forEach((el) => {
    const items = $$('.slides__item', el);
    if (items.length < 2) return;
    let i = 0, timer;
    const go = (n) => {
      items[i].classList.remove('is-on'); items[i].setAttribute('aria-hidden', 'true');
      i = (n + items.length) % items.length;
      items[i].classList.add('is-on'); items[i].removeAttribute('aria-hidden');
      const img = $('img', items[(i + 1) % items.length]); if (img) img.loading = 'eager';
    };
    const play = () => { if (!reduce) { clearInterval(timer); timer = setInterval(() => go(i + 1), +el.dataset.interval || 2500); } };
    $$('[data-dir]', el).forEach((b) => b.addEventListener('click', () => { go(i + +b.dataset.dir); play(); }));
    el.addEventListener('focusin', () => clearInterval(timer));
    el.addEventListener('focusout', play);
    document.addEventListener('visibilitychange', () => (document.hidden ? clearInterval(timer) : play()));
    // start once the first image has painted so it never competes with LCP
    const first = $('img', items[0]);
    const start = () => setTimeout(() => { $$('img', el).forEach((im) => (im.loading = 'eager')); play(); }, 1200);
    first && !first.complete ? first.addEventListener('load', start, { once: true }) : start();
  });

  // ---- Rooms rail (looping arrows over a scroll-snap track) ----
  $$('[data-rail]').forEach((el) => {
    const track = $('.rail__track', el);
    const slides = $$('.rail__slide', track);
    const step = (d) => {
      const w = slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
      const max = track.scrollWidth - track.clientWidth - 2;
      let x = track.scrollLeft + d * w;
      if (d > 0 && track.scrollLeft >= max) x = 0;
      if (d < 0 && track.scrollLeft <= 2) x = track.scrollWidth;
      track.scrollTo({ left: x, behavior: reduce ? 'auto' : 'smooth' });
    };
    $$('[data-dir]', el).forEach((b) => b.addEventListener('click', () => step(+b.dataset.dir)));
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  });


  // ---- Rooms page: type filter, amenities toggles, gallery sliders, lightbox ----
  const rlist = $('[data-rlist]');
  if (rlist) {
    $$('input[name=rtype]').forEach((r) => r.addEventListener('change', () => {
      $$('.rsec', rlist).forEach((s) => (s.hidden = r.value !== 'all' && s.dataset.type !== r.value));
    }));
  }
  $$('[data-amen]').forEach((b) => b.addEventListener('click', () => {
    const card = b.closest('.rsec__card'); const open = !card.classList.contains('is-expanded');
    card.classList.toggle('is-expanded', open); b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Hide Amenities' : 'View Amenities';
  }));
  $$('[data-gslider]').forEach((el) => {
    const t = $('.gslider__track', el);
    $$('[data-dir]', el).forEach((b) => b.addEventListener('click', () => {
      const w = t.clientWidth, max = t.scrollWidth - w - 2, d = +b.dataset.dir;
      let x = t.scrollLeft + d * w; if (d > 0 && t.scrollLeft >= max) x = 0; if (d < 0 && t.scrollLeft <= 2) x = t.scrollWidth;
      t.scrollTo({ left: x, behavior: reduce ? 'auto' : 'smooth' });
    }));
  });
  const lbLinks = $$('[data-lightbox]');
  if (lbLinks.length && window.HTMLDialogElement) {
    const dlg = document.createElement('dialog'); dlg.className = 'lbox'; dlg.setAttribute('aria-label', 'Photo viewer');
    dlg.innerHTML = '<figure class="lbox__fig"><img alt=""></figure><button class="lbox__close" type="button" aria-label="Close">✕</button><button class="lbox__prev" type="button" aria-label="Previous photo">‹</button><button class="lbox__next" type="button" aria-label="Next photo">›</button><span class="lbox__n" aria-live="polite"></span>';
    document.body.appendChild(dlg);
    const img = $('img', dlg); let set = [], i = 0;
    const show = (n) => { i = (n + set.length) % set.length; const a = set[i]; img.src = a.getAttribute('href'); img.alt = ($('img', a) || {}).alt || ''; $('.lbox__n', dlg).textContent = `${i + 1} / ${set.length}`; };
    lbLinks.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); set = lbLinks.filter((x) => x.dataset.lightbox === a.dataset.lightbox); show(set.indexOf(a)); dlg.showModal(); }));
    $('.lbox__close', dlg).onclick = () => dlg.close();
    $('.lbox__prev', dlg).onclick = () => show(i - 1);
    $('.lbox__next', dlg).onclick = () => show(i + 1);
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.classList.contains('lbox__fig')) dlg.close(); });
    dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
  }


  // ---- Venue menus: chips (desktop) / picker (phone) filter the list ----
  $$('[data-menu]').forEach((m) => {
    const secs = $$('.vmenu__list section', m), sel = $('[data-menu-select]', m);
    const show = (v) => { secs.forEach((s) => (s.hidden = v !== 'all' && s.dataset.cat !== v)); sel.value = v; const r = $$('input[type=radio]', m).find((x) => x.value === v); if (r) r.checked = true; $('.vmenu__list', m).scrollTop = 0; };
    $$('input[type=radio]', m).forEach((r) => r.addEventListener('change', () => show(r.value)));
    sel.addEventListener('change', () => show(sel.value));
  });


  // ---- Generic radio filters: gallery + Asheville guide ----
  const radioFilter = (name, items) => $$(`input[name=${name}]`).forEach((r) => r.addEventListener('change', () => items.forEach((li) => (li.hidden = r.value !== 'all' && li.dataset.cat !== r.value))));
  radioFilter('gal', $$('.gal__grid li'));
  radioFilter('gcat', $$('.places .place'));

  // ---- Events: lazy Tripleseat form in an isolated iframe ----
  const ts = $('[data-tripleseat]');
  if (ts) {
    new IntersectionObserver((es, io) => {
      if (!es.some((e) => e.isIntersecting)) return; io.disconnect();
      const f = document.createElement('iframe'); f.title = 'Event inquiry form'; f.src = '/tripleseat-form.html';
      ts.replaceChildren(f);
      addEventListener('message', (e) => { if (e.origin === location.origin && e.data && e.data.tsHeight) f.style.height = e.data.tsHeight + 'px'; });
    }, { rootMargin: '800px' }).observe(ts);
    if (/[?&]sent=1/.test(location.search)) $('.inquire__p').insertAdjacentHTML('afterend', '<p role="status"><strong>Thank you. Your inquiry is in, and our events team will be in touch shortly.</strong></p>');
  }

  // ---- Booking widget: sensible default dates, depart always after arrive ----
  const iso = (d) => d.toISOString().slice(0, 10);
  const addDay = (s, n) => { const d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  $$('[data-book-form]').forEach((f) => {
    const a = f.arrive, d = f.depart;
    const today = new Date(); const t = iso(new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())));
    a.min = t; d.min = addDay(t, 1);
    if (!a.value) a.value = t;
    if (!d.value) d.value = addDay(a.value, 1);
    a.addEventListener('change', () => { d.min = addDay(a.value, 1); if (!d.value || d.value <= a.value) d.value = addDay(a.value, 1); });
    f.addEventListener('submit', () => { window.dataLayer && dataLayer.push({ event: 'booking_search', arrive: a.value, depart: d.value }); });
  });

  // ---- Heart of Asheville: category filter + lazy Mapbox ----
  const heart = $('[data-heart]');
  if (heart) {
    const cards = $$('.card', heart);
    const list = $('.dest', heart);
    const select = $('[data-cat-select]', heart);
    let mapApi = null;
    const visible = () => cards.filter((c) => !c.hidden);
    const filter = (cat) => {
      cards.forEach((c) => { c.hidden = cat === 'near' ? !c.hasAttribute('data-near') : c.dataset.cat !== cat; c.classList.remove('is-active'); });
      list.scrollTo({ top: 0, left: 0 });
      if (select.value !== cat) select.value = cat;
      const r = $(`input[value="${CSS.escape(cat)}"]`, heart); if (r) r.checked = true;
      mapApi && mapApi.update(visible());
    };
    $$('input[name=cat]', heart).forEach((r) => r.addEventListener('change', () => filter(r.value)));
    select.addEventListener('change', () => filter(select.value));
    const activate = (c, fromMap) => {
      cards.forEach((x) => x.classList.toggle('is-active', x === c));
      if (fromMap) c.scrollIntoView({ block: 'nearest', inline: 'start', behavior: reduce ? 'auto' : 'smooth' });
      mapApi && mapApi.focus(c);
    };
    cards.forEach((c) => {
      c.addEventListener('click', () => activate(c));
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(c); } });
    });
    const mapEl = $('[data-map]', heart);
    const loadMap = () => {
      if (loadMap.done) return; loadMap.done = true;
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://api.mapbox.com/mapbox-gl-js/v3.3.0/mapbox-gl.css'; document.head.appendChild(css);
      const s = document.createElement('script'); s.src = 'https://api.mapbox.com/mapbox-gl-js/v3.3.0/mapbox-gl.js'; s.async = true;
      s.onload = () => { mapApi = initMap(mapEl, heart.dataset, (c) => activate(c, true), cards); mapApi.update(visible()); };
      document.head.appendChild(s);
    };
    new IntersectionObserver((es, io) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); loadMap(); } }, { rootMargin: '300px' }).observe(mapEl);
  }

  function initMap(el, d, onPick, cards) {
    const G = '#1F3A35', B = '#8B1A20', CREAM = '#F7F2EA';
    const hotel = [+d.lng, +d.lat];
    mapboxgl.accessToken = d.token;
    const map = new mapboxgl.Map({ container: el, style: 'mapbox://styles/mapbox/light-v10?optimize=true', center: hotel, zoom: 15, attributionControl: false, cooperativeGestures: matchMedia('(pointer: coarse)').matches });
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new mapboxgl.AttributionControl({ compact: true }));
    const pin = document.createElement('img'); pin.src = '/assets/svg/map-pin.svg'; pin.alt = 'The Flat Iron Hotel'; pin.style.width = '34px';
    new mapboxgl.Marker({ element: pin, anchor: 'bottom' }).setLngLat(hotel).addTo(map);
    let ready = false, pending = null, popup = null;
    const fc = (list) => ({ type: 'FeatureCollection', features: list.map((c) => ({ type: 'Feature', properties: { i: cards.indexOf(c), name: c.dataset.name }, geometry: { type: 'Point', coordinates: [+c.dataset.lng, +c.dataset.lat] } })) });
    map.on('load', () => {
      const st = el.querySelector('.map__static'); st && st.remove();
      map.addSource('pts', { type: 'geojson', data: fc([]), cluster: true, clusterRadius: 30, clusterMaxZoom: 13 });
      map.addSource('route', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addLayer({ id: 'route', type: 'line', source: 'route', paint: { 'line-color': '#539CE8', 'line-width': 4, 'line-dasharray': [1, 1.5] }, layout: { 'line-cap': 'round' } });
      map.addLayer({ id: 'cl', type: 'circle', source: 'pts', filter: ['has', 'point_count'], paint: { 'circle-color': G, 'circle-radius': ['step', ['get', 'point_count'], 16, 5, 22, 20, 28], 'circle-opacity': 0.9 } });
      map.addLayer({ id: 'cl-n', type: 'symbol', source: 'pts', filter: ['has', 'point_count'], layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-size': 13 }, paint: { 'text-color': CREAM } });
      map.addLayer({ id: 'pt', type: 'circle', source: 'pts', filter: ['!', ['has', 'point_count']], paint: { 'circle-color': ['case', ['==', ['get', 'i'], ['coalesce', ['feature-state', 'x'], -1]], B, G], 'circle-radius': 7, 'circle-stroke-width': 2, 'circle-stroke-color': CREAM } });
      map.on('click', 'pt', (e) => onPick(cards[e.features[0].properties.i]));
      map.on('click', 'cl', (e) => map.getSource('pts').getClusterExpansionZoom(e.features[0].properties.cluster_id, (err, z) => !err && map.easeTo({ center: e.features[0].geometry.coordinates, zoom: z })));
      ['pt', 'cl'].forEach((l) => { map.on('mouseenter', l, () => (map.getCanvas().style.cursor = 'pointer')); map.on('mouseleave', l, () => (map.getCanvas().style.cursor = '')); });
      ready = true; if (pending) api.update(pending);
    });
    const api = {
      update(list) {
        if (!ready) { pending = list; return; }
        map.getSource('pts').setData(fc(list));
        map.getSource('route').setData({ type: 'FeatureCollection', features: [] });
        popup && popup.remove();
        const b = new mapboxgl.LngLatBounds(hotel, hotel);
        list.forEach((c) => b.extend([+c.dataset.lng, +c.dataset.lat]));
        map.fitBounds(b, { padding: innerWidth < 768 ? { top: 90, bottom: 150, left: 40, right: 40 } : 60, maxZoom: 16, duration: reduce ? 0 : 800 });
      },
      focus(c) {
        if (!ready) return;
        const ll = [+c.dataset.lng, +c.dataset.lat];
        popup && popup.remove();
        const box = document.createElement('div'); box.className = 'fih-pb';
        const h = document.createElement('h3'); h.className = 'fih-pn'; h.textContent = c.dataset.name; box.append(h);
        if (c.dataset.url) { const a = document.createElement('a'); a.className = 'fih-pl'; a.href = c.dataset.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Visit Site'; box.append(a); }
        popup = new mapboxgl.Popup({ closeOnClick: false, focusAfterOpen: false, maxWidth: '300px', offset: 12 }).setLngLat(ll).setDOMContent(box).addTo(map);
        const bb = new mapboxgl.LngLatBounds(hotel, hotel).extend(ll);
        map.fitBounds(bb, { padding: innerWidth < 768 ? { top: 120, bottom: 180, left: 80, right: 80 } : 80, maxZoom: 17, duration: reduce ? 0 : 800 });
        fetch(`https://api.mapbox.com/directions/v5/mapbox/walking/${hotel.join(',')};${ll.join(',')}?geometries=geojson&access_token=${d.token}`)
          .then((r) => r.json()).then((j) => { const g = j.routes && j.routes[0] && j.routes[0].geometry; g && map.getSource('route').setData({ type: 'Feature', geometry: g }); }).catch(() => {});
      },
    };
    return api;
  }

  // ---- Footer: newsletter (Klaviyo) loads when the footer approaches ----
  const kl = $('[data-klaviyo]');
  if (kl && window.FI) {
    new IntersectionObserver((es, io) => {
      if (!es.some((e) => e.isIntersecting)) return; io.disconnect();
      const s = document.createElement('script'); s.async = true; s.src = `https://static.klaviyo.com/onsite/js/${FI.klaviyo}/klaviyo.js?company_id=${FI.klaviyo}`; document.head.appendChild(s);
    }, { rootMargin: '600px' }).observe(kl);
  }

  // ---- Consent (opt-out model as on the live site; honours Global Privacy Control) + GTM ----
  const KEY = 'fi-consent';
  const banner = $('#consent');
  let choice = null; try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (navigator.globalPrivacyControl && !choice) choice = 'deny';
  const loadGTM = () => {
    if (loadGTM.done || !window.FI || choice === 'deny') return; loadGTM.done = true;
    window.dataLayer = window.dataLayer || []; dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtm.js?id=${FI.gtm}`; document.head.appendChild(s);
  };
  const decide = (v) => { choice = v; try { localStorage.setItem(KEY, v); } catch (e) {} banner.hidden = true; if (v === 'accept') loadGTM(); };
  if (banner) {
    if (!choice) setTimeout(() => (banner.hidden = false), 1500);
    $$('[data-consent]').forEach((b) => b.addEventListener('click', () => (b.dataset.consent === 'open' ? (banner.hidden = false) : decide(b.dataset.consent))));
  }
  // analytics wait for a first interaction (or 4s) so they never block the first paint
  const kick = () => { ['scroll', 'pointerdown', 'keydown'].forEach((t) => removeEventListener(t, kick)); loadGTM(); };
  ['scroll', 'pointerdown', 'keydown'].forEach((t) => addEventListener(t, kick, { once: true, passive: true }));
  setTimeout(kick, 4000);
})();
