'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { setupPhotoParallax, setupSectionEntrances } from './section-motion';

export function PageEntrances({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const page = root.current;
    if (!page) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => setupSectionEntrances(page), page);
    motion.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => setupPhotoParallax(page), page);
    return () => motion.revert();
  }, []);

  return <div ref={root} className={className}>{children}</div>;
}
