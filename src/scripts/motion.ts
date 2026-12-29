import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');

  if (prefersReduced) {
    document.documentElement.classList.remove('js-reveal-ready');
    reveals.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  // Hero entrance (visible desde frame 0 para legibilidad y contraste inmediatos)
  const heroEls = gsap.utils.toArray<HTMLElement>('[data-hero]');
  if (heroEls.length > 0) {
    gsap.fromTo(
      heroEls,
      { y: 18 },
      {
        y: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );
  }

  // Scroll-triggered reveals
  reveals.forEach((el) => {
    const delay = Number(el.dataset.revealDelay || 0);
    gsap.fromTo(
      el,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
      }
    );
  });

  // Parallax sutil para imágenes / mockups marcados con data-parallax
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const shift = Number(el.dataset.parallax || -28);
    gsap.to(el, {
      y: shift,
      ease: 'none',
      scrollTrigger: {
        trigger: el.parentElement || el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
  });

  // Contadores numéricos reales
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.countSuffix || '';
    const state = { val: 0 };
    gsap.to(state, {
      val: target,
      duration: 1.05,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
      onUpdate: () => {
        el.textContent = `${Math.round(state.val)}${suffix}`;
      },
      onComplete: () => {
        el.textContent = `${target}${suffix}`;
      },
    });
  });

  // Barras de datos que crecen al entrar en pantalla
  gsap.utils.toArray<HTMLElement>('[data-bar]').forEach((el) => {
    const target = el.dataset.bar || '0%';
    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.85,
        ease: 'power3.out',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      }
    );
    el.style.width = target;
  });

  // Ensure hero / visible reveals never get stuck
  setTimeout(() => {
    ScrollTrigger.refresh();
  }, 120);
}

