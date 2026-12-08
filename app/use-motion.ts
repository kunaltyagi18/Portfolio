'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useLayoutEffect, type RefObject } from 'react';
import { setupCameraDolly } from './hero-camera-motion';
import { enterOnce, setupPhotoParallax, setupSectionEntrances } from './section-motion';
import { setupShowcaseCarousel, setupStaticShowcaseControls } from './showcase-carousel';

export function useMotion(root: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const page = root.current;
    if (!page) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    const gallery = page.querySelector<HTMLElement>('.showcase-viewport');
    if (gallery) {
      motion.add('(prefers-reduced-motion: reduce)', () => setupStaticShowcaseControls(gallery));
    }
    motion.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const lenis = new Lenis({ lerp: 0.105, anchors: true });
        const tick = (seconds: number) => lenis.raf(seconds * 1000);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);

        const hero = page.querySelector<HTMLElement>('.hero');
        const stopCamera = hero ? setupCameraDolly(hero) : undefined;

        if (hero) {
          gsap
            .timeline({ defaults: { ease: 'power3.out' } })
            .set('.loading-screen', {
              autoAlpha: 1,
              clipPath: 'inset(0 0 0% 0)',
            })
            .to(
              '.loading-screen',
              {
                clipPath: 'inset(0 0 100% 0)',
                duration: 0.56,
                ease: 'power3.inOut',
              },
              0.18,
            )
            .set('.loading-screen', { autoAlpha: 0 });
        }

        setupSectionEntrances(page);

        page
          .querySelectorAll<HTMLElement>('[data-count]')
          .forEach((element) => {
            const end = Number(element.dataset.count);
            const start = { value: end >= 1900 ? 1900 : 0 };
            gsap.to(start, {
              value: end,
              duration: 1.25,
              ease: 'power2.out',
              snap: { value: 1 },
              scrollTrigger: { trigger: element, start: 'top 89%', toggleActions: enterOnce },
              onUpdate: () => {
                element.textContent = String(start.value).padStart(
                  Number(element.dataset.digits),
                  '0',
                );
              },
            });
          });

        const stopGallery = gallery ? setupShowcaseCarousel(gallery) : undefined;

        return () => {
          stopCamera?.();
          stopGallery?.();
          gsap.ticker.remove(tick);
          lenis.destroy();
          page
            .querySelectorAll<HTMLElement>('[data-count]')
            .forEach((element) => {
              element.textContent = String(element.dataset.count).padStart(
                Number(element.dataset.digits),
                '0',
              );
            });
        };
      },
      page,
    );
    motion.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => setupPhotoParallax(page), page);

    return () => motion.revert();
  }, [root]);
}
