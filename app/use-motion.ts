'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useLayoutEffect, type RefObject } from 'react';
import { setupCameraDolly } from './hero-camera-motion';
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

        const characters = (heading: Element) =>
          heading.querySelectorAll('.title-word > span');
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

        page.querySelectorAll('[data-title]:not(h1)').forEach((heading) => {
          gsap.from(characters(heading), {
            x: 9,
            yPercent: 20,
            autoAlpha: 0,
            duration: 0.64,
            stagger: 0.018,
            ease: 'power2.out',
            scrollTrigger: { trigger: heading, start: 'top 89%', once: true },
          });
        });

        page.querySelectorAll('[data-stagger]').forEach((group) => {
          gsap.from(group.querySelectorAll('[data-rise]'), {
            y: 65,
              opacity: 0,
            duration: 0.86,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 92%', once: true },
          });
        });

        page.querySelectorAll('[data-rise]').forEach((item) => {
          if (item.closest('[data-stagger]')) return;
          gsap.from(item, {
            y: 35,
            opacity: 0,
            duration: 0.82,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 93%', once: true },
          });
        });

        page.querySelectorAll('[data-image-reveal]').forEach((frame) => {
          gsap
            .timeline({
              scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
            })
            .from(
              frame,
              {
                clipPath: 'inset(0 0 100% 0)',
                duration: 0.94,
                ease: 'power4.inOut',
              },
              0,
            )
            .from(
              frame.querySelector('img'),
              { scale: 1.16, duration: 1.16, ease: 'power3.out' },
              0,
            );
        });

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
              scrollTrigger: { trigger: element, start: 'top 89%', once: true },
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

    return () => motion.revert();
  }, [root]);
}
