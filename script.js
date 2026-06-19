(() => {
  'use strict';

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const root = document.documentElement;

  // ---------- Theme ----------
  const storedTheme = localStorage.getItem('memin-theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = storedTheme || (systemDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initialTheme);

  const themeToggle = $('#themeToggle');
  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('memin-theme', next);
  });

  // ---------- Navbar scroll ----------
  const nav = $('#nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---------- Mobile menu ----------
  const burger = $('#burger');
  const menu = $('.nav__menu');
  burger?.addEventListener('click', () => {
    const open = menu?.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open || false));
  });
  $$('.nav__link').forEach((link) =>
    link.addEventListener('click', () => {
      menu?.classList.remove('is-open');
      burger?.setAttribute('aria-expanded', 'false');
    })
  );

  // ---------- Year ----------
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Back to top ----------
  $('#backTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  // ---------- Typing effect ----------
  const typeTarget = $('#typeTarget');
  if (typeTarget && !prefersReducedMotion) {
    const phrases = ['构建优雅的界面。', '雕刻流畅的交互。', '编写可靠的系统。', '创造愉悦的体验。'];
    let p = 0, i = 0, deleting = false;

    const tick = () => {
      const phrase = phrases[p];
      if (!deleting) {
        i++;
        typeTarget.textContent = phrase.slice(0, i);
        if (i === phrase.length) {
          deleting = true;
          setTimeout(tick, 1400);
          return;
        }
      } else {
        i--;
        typeTarget.textContent = phrase.slice(0, i);
        if (i === 0) {
          deleting = false;
          p = (p + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 40 : 90);
    };
    setTimeout(tick, 600);
  }

  // ---------- Counter ----------
  const counters = $$('[data-count]');
  const formatCount = (val, target) => {
    if (target === '∞') return '∞';
    const num = Math.floor(val);
    return num >= 1000 ? num.toLocaleString() : String(num);
  };
  const animateCounter = (el) => {
    const raw = el.dataset.count;
    if (raw === '∞') { el.textContent = '∞'; return; }
    const target = parseInt(raw, 10);
    if (Number.isNaN(target)) return;
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatCount(target * eased, raw);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = formatCount(target, raw);
    };
    requestAnimationFrame(step);
  };

  // ---------- Reveal on scroll ----------
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          setTimeout(() => el.classList.add('is-in'), idx * 60);
          io.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    $$('.reveal').forEach((el) => io.observe(el));

    if (!prefersReducedMotion) {
      const countIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              countIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((el) => countIO.observe(el));
    } else {
      counters.forEach((el) => (el.textContent = el.dataset.count === '∞' ? '∞' : el.dataset.count));
    }
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-in'));
    counters.forEach((el) => (el.textContent = el.dataset.count === '∞' ? '∞' : el.dataset.count));
  }

  // ---------- Subtle parallax on blobs ----------
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    const blobs = $$('.hero__blob');
    let raf = null;
    let tx = 0, ty = 0;
    window.addEventListener('mousemove', (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 30;
      ty = (e.clientY / window.innerHeight - 0.5) * 30;
      if (!raf) raf = requestAnimationFrame(() => {
        blobs.forEach((b, i) => {
          const factor = i === 0 ? 1 : -1;
          b.style.transform = `translate(${tx * factor}px, ${ty * factor}px)`;
        });
        raf = null;
      });
    }, { passive: true });
  }
})();
