// Demo 1 — Modern Boutique
// Uses the shared framework for hero, header, lang, etc.,
// but renders gallery / videos / instagram with bespoke layouts:
//   - gallery: styled placeholder tiles (real photos to be supplied by client)
//   - videos:  horizontal scroll-snap carousel with prev/next + counter
//   - instagram: 3 large cards that cycle slides on hover, link to IG on click

PetShopKlodi.init({
  hero: { selector: '[data-hero]', count: 6, interval: 5000 }
});

(function () {
  const PATH = '/shared/';
  const $  = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const currentLang = () => (document.documentElement.lang === 'sq' ? 'sq' : 'en');

  function refreshI18n(lang) {
    const dict = window.TRANSLATIONS[lang];
    if (!dict) return;
    $$('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] != null) el.textContent = dict[k];
    });
  }

  // ============ Gallery placeholders ============
  const galleryTiles = [
    { cat: 'birds', icon: '🦜', tone: 'terracotta' },
    { cat: 'fish',  icon: '🐠', tone: 'sage' },
    { cat: 'shop',  icon: '🏪', tone: 'cream' },
    { cat: 'birds', icon: '🐦', tone: 'sage' },
    { cat: 'birds', icon: '🪶', tone: 'cream' },
    { cat: 'fish',  icon: '🐟', tone: 'terracotta' },
    { cat: 'shop',  icon: '🛒', tone: 'sage' },
    { cat: 'birds', icon: '🐤', tone: 'cream' },
    { cat: 'fish',  icon: '🐡', tone: 'sage' },
    { cat: 'shop',  icon: '📦', tone: 'terracotta' },
    { cat: 'birds', icon: '🕊️', tone: 'sage' },
    { cat: 'fish',  icon: '🌊', tone: 'cream' },
    { cat: 'shop',  icon: '🐾', tone: 'sage' },
    { cat: 'birds', icon: '🦜', tone: 'cream' },
    { cat: 'fish',  icon: '🐠', tone: 'terracotta' },
    { cat: 'shop',  icon: '🏬', tone: 'sage' }
  ];

  function renderPlaceholderGallery() {
    const host = $('[data-gallery]');
    if (!host) return;
    host.innerHTML = galleryTiles.map(t =>
      `<figure class="gal-item gal-placeholder gal-tone-${t.tone}" data-cat="${t.cat}">
         <span class="gal-ph-icon" aria-hidden="true">${t.icon}</span>
         <span class="gal-ph-label" data-i18n="placeholder.coming.${t.cat}"></span>
       </figure>`
    ).join('');
    $$('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = btn.getAttribute('data-filter');
        $$('[data-filter]').forEach(b => b.classList.toggle('is-active', b === btn));
        $$('.gal-item', host).forEach(el => {
          el.style.display = (f === 'all' || el.dataset.cat === f) ? '' : 'none';
        });
      });
    });
  }

  // ============ Videos carousel ============
  function renderVideoCarousel() {
    const host = $('[data-videos]');
    if (!host) return;
    const vids = window.MEDIA.videos.slice(0, 8);
    host.classList.remove('videos-grid');
    host.classList.add('vc-host');
    host.innerHTML = `
      <div class="video-carousel">
        <button class="vc-arrow vc-prev" type="button" aria-label="Previous">&#10094;</button>
        <div class="vc-track no-scrollbar" data-vc-track>
          ${vids.map(v => `
            <div class="vc-slide">
              <video preload="metadata" muted loop playsinline data-vc-video controls>
                <source src="${PATH}videos/${v}" type="video/mp4">
              </video>
            </div>
          `).join('')}
        </div>
        <button class="vc-arrow vc-next" type="button" aria-label="Next">&#10095;</button>
        <div class="vc-counter"><span data-vc-current>1</span> / ${vids.length}</div>
      </div>
    `;

    const track   = $('[data-vc-track]', host);
    const prev    = $('.vc-prev', host);
    const next    = $('.vc-next', host);
    const counter = $('[data-vc-current]', host);
    const slides  = $$('.vc-slide', track);
    const videos  = $$('video', track);

    const stepWidth = () => {
      const a = slides[0]?.getBoundingClientRect().width || 280;
      return a + 16; // gap
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -stepWidth(), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left:  stepWidth(), behavior: 'smooth' }));

    let scrollTimer;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const idx = Math.round(track.scrollLeft / stepWidth());
        counter.textContent = Math.min(slides.length, idx + 1);
      }, 90);
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          const v = en.target;
          if (en.isIntersecting && en.intersectionRatio > 0.55) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      }, { root: track, threshold: [0, 0.55, 1] });
      videos.forEach(v => io.observe(v));
    } else {
      videos.forEach(v => v.play().catch(() => {}));
    }
  }

  // ============ Instagram hover-slideshow cards ============
  function renderInstagramHoverTiles() {
    const host = $('[data-instagram]');
    if (!host) return;
    const igUrl = window.SHOP_INFO.instagramUrl;
    const cards = [
      { kickerKey: 'ig.kicker.birds', icon: '🦜', tones: ['terracotta', 'sage', 'cream', 'ink'] },
      { kickerKey: 'ig.kicker.fish',  icon: '🐠', tones: ['sage', 'cream', 'terracotta', 'ink'] },
      { kickerKey: 'ig.kicker.shop',  icon: '🏪', tones: ['cream', 'terracotta', 'ink', 'sage'] }
    ];
    const igSvg = `<svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true"><path d="M7.75 2A5.75 5.75 0 0 0 2 7.75v8.5A5.75 5.75 0 0 0 7.75 22h8.5A5.75 5.75 0 0 0 22 16.25v-8.5A5.75 5.75 0 0 0 16.25 2h-8.5Zm0 1.5h8.5A4.25 4.25 0 0 1 20.5 7.75v8.5a4.25 4.25 0 0 1-4.25 4.25h-8.5A4.25 4.25 0 0 1 3.5 16.25v-8.5A4.25 4.25 0 0 1 7.75 3.5ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 1.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm5.25-2.25a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg>`;

    host.innerHTML = cards.map(c => `
      <a class="ig-card" href="${igUrl}" target="_blank" rel="noopener" data-ig-card>
        <div class="ig-slides">
          ${c.tones.map((t, i) => `
            <div class="ig-slide ig-tone-${t} ${i === 0 ? 'is-active' : ''}">
              <span class="ig-slide-icon" aria-hidden="true">${c.icon}</span>
            </div>
          `).join('')}
        </div>
        <div class="ig-card-overlay">
          ${igSvg}
          <span class="ig-card-kicker" data-i18n="${c.kickerKey}"></span>
          <span class="ig-card-handle">@pet_shop_klodi_</span>
        </div>
      </a>
    `).join('');

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    $$('[data-ig-card]', host).forEach(card => {
      const slides = $$('.ig-slide', card);
      if (slides.length < 2 || reduceMotion) return;
      let timer = null, i = 0;
      const start = () => {
        if (timer) return;
        timer = setInterval(() => {
          slides[i].classList.remove('is-active');
          i = (i + 1) % slides.length;
          slides[i].classList.add('is-active');
        }, 900);
      };
      const stop = () => {
        clearInterval(timer); timer = null;
        slides.forEach((s, idx) => s.classList.toggle('is-active', idx === 0));
        i = 0;
      };
      card.addEventListener('mouseenter', start);
      card.addEventListener('mouseleave', stop);
      card.addEventListener('focus', start);
      card.addEventListener('blur', stop);
    });
  }

  // Render after framework init has set initial language
  renderPlaceholderGallery();
  renderVideoCarousel();
  renderInstagramHoverTiles();
  refreshI18n(currentLang());
})();
