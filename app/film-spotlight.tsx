'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Clapperboard, Film, Sparkles } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import { projects } from './content';
import { AnimatedTitle, CardFinish, Eyebrow, FilmImage } from './portfolio-ui';
import styles from './film-spotlight.module.css';

const spotlight = [
  { index: 0, Icon: Clapperboard },
  { index: 1, Icon: Sparkles },
  { index: 4, Icon: Film, still: 'archive-ai-gold' },
];

export function FilmSpotlight({ onProject, onExplore }: {
  onProject: (index: number) => void;
  onExplore: () => void;
}) {
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    const cards = Array.from(grid.querySelectorAll<HTMLButtonElement>('.spotlight-card'));

    motion.add({
      animate: '(prefers-reduced-motion: no-preference)',
      singleRow: '(width > 620px)',
    }, ({ conditions }) => {
      if (!conditions?.animate) return;

      function unfold(trigger: HTMLElement, leaves: HTMLButtonElement[]) {
        const opening = gsap.timeline({ paused: true });

        leaves.forEach((card, index) => {
          const hinge = { open: 0 };
          renderHinge(card, 0);
          opening.to(hinge, {
            open: 1,
            duration: 1,
            ease: 'sine.inOut',
            onUpdate: () => renderHinge(card, hinge.open),
          }, index * 0.27);
        });

        ScrollTrigger.create({
          trigger,
          animation: opening,
          start: '57.4% 88%',
          end: '57.4% 53%',
          scrub: 0.36,
          refreshPriority: -1,
        });
      }

      if (conditions.singleRow) unfold(grid, cards);
      else cards.forEach((card) => unfold(card, [card]));

      return () => cards.forEach((card) => renderHinge(card, 1));
    }, grid);

    return () => motion.revert();
  }, []);

  return (
    <section id="films" className={styles.section} aria-labelledby="film-spotlight-title">
      <div className={styles.inner}>
        <header className={styles.header} data-entrance>
          <Eyebrow>Film spotlight</Eyebrow>
          <AnimatedTitle id="film-spotlight-title" text={'Featured films and\ncreative projects'} />
        </header>

        <div className={styles.grid} ref={gridRef}>
          {spotlight.map(({ index, Icon, still }) => {
            const { title, type, image } = projects[index];

            return (
              <button className={`${styles.card} spotlight-card motion-card`} type="button" key={index} onClick={() => onProject(index)} aria-label={`View ${title}`}>
                <span className={styles.picture}>
                  <FilmImage name={still ?? image} sizes="(max-width: 620px) 90vw, (max-width: 1300px) 30vw, 405px" />
                </span>
                <span className={styles.caption}>
                  <Icon size={49} strokeWidth={1.4} aria-hidden="true" />
                  <strong>{title}</strong>
                  <span>{type}</span>
                </span>
                <CardFinish effect="edge" />
              </button>
            );
          })}
        </div>

        <button className={styles.explore} type="button" onClick={onExplore} data-rise>
          Explore All Films <ArrowUpRight size={26} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

function renderHinge(card: HTMLButtonElement, progress: number) {
  if (progress >= 0.9999) {
    card.removeAttribute('data-spotlight-fold');
    card.style.removeProperty('--spotlight-open');
    return;
  }

  card.toggleAttribute('data-spotlight-fold', true);
  card.style.setProperty('--spotlight-open', progress.toFixed(5));
}
