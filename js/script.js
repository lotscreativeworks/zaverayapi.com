/* =========================================================
   ZAVERA MİMARLIK — script.js
   Framework yok. Tüm sayfalarda paylaşılan tek dosya.
   ========================================================= */
(function () {
  'use strict';

  var qs = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var qsa = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* =========================================================
     1. HEADER — scroll durumu + mobil hamburger menü
     ========================================================= */
  (function headerBehavior() {
    var header = qs('.site-header');
    if (!header) return;

    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var burger = qs('.hamburger');
    var overlay = qs('.mobile-overlay');
    if (burger && overlay) {
      var toggleMenu = function (open) {
        var isOpen = typeof open === 'boolean' ? open : !burger.classList.contains('is-open');
        burger.classList.toggle('is-open', isOpen);
        overlay.classList.toggle('is-open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
      };
      burger.addEventListener('click', function () { toggleMenu(); });
      qsa('.nav-link', overlay).forEach(function (link) {
        link.addEventListener('click', function () { toggleMenu(false); });
      });
    }
  })();

  /* =========================================================
     2. İMLEÇ TAKİPLİ PARILTI — .btn ve .nav-link
     ========================================================= */
  (function cursorGlow() {
    var targets = qsa('.btn, .nav-link');
    targets.forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        el.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
    });
  })();

  /* =========================================================
     3. i18n SİSTEMİ (TR ⇄ EN)
     ========================================================= */
  var ZAVERA_EN = {
    /* --- Ortak: header / footer --- */
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "whatsapp.label": "WhatsApp",
    "cta.planmeeting": "Book a Consultation",
    "footer.tagline": "Personalized interior architecture and project management for homes, offices and commercial spaces.",
    "footer.quicklinks": "Quick Links",
    "footer.services": "Services",
    "footer.contactcol": "Contact",
    "footer.copyright": "© 2026 Zavera Mimarlık. All rights reserved.",
    "footer.slogan": "We redesign space around the way you live.",

    /* --- Hizmet adları / açıklamaları (paylaşılan) --- */
    "svc.1.name": "Interior Space Design",
    "svc.1.short": "We shape plan, material and lighting decisions around how each space will actually be used.",
    "svc.2.name": "Concept Development",
    "svc.2.short": "We bring the idea to life through moodboards, 3D visualization and material palettes.",
    "svc.3.name": "Execution Management",
    "svc.3.short": "We take charge of site supervision, subcontractor coordination and scheduling.",
    "svc.4.name": "Furniture & Lighting",
    "svc.4.short": "We give each space a distinctive character with bespoke and curated furniture.",

    /* --- Anasayfa --- */
    "home.hero.eyebrow": "Interior Architecture & Living Space Design",
    "home.hero.title": "We redesign space around the way you <span class=\"text-accent\">live</span>.",
    "home.hero.desc": "Zavera Mimarlık offers personalized concept, execution and project management services for residential, office and commercial spaces. Every space tells the story of the person who will live in it.",
    "home.hero.btn1": "View Our Projects",
    "home.hero.btn2": "Message us on WhatsApp",
    "home.stats.label1": "Completed Projects",
    "home.stats.label2": "Years of Experience",
    "home.stats.label3": "Custom-Tailored Design",

    "home.services.eyebrow": "What We Do",
    "home.services.title": "Our Services",

    "home.how.eyebrow": "Process",
    "home.how.title": "How We Work",
    "step.1.title": "Discovery & Analysis",
    "step.1.desc": "We evaluate the space, your needs and budget together, and carry out measurements and an on-site survey.",
    "step.2.title": "Concept & Design",
    "step.2.desc": "We finalize the design with plan schemes, 3D visuals and a material palette, and present it for your approval.",
    "step.3.title": "Execution & Handover",
    "step.3.desc": "We manage the entire site process end-to-end and hand the space over to you, turnkey.",

    "home.projects.eyebrow": "Portfolio",
    "home.projects.title": "Featured Projects",

    "home.testimonials.eyebrow": "Testimonials",
    "home.testimonials.title": "What Our Clients Say",
    "testi.1.text": "They shared every step of the process with us; our office has become a space that truly reflects our brand.",
    "testi.1.role": "Office Project",
    "testi.2.text": "Their design approach considers both patient and staff experience. The result exceeded our expectations.",
    "testi.2.role": "Clinic Project",
    "testi.3.text": "When we received our villa, we saw that every detail was executed exactly as we discussed. A transparent, meticulous team.",
    "testi.3.role": "Villa Project",

    "home.cta.title": "Let's work together on your next project.",

    /* --- Hizmetler sayfası --- */
    "services.hero.eyebrow": "Our Services",
    "services.hero.title": "We bring the right expertise together for every space.",
    "services.hero.desc": "From the concept stage to turnkey delivery, we manage every step of the process in-house.",

    "svc.1.detail": "Before we reshape a space, we first understand how it will actually be lived in. From the plan scheme to material choices, from where natural light falls throughout the day to the lighting design, every decision is shaped by how the space will be used. Our goal is not only beauty, but spaces that make everyday life easier.",
    "svc.1.list.1": "Plan scheme and spatial optimization",
    "svc.1.list.2": "Material and texture selection",
    "svc.1.list.3": "Natural and artificial lighting design",
    "svc.1.list.4": "Color palette and decoration consultancy",

    "svc.2.detail": "Every project begins with a concept that speaks to both the space and the brand at once. We translate the idea into a concrete language through moodboards, 3D visualizations and material palettes; we don't move into execution until you approve.",
    "svc.2.list.1": "Moodboard and inspiration study",
    "svc.2.list.2": "3D visualization and rendering",
    "svc.2.list.3": "Material and furniture palette",
    "svc.2.list.4": "Revision and approval process",

    "svc.3.detail": "Once the design is approved, the process becomes our responsibility. We manage site supervision, subcontractor coordination and scheduling end-to-end, keeping you informed at every stage with regular reporting.",
    "svc.3.list.1": "Site supervision and inspection",
    "svc.3.list.2": "Subcontractor and supplier coordination",
    "svc.3.list.3": "Schedule and budget planning",
    "svc.3.list.4": "Turnkey handover",

    "svc.4.detail": "It is often the details that define a space's character. With bespoke furniture, curated pieces and lighting design, we give each space a distinctive identity that can't be replicated.",
    "svc.4.list.1": "Bespoke furniture design",
    "svc.4.list.2": "Curated furniture and accessory selection",
    "svc.4.list.3": "Functional and decorative lighting",
    "svc.4.list.4": "Installation and assembly supervision",

    "related.label": "Related Project",

    /* --- Projeler sayfası --- */
    "projects.hero.eyebrow": "Portfolio",
    "projects.hero.title": "A glimpse into the projects we've completed.",
    "projects.hero.desc": "Below you can explore a selection of the residential, office and commercial projects we've brought to life.",
    "filter.all": "All",
    "filter.office": "Office & Commercial",
    "filter.villa": "Villa",
    "proj.cat.office": "Office & Commercial",
    "proj.cat.villa": "Villa",
    "proj.loc": "Istanbul, Turkey",

    /* --- Proje detay sayfaları --- */
    "back.toprojects": "← Back to Projects",
    "proj.gungorler.eyebrow": "Commercial · Office",
    "proj.gungorler.desc": "For Güngörler Global's headquarters in Istanbul, we designed a scheme that carries the corporate identity into the space while prioritizing employee comfort. Open office areas, meeting rooms and shared spaces were unified under a single design language.",
    "proj.lema.eyebrow": "Commercial · Clinic",
    "proj.lema.desc": "For the Lema Klinik project, we combined a calm, hygienic atmosphere that builds patient trust with a functional layout that lets staff work efficiently throughout the day. Material choices balanced easy maintenance with aesthetics.",
    "proj.villa.eyebrow": "Residential · Villa",
    "proj.villa.desc": "In this villa project, designed for a family in Istanbul, we brought together spacious living areas with natural materials and a warm color palette. Every room was shaped around the family's daily rhythm.",
    "proj.ofis.eyebrow": "Commercial · Office",
    "proj.ofis.desc": "In this office project, we combined flexible work areas with a design language aligned with the corporate identity. We managed the execution process end-to-end, from site supervision to turnkey delivery.",
    "meta.category": "Category",
    "meta.location": "Location",

    "proj.cta.title": "The next project could be yours.",
    "proj.cta.btn1": "Get in Touch",
    "proj.cta.btn2": "View Other Projects",

    /* --- Hakkımızda --- */
    "about.hero.eyebrow": "About Us",
    "about.hero.title": "We don't begin designing until we understand the space.",
    "about.hero.desc": "The story, founding philosophy and approach of Zavera Mimarlık.",
    "about.founder.title": "Founder",
    "about.p1": "Zavera Mimarlık was founded as an interior architecture studio that treats a space not merely as four walls, but as a story to be lived. We begin every project by genuinely getting to know the people who will spend their time there.",
    "about.p2": "The studio's founder, architect Vahab Zakeri, embraces a design philosophy that always puts function before aesthetics. In his view, a beautiful space is first and foremost a space that works correctly — aesthetics are built on top of that correct functioning.",
    "about.p3": "From the concept stage to execution, from material selection to site supervision, we run the entire process with our own team. This means every promise made in the design is met with the same care on site.",
    "about.p4": "Every project we've completed to date in residential, office and commercial spaces has been shaped by the same principle: never begin designing before understanding the space. At Zavera Mimarlık, our goal is to create spaces where you feel you truly belong.",
    "value.1.title": "Material Sensitivity",
    "value.1.desc": "We evaluate every material together with its texture, durability and the feeling it brings to the space.",
    "value.2.title": "Function Before Aesthetics",
    "value.2.desc": "We design spaces that work correctly, not just ones that look good; aesthetics are built on top of that.",
    "value.3.title": "Transparent Process",
    "value.3.desc": "We keep you informed about budget, schedule and progress at every step of the process.",
    "value.4.title": "On-Site Supervision",
    "value.4.desc": "We are regularly present on site, ensuring the execution stays true to the design.",
    "about.cta.title": "Take the first step to talk about your project.",

    /* --- İletişim --- */
    "contact.hero.eyebrow": "Contact",
    "contact.hero.title": "Let's talk about your project.",
    "contact.hero.desc": "You can reach us using the information below, or fill out the form to message us quickly on WhatsApp.",
    "info.phone": "Phone",
    "info.whatsapp": "WhatsApp",
    "info.email": "Email",
    "info.location": "Location",
    "info.hours": "Working Hours",
    "info.hours.value": "Open every day — 24/7",
    "contact.map.eyebrow": "Location",
    "contact.map.title": "Find Us on the Map",
    "contact.map.directions": "Get Directions",
    "info.location.value": "Istanbul, Turkey",
    "form.name": "Full Name",
    "form.phone": "Phone",
    "form.email": "Email",
    "form.service": "Service You're Interested In",
    "form.service.placeholder": "Select a service",
    "form.service.other": "Other",
    "form.message": "Your Message",
    "form.submit": "Send via WhatsApp",
    "form.note": "When you submit the form, you'll be redirected to WhatsApp — no data is stored on any server.",
    "form.name.placeholder": "Your full name",
    "form.phone.placeholder": "05XX XXX XX XX",
    "form.email.placeholder": "example@email.com",
    "form.message.placeholder": "Tell us briefly about your project..."
  };

  var trCache = new WeakMap();
  var placeholderCache = new WeakMap();
  var CURRENT_LANG = 'tr';

  function applyLanguage(lang) {
    CURRENT_LANG = lang;
    document.documentElement.setAttribute('lang', lang);

    qsa('[data-i18n]').forEach(function (el) {
      if (!trCache.has(el)) trCache.set(el, el.innerHTML);
      if (lang === 'en') {
        var key = el.getAttribute('data-i18n');
        el.innerHTML = ZAVERA_EN.hasOwnProperty(key) ? ZAVERA_EN[key] : trCache.get(el);
      } else {
        el.innerHTML = trCache.get(el);
      }
    });

    qsa('[data-i18n-placeholder]').forEach(function (el) {
      if (!placeholderCache.has(el)) placeholderCache.set(el, el.getAttribute('placeholder') || '');
      if (lang === 'en') {
        var key = el.getAttribute('data-i18n-placeholder');
        el.setAttribute('placeholder', ZAVERA_EN.hasOwnProperty(key) ? ZAVERA_EN[key] : placeholderCache.get(el));
      } else {
        el.setAttribute('placeholder', placeholderCache.get(el));
      }
    });

    qsa('.lang-toggle button').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  }

  (function i18nInit() {
    qsa('.lang-toggle button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang'));
      });
    });
  })();

  /* =========================================================
     4. SCROLL-REVEAL (.reveal, .reveal-group, .timeline)
     ========================================================= */
  (function revealInit() {
    var els = qsa('.reveal, .reveal-group, .timeline');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -60px 0px' });

    els.forEach(function (el) { observer.observe(el); });
  })();

  /* =========================================================
     5. SAYAÇ ANİMASYONU — .stat-num [data-count]
     ========================================================= */
  (function counterInit() {
    var counters = qsa('[data-count]');
    if (!counters.length) return;

    var animate = function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var duration = 1600;
      var start = null;

      var step = function (ts) {
        if (start === null) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target;
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    counters.forEach(function (el) { observer.observe(el); });
  })();

  /* =========================================================
     6. MEDYA YER TUTUCU — görsel/video 404 olursa zarif fallback
     ========================================================= */
  (function mediaFallback() {
    document.addEventListener('error', function (e) {
      var t = e.target;
      if (!t || (t.tagName !== 'IMG' && t.tagName !== 'VIDEO' && t.tagName !== 'SOURCE')) return;
      var frame = t.closest ? t.closest('.media-frame') : null;
      if (frame) frame.classList.add('is-empty');

      if (t.id === 'lightboxImg') {
        var stage = t.closest('.lightbox-stage');
        if (stage) stage.classList.add('is-broken');
      }
    }, true);
  })();

  /* =========================================================
     7. PROJE FİLTRELEME (projeler.html)
     ========================================================= */
  (function filterInit() {
    var buttons = qsa('.filter-btn');
    var cards = qsa('.project-card[data-category]');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');
        cards.forEach(function (card) {
          var match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  })();

  /* =========================================================
     8. LIGHTBOX GALERİSİ (proje detay sayfaları)
     Her galeri, en yakın .gallery-grid/.gallery-masonry kapsayıcısına
     scope'lanır — aynı sayfada birden fazla galeri olsa da karışmaz.
     ========================================================= */
  (function lightboxInit() {
    var galleries = qsa('.gallery-grid, .gallery-masonry');
    if (!galleries.length) return;

    var lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML =
      '<div class="lightbox-stage">' +
        '<img id="lightboxImg" src="" alt="">' +
        '<div class="lightbox-placeholder">' +
          '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.4"/><circle cx="8.5" cy="9.5" r="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M21 16l-5.5-5.5a1.5 1.5 0 0 0-2.12 0L4 19" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '<em id="lightboxPlaceholderLabel"></em>' +
        '</div>' +
        '<button type="button" class="lightbox-close" aria-label="Kapat"><svg viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>' +
        '<button type="button" class="lightbox-prev" aria-label="Önceki"><svg viewBox="0 0 20 20" fill="none"><path d="M12 4l-6 6 6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button type="button" class="lightbox-next" aria-label="Sonraki"><svg viewBox="0 0 20 20" fill="none"><path d="M8 4l6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<div class="lightbox-counter" id="lightboxCounter"></div>' +
      '</div>';
    document.body.appendChild(lightbox);

    var imgEl = qs('#lightboxImg', lightbox);
    var labelEl = qs('#lightboxPlaceholderLabel', lightbox);
    var counterEl = qs('#lightboxCounter', lightbox);
    var stageEl = qs('.lightbox-stage', lightbox);

    var activeImages = [];
    var activeIndex = 0;

    function showImage(i) {
      activeIndex = (i + activeImages.length) % activeImages.length;
      var src = activeImages[activeIndex];
      stageEl.classList.remove('is-broken');
      imgEl.classList.remove('is-active');
      setTimeout(function () {
        imgEl.src = src;
        labelEl.textContent = src.split('/').pop();
        imgEl.classList.add('is-active');
      }, 220);
      counterEl.textContent = (activeIndex + 1) + ' / ' + activeImages.length;
    }

    function openLightbox(images, index) {
      activeImages = images;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      showImage(index);
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    galleries.forEach(function (gallery) {
      var items = qsa('.gallery-item', gallery);
      var images = items.map(function (item) {
        var img = item.querySelector('img');
        return img ? img.getAttribute('src') : '';
      });
      items.forEach(function (item, index) {
        item.addEventListener('click', function () { openLightbox(images, index); });
      });
    });

    qs('.lightbox-close', lightbox).addEventListener('click', closeLightbox);
    qs('.lightbox-prev', lightbox).addEventListener('click', function () { showImage(activeIndex - 1); });
    qs('.lightbox-next', lightbox).addEventListener('click', function () { showImage(activeIndex + 1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showImage(activeIndex - 1);
      if (e.key === 'ArrowRight') showImage(activeIndex + 1);
    });
  })();

  /* =========================================================
     9. İLETİŞİM FORMU → WhatsApp yönlendirmesi
     ========================================================= */
  (function contactFormInit() {
    var form = qs('#contactForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = qs('#fName', form).value.trim();
      var phone = qs('#fPhone', form).value.trim();
      var email = qs('#fEmail', form).value.trim();
      var serviceSelect = qs('#fService', form);
      var service = serviceSelect.options[serviceSelect.selectedIndex] ? serviceSelect.options[serviceSelect.selectedIndex].text : '';
      var message = qs('#fMessage', form).value.trim();

      var text;
      if (CURRENT_LANG === 'en') {
        text = 'Hello Zavera Mimarlık, I would like to get information.\n\n' +
          'Name: ' + name + '\n' +
          'Phone: ' + phone + '\n' +
          'Email: ' + email + '\n' +
          'Service: ' + service + '\n' +
          'Message: ' + message;
      } else {
        text = 'Merhaba Zavera Mimarlık, bilgi almak istiyorum.\n\n' +
          'Ad Soyad: ' + name + '\n' +
          'Telefon: ' + phone + '\n' +
          'E-posta: ' + email + '\n' +
          'İlgilendiği Hizmet: ' + service + '\n' +
          'Mesaj: ' + message;
      }

      var url = 'https://wa.me/905352792301?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
    });
  })();

})();
