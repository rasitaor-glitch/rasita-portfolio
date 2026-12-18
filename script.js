/* ==========================================
   RASITA PORTFOLIO — Interactions
   Vanilla JavaScript
   ========================================== */
(function () {
  'use strict';

  /* ---------- Hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const header = document.getElementById('site-header');

  function setMenu(open) {
    if (!hamburger || !navMenu) return;
    hamburger.classList.toggle('is-open', open);
    navMenu.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      setMenu(!navMenu.classList.contains('is-open'));
    });

    // Close menu when a nav link is clicked
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    // Close menu on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMenu(false);
        hamburger.focus();
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (navMenu.classList.contains('is-open') &&
          !navMenu.contains(e.target) &&
          !hamburger.contains(e.target)) {
        setMenu(false);
      }
    });
  }

  /* ---------- Smooth scroll with header offset ---------- */
  function getHeaderOffset() {
    return header ? header.offsetHeight + 12 : 80;
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#' || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      setMenu(false);

      const top = target.getBoundingClientRect().top + window.pageYOffset - getHeaderOffset();
      window.scrollTo({ top: top, behavior: 'smooth' });

      // Update hash without jumping
      if (history.replaceState) {
        history.replaceState(null, '', targetId);
      }
    });
  });

  /* ---------- Header scroll shadow ---------- */
  function onScroll() {
    if (!header) return;
    if (window.pageYOffset > 12) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Active nav highlighting ---------- */
  const navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav-menu a[href^="#"]')
  );
  const sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          const isActive = link.getAttribute('href') === '#' + entry.target.id;
          link.style.background = isActive ? '#fff' : '';
          link.style.color = isActive ? '#1F3F93' : '';
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- Scroll reveal transitions ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.08
    });

    revealElements.forEach(function (el, index) {
      // Stagger children of grids/cards slightly
      const parent = el.parentElement;
      if (parent && parent.querySelectorAll(':scope > .reveal').length > 1) {
        el.style.transitionDelay = (index % 4) * 80 + 'ms';
      }
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Subtle parallax for hero decor (decorative only) ---------- */
  const heroDecor = document.querySelectorAll('.hero-bg-decor .decor');
  if (heroDecor.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight * 1.2) {
          heroDecor.forEach(function (el, i) {
            const speed = 0.08 + (i % 3) * 0.04;
            el.style.marginTop = (scrolled * speed) + 'px';
          });
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Video play/pause when offscreen (performance) ---------- */
  const videos = document.querySelectorAll('video');
  if ('IntersectionObserver' in window && videos.length) {
    const videoObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        const v = entry.target;
        if (entry.isIntersecting) {
          // Preload metadata only; do not autoplay
          if (v.readyState === 0) v.load();
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: 0.25 });
    videos.forEach(function (v) { videoObserver.observe(v); });
  }
})();
