(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const progressBar = document.querySelector('.scroll-progress span');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const menuLinks = document.querySelectorAll('.mobile-link');
  const dialog = document.getElementById('project-dialog');
  const closeDialogButton = document.querySelector('.dialog-close');
  const year = document.getElementById('current-year');

  if (year) year.textContent = String(new Date().getFullYear());

  // One-time-per-tab multilingual intro. The page remains usable if GSAP is unavailable.
  const introLoader = document.getElementById('intro-loader');
  const introGreetings = introLoader ? [...introLoader.querySelectorAll('.intro-greeting')] : [];
  const leaveIntro = () => {
    if (!introLoader) return;
    try { window.sessionStorage.setItem('sjdplus-intro-seen', '1'); } catch (_) {}
    body.classList.remove('intro-active');
    if (window.gsap && !prefersReducedMotion) {
      window.gsap.to(introLoader, {
        yPercent:-100, borderBottomLeftRadius:'50%', borderBottomRightRadius:'50%',
        duration:0.95, ease:'power4.inOut', onComplete:() => introLoader.remove()
      });
    } else {
      introLoader.style.transition = 'transform .8s cubic-bezier(.77,0,.18,1), border-radius .8s ease';
      introLoader.style.transform = 'translateY(-100%)';
      introLoader.style.borderRadius = '0 0 50% 50% / 0 0 7% 7%';
      window.setTimeout(() => introLoader.remove(), 850);
    }
  };
  const runIntro = () => {
    if (!introLoader) return;
    let alreadySeen = false;
    try { alreadySeen = window.sessionStorage.getItem('sjdplus-intro-seen') === '1'; } catch (_) {}
    if (alreadySeen) { introLoader.remove(); return; }
    body.classList.add('intro-active');
    if (prefersReducedMotion) { window.setTimeout(leaveIntro, 280); return; }
    if (window.gsap && introGreetings.length) {
      window.gsap.set(introGreetings, {yPercent:110, opacity:0, filter:'blur(12px)'});
      const introTimeline = window.gsap.timeline({onComplete:leaveIntro});
      introGreetings.forEach((greeting, index) => {
        introTimeline.to(greeting, {yPercent:0, opacity:1, filter:'blur(0px)', duration:0.4, ease:'power3.out'}, index === 0 ? 0 : '+=0.04');
        introTimeline.to(greeting, {yPercent:-112, opacity:0, filter:'blur(10px)', duration:0.28, ease:'power2.in'}, '+=0.12');
      });
    } else {
      let index = 0;
      const showNext = () => {
        introGreetings.forEach((item, itemIndex) => {
          item.style.opacity = itemIndex === index ? '1' : '0';
          item.style.transform = itemIndex === index ? 'translateY(0)' : 'translateY(110%)';
          item.style.filter = 'none';
        });
        index += 1;
        if (index < introGreetings.length) window.setTimeout(showNext, 430);
        else window.setTimeout(leaveIntro, 430);
      };
      if (introGreetings.length) showNext(); else leaveIntro();
    }
  };
  runIntro();

  // Smooth scrolling: Lenis is progressive enhancement; native scrolling remains the fallback.
  let lenis = null;
  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.15 });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); window.requestAnimationFrame(raf); };
      window.requestAnimationFrame(raf);
    }
  }

  // Mobile navigation.
  const setMenu = (open) => {
    menuToggle?.setAttribute('aria-expanded', String(open));
    mobileMenu?.setAttribute('aria-hidden', String(!open));
    if (mobileMenu) mobileMenu.inert = !open;
    mobileMenu?.classList.toggle('is-open', open);
    body.classList.toggle('menu-open', open);
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open) menuLinks[0]?.focus({ preventScroll: true });
    else menuToggle?.focus({ preventScroll: true });
  };
  menuToggle?.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });
  menuLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') setMenu(false);
  });

  // Scroll progress indicator.
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, amount))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Editorial reveal motion with a native observer fallback.
  const revealTargets = document.querySelectorAll('.reveal-up, .reveal-lines');
  if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.set('.hero .reveal-up', { y: 22, opacity: 0 });
    window.gsap.to('.hero .reveal-up', { y: 0, opacity: 1, duration: 1.05, stagger: 0.12, ease: 'power3.out', delay: 0.12 });
    window.gsap.from('.hero-media', { opacity: 0, duration: 1.15, ease: 'power2.out', delay: 0.05 });
    revealTargets.forEach((element) => {
      if (element.closest('.hero')) return;
      window.gsap.to(element, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true }
      });
    });
    window.gsap.utils.toArray('.project-card').forEach((card) => {
      window.gsap.from(card.querySelector('.project-info'), {
        y: 12,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: card, start: 'top 90%', once: true }
      });
    });
  } else if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'none';
        activeObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => { element.style.opacity = '1'; element.style.transform = 'none'; });
  }

  // Custom cursor, enabled only on devices with a precise pointer.
  const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  if (finePointer && !prefersReducedMotion && cursorDot && cursorRing) {
    body.classList.add('has-custom-cursor');
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let ringX = pointerX;
    let ringY = pointerY;
    window.addEventListener('pointermove', (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      cursorDot.style.left = `${pointerX}px`;
      cursorDot.style.top = `${pointerY}px`;
    }, { passive: true });
    const followCursor = () => {
      ringX += (pointerX - ringX) * 0.16;
      ringY += (pointerY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      window.requestAnimationFrame(followCursor);
    };
    window.requestAnimationFrame(followCursor);
    document.querySelectorAll('[data-cursor]').forEach((element) => {
      element.addEventListener('pointerenter', () => {
        cursorRing.classList.toggle('is-view', element.dataset.cursor === 'view');
      });
      element.addEventListener('pointerleave', () => cursorRing.classList.remove('is-view'));
    });
  }

  // Project descriptions: deliberately concise, with the role and focus made explicit.
  const projects = {
    pakat: {
      number: '01 / 04',
      title: 'Pakat',
      subtitle: 'A digital marketplace built around local discovery.',
      description: 'Pakat is a marketplace concept focused on giving people and businesses in Afghanistan a clear, modern digital showcase. The product brings discovery, seller identity, and direct buyer–seller communication into one considered experience.',
      focus: 'Product direction, UX/UI design, marketplace engineering.',
      tech: 'Next.js, TypeScript, PostgreSQL, Supabase, Cloudflare.'
    },
    saraf: {
      number: '02 / 04',
      title: 'Saraf',
      subtitle: 'A digital exchange experience for everyday currency flows.',
      description: 'Saraf brings exchange information and transactional workflows into a Telegram-first experience. The focus is on clear rates, dependable order handling, and a simpler path between customers and exchange managers.',
      focus: 'Product engineering, bot workflows, Mini App experience.',
      tech: 'Telegram Mini Apps, JavaScript, Node.js, serverless architecture.'
    },
    fxb: {
      number: '03 / 04',
      title: 'FXB',
      subtitle: 'An intelligent trading system for MetaTrader 5.',
      description: 'FXB explores the engineering behind adaptive algorithmic trading: market data, decision logic, risk controls, execution, and learning loops. It is an ongoing systems project where reliability and explainable behaviour matter as much as strategy.',
      focus: 'Algorithmic systems, execution architecture, research and tooling.',
      tech: 'Python, MetaTrader 5, reinforcement-learning concepts, Supabase.'
    },
    fxc: {
      number: '04 / 04',
      title: 'FXC',
      subtitle: 'A visual trading journal that makes consistency easier to see.',
      description: 'FXC is a trading journal centred on a calendar view, daily outcomes, and a clean record of performance. Its goal is to make reflection a natural part of a trader’s routine rather than another complicated workflow.',
      focus: 'Product design, frontend engineering, data visualisation.',
      tech: 'React, TypeScript, Supabase, Vercel.'
    }
  };

  const dialogFields = {
    number: document.getElementById('dialog-number'),
    title: document.getElementById('dialog-title'),
    subtitle: document.getElementById('dialog-subtitle'),
    description: document.getElementById('dialog-description'),
    focus: document.getElementById('dialog-focus'),
    tech: document.getElementById('dialog-tech')
  };
  let lastProjectTrigger = null;
  document.querySelectorAll('[data-project]').forEach((button) => {
    button.addEventListener('click', () => {
      const project = projects[button.dataset.project];
      if (!project || !dialog) return;
      lastProjectTrigger = button;
      Object.entries(dialogFields).forEach(([key, field]) => { if (field) field.textContent = project[key]; });
      dialog.showModal();
      body.classList.add('dialog-open');
      if (lenis) lenis.stop();
      closeDialogButton?.focus({ preventScroll: true });
    });
  });
  const closeDialog = () => {
    if (dialog?.open) dialog.close();
  };
  closeDialogButton?.addEventListener('click', closeDialog);
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog?.addEventListener('close', () => {
    body.classList.remove('dialog-open');
    if (lenis && menuToggle?.getAttribute('aria-expanded') !== 'true') lenis.start();
    lastProjectTrigger?.focus({ preventScroll: true });
  });

  // Keep video playback lightweight and respectful of browser power-saving behaviour.
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    heroVideo.muted = true;
    const playVideo = () => heroVideo.play().catch(() => { /* Poster remains visible if autoplay is blocked. */ });
    if (!prefersReducedMotion) playVideo();
    else heroVideo.removeAttribute('autoplay');
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) heroVideo.pause();
      else if (!prefersReducedMotion) playVideo();
    });
  }
})();