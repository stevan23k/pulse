import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
  const heroEls = gsap.utils.toArray<HTMLElement>('[data-hero]');

  if (prefersReduced) {
    reveals.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  // Hero: siempre visible (opacity 1), solo desplazamiento sutil hacia arriba
  if (heroEls.length > 0) {
    gsap.fromTo(
      heroEls,
      { y: 18 },
      {
        y: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        onComplete: () => {
          heroEls.forEach((el) => {
            el.style.transform = 'none';
          });
        },
      }
    );
  }

  // Secciones al hacer scroll:
  // No usamos ninguna clase CSS que fije opacity: 0.
  // Si el elemento ya está visible en pantalla se anima al instante;
  // al terminar queda fijado explícitamente en opacity: 1 (sin clearProps de opacity).
  reveals.forEach((el) => {
    const delay = Number(el.dataset.revealDelay || 0);
    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight * 0.92;

    if (alreadyVisible) {
      gsap.fromTo(
        el,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          delay,
          ease: 'power3.out',
          onComplete: () => {
            el.style.opacity = '1';
            el.style.transform = 'none';
          },
        }
      );
    } else {
      gsap.set(el, { opacity: 0, y: 24 });
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.58,
            delay,
            ease: 'power3.out',
            onComplete: () => {
              el.style.opacity = '1';
              el.style.transform = 'none';
            },
          });
        },
      });
    }
  });

  // Contadores numéricos (siempre terminan en el número exacto)
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.countSuffix || '';
    const state = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(state, {
          val: target,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(state.val)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${target}${suffix}`;
          },
        });
      },
    });
  });

  // Barras de progreso
  gsap.utils.toArray<HTMLElement>('[data-bar]').forEach((el) => {
    const target = el.dataset.bar || '0%';
    el.style.width = target;
    gsap.set(el, { scaleX: 0, transformOrigin: 'left center' });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          scaleX: 1,
          duration: 0.75,
          ease: 'power3.out',
          onComplete: () => {
            el.style.transform = 'scaleX(1)';
          },
        });
      },
    });
  });

  // Si el usuario ya hizo scroll (o recargó a mitad de página), asegurar que
  // todo elemento por encima del viewport sea 100% visible de inmediato.
  const ensureAboveFoldVisible = () => {
    reveals.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.96 && Number(getComputedStyle(el).opacity) < 0.05) {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: 'power2.out',
          onComplete: () => {
            el.style.opacity = '1';
            el.style.transform = 'none';
          },
        });
      }
    });
  };

  window.addEventListener('scroll', ensureAboveFoldVisible, { passive: true });
  setTimeout(() => {
    ScrollTrigger.refresh();
    ensureAboveFoldVisible();
  }, 150);
}
