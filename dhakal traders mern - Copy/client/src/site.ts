(() => {
  'use strict';

  const $ = <T extends Element = Element>(s: string): T | null => document.querySelector(s);
  const $$ = <T extends Element = Element>(s: string): NodeListOf<T> => document.querySelectorAll(s);

  const loader = $('#loader') as HTMLElement | null;
  const navbar = $('#navbar') as HTMLElement | null;
  const hamburger = $('#hamburger') as HTMLButtonElement | null;
  const navLinks = $('#navLinks') as HTMLElement | null;
  const backTop = $('#backTop') as HTMLButtonElement | null;

  let currentLang: 'ne' | 'en' = 'ne';
  let ticking = false;

  window.addEventListener('load', () => {
    window.setTimeout(() => {
      if (!loader) return;
      loader.classList.add('hidden');
      window.setTimeout(() => {
        if (loader) loader.style.display = 'none';
      }, 600);
    }, 1800);
  });

  window.setTimeout(() => {
    if (loader && !loader.classList.contains('hidden')) {
      loader.classList.add('hidden');
      window.setTimeout(() => (loader.style.display = 'none'), 600);
    }
  }, 4000);

  (window as any).switchLang = (lang: 'ne' | 'en') => {
    currentLang = lang;

    const btnNe = $('#btnNe');
    const btnEn = $('#btnEn');
    btnNe?.classList.toggle('active', lang === 'ne');
    btnEn?.classList.toggle('active', lang === 'en');

    $$<HTMLElement>('[data-ne][data-en]').forEach((el) => {
      const t = el.getAttribute(`data-${lang}`);
      if (t) el.innerHTML = t;
    });

    $$<HTMLInputElement | HTMLTextAreaElement>('[data-ph-ne][data-ph-en]').forEach((el) => {
      const ph = el.getAttribute(`data-ph-${lang}`);
      if (ph != null) el.placeholder = ph;
    });

    try {
      localStorage.setItem('dhakal-lang', lang);
    } catch {
      // ignore
    }
  };

  try {
    const s = localStorage.getItem('dhakal-lang');
    if (s === 'en' || s === 'ne') (window as any).switchLang(s);
  } catch {
    // ignore
  }

  hamburger?.addEventListener('click', () => {
    if (!navLinks || !hamburger) return;
    const o = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
    document.body.style.overflow = o ? 'hidden' : '';
  });

  (window as any).closeMenu = () => {
    navLinks?.classList.remove('open');
    hamburger?.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') (window as any).closeMenu?.();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 720) (window as any).closeMenu?.();
  });

  const sections = $$<HTMLElement>('section[id]');
  const navAnchors = $$<HTMLAnchorElement>('.nav-center a');

  window.addEventListener('scroll', () => {
    if (ticking) return;

    window.requestAnimationFrame(() => {
      const y = window.scrollY;

      navbar?.classList.toggle('scrolled', y > 80);
      backTop?.classList.toggle('show', y > 500);

      let cur = '';
      sections.forEach((s) => {
        if (y >= s.offsetTop - 130 && y < s.offsetTop + s.offsetHeight) cur = s.id;
      });

      navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
      ticking = false;
    });

    ticking = true;
  });

  // Reveal animations (safe even if none exist)
  const rObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;

        const p = e.target.parentElement;
        const sibs = p
          ? [...p.children].filter(
              (c) =>
                c.classList.contains('reveal') ||
                c.classList.contains('reveal-left') ||
                c.classList.contains('reveal-right') ||
                c.classList.contains('reveal-scale')
            )
          : [];

        const idx = sibs.indexOf(e.target as Element);
        window.setTimeout(() => (e.target as HTMLElement).classList.add('visible'), (idx >= 0 ? idx : 0) * 120);
        rObs.unobserve(e.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  const observeRevealEls = () => {
    $$<HTMLElement>('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach((el) => {
      const ds = (el as any).dataset as Record<string, string> | undefined;
      if (ds?.revealObserved === '1') return;
      if (ds) ds.revealObserved = '1';
      rObs.observe(el);
    });
  };

  // Initial scan (may run before React mounts)
  observeRevealEls();

  // Re-scan after mount/paint
  window.setTimeout(observeRevealEls, 0);
  window.setTimeout(observeRevealEls, 250);
  window.setTimeout(observeRevealEls, 1000);

  // Watch for React inserting new reveal elements
  if (document.body) {
    const mo = new MutationObserver(() => observeRevealEls());
    mo.observe(document.body, { childList: true, subtree: true });
  }

  function animateCounters() {
    $$<HTMLElement>('.stat-num').forEach((c) => {
      if ((c as any).dataset?.animated) return;

      const t = c.getAttribute(`data-${currentLang}`) || c.textContent || '';
      const m = t.match(/[\d०-९]+/);
      if (!m) return;

      const isDev = /[०-९]/.test(m[0]);
      const target = isDev
        ? parseInt(m[0].replace(/[०-९]/g, (d) => String('०१२३४५६७८९'.indexOf(d))), 10)
        : parseInt(m[0], 10);

      if (Number.isNaN(target) || target === 0) return;

      const suf = t.replace(m[0], '');
      let count = 0;
      const step = Math.max(1, Math.floor(target / 45));

      const iv = window.setInterval(() => {
        count += step;
        if (count >= target) {
          count = target;
          window.clearInterval(iv);
          (c as any).dataset.animated = 'true';
        }
        c.textContent = (isDev ? count.toString().replace(/[0-9]/g, (d) => '०१२३४५६७८९'[Number(d)]) : String(count)) + suf;
      }, 35);
    });
  }

  const sBar = $('.stats-bar');
  if (sBar) {
    const sObs = new IntersectionObserver(
      (e) => {
        e.forEach((en) => {
          if (!en.isIntersecting) return;
          window.setTimeout(animateCounters, 400);
          sObs.unobserve(en.target);
        });
      },
      { threshold: 0.3 }
    );
    sObs.observe(sBar);
  }

  (window as any).submitForm = () => {
    const n = $('#fname') as HTMLInputElement | null;
    const m = $('#fmsg') as HTMLTextAreaElement | null;
    const ne = $('#nameErr') as HTMLElement | null;
    const me = $('#msgErr') as HTMLElement | null;
    const btn = $('#submitBtn') as HTMLButtonElement | null;
    const suc = $('#formSuccess') as HTMLElement | null;

    if (!n || !m || !ne || !me || !btn || !suc) return;

    let v = true;
    [n, m].forEach((i) => i.classList.remove('error'));
    [ne, me].forEach((e) => e.classList.remove('show'));

    if (!n.value.trim()) {
      n.classList.add('error');
      ne.classList.add('show');
      n.focus();
      v = false;
    }

    if (!m.value.trim()) {
      m.classList.add('error');
      me.classList.add('show');
      if (v) m.focus();
      v = false;
    }

    if (!v) return;

    btn.disabled = true;
    btn.textContent = 'पठाउँदैछ...';

    window.setTimeout(() => {
      suc.classList.add('show');
      n.value = '';

      const phone = $('#fphone') as HTMLInputElement | null;
      if (phone) phone.value = '';

      const subject = $('#fsubject') as HTMLSelectElement | null;
      if (subject) subject.selectedIndex = 0;

      m.value = '';
      btn.disabled = false;
      btn.textContent = 'सन्देश पठाउनुहोस् →';
      window.setTimeout(() => suc.classList.remove('show'), 6000);
    }, 1500);
  };

  const fname = $('#fname') as HTMLInputElement | null;
  fname?.addEventListener('input', function () {
    this.classList.remove('error');
    $('#nameErr')?.classList.remove('show');
  });

  const fmsg = $('#fmsg') as HTMLTextAreaElement | null;
  fmsg?.addEventListener('input', function () {
    this.classList.remove('error');
    $('#msgErr')?.classList.remove('show');
  });

  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href') || '';
      const t = $(href);
      if (!t || !navbar) return;
      e.preventDefault();
      window.scrollTo({ top: (t as HTMLElement).offsetTop - navbar.offsetHeight - 15, behavior: 'smooth' });
      (window as any).closeMenu?.();
    });
  });

  $$<HTMLElement>('.prod').forEach((p) => {
    const em = p.querySelector<HTMLElement>('.prod-emoji');
    if (!em) return;

    p.addEventListener('mouseenter', () => {
      em.style.transform = 'scale(1.35) rotate(12deg)';
      em.style.transition = 'transform .35s cubic-bezier(.4,0,.2,1)';
    });

    p.addEventListener('mouseleave', () => {
      em.style.transform = 'scale(1) rotate(0)';
    });
  });

  const mc = $('.map-container');
  if (mc) {
    const mi = mc.querySelector<HTMLIFrameElement>('iframe');
    if (mi) {
      const s = mi.src;
      mi.removeAttribute('src');
      (mi as any).dataset.src = s;

      const mObs = new IntersectionObserver(
        (e) => {
          e.forEach((en) => {
            if (!en.isIntersecting) return;
            const i = (en.target as HTMLElement).querySelector<HTMLIFrameElement>('iframe');
            const ds = (i as any)?.dataset?.src as string | undefined;
            if (i && ds) {
              i.src = ds;
              delete (i as any).dataset.src;
            }
            mObs.unobserve(en.target);
          });
        },
        { threshold: 0.1, rootMargin: '200px' }
      );

      mObs.observe(mc);
    }
  }

  document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? 'ढकाल ट्रेडर्स — फर्कनुहोस्! 👋' : 'ढकाल ट्रेडर्स एण्ड सप्लायर्स | Dhakal Traders & Suppliers';
  });

  window.addEventListener('beforeprint', () => {
    $$<HTMLElement>('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach((el) => el.classList.add('visible'));
  });
})();

