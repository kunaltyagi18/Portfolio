'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Clapperboard, FileText, ListChecks, Pause, Play, Scissors } from 'lucide-react';
import Image from 'next/image';
import { useLayoutEffect, useRef, useState } from 'react';
import { press } from './content';
import { AnimatedTitle, CardFinish, Eyebrow, FilmImage } from './portfolio-ui';
import { enterOnce } from './section-motion';
import styles from './homepage-showcases.module.css';

const brands = [
  { name: 'Edrio', logo: 'edrio', slug: 'edrio' },
  { name: 'SSBeauty', logo: 'ssbeauty', slug: 'ssbeauty' },
  { name: 'Arcelia', logo: 'arcelia', slug: 'arcelia-beauty-creatives' },
  { name: 'Shoppers Stop', logo: 'shoppers-stop', slug: 'ssbeauty-shoppers-stop' },
];

const brandRows = [brands.slice(0, 2), brands.slice(2)];

const productionStages = [
  {
    title: 'Concept Development',
    text: 'Use the brief to develop a treatment, story references and a visual direction.',
    image: 'film-script',
    icon: FileText,
  },
  {
    title: 'Pre-Production',
    text: 'Plan the shoot with the crew and map out the shots that carry the story.',
    image: 'film-set',
    icon: ListChecks,
  },
  {
    title: 'Filming & Direction',
    text: 'Shape performances, framing and lighting on set, with room to respond to what happens in the moment.',
    image: 'film-production',
    icon: Clapperboard,
  },
  {
    title: 'Editing & Post-Production',
    text: 'Find the rhythm of the cut and bring picture, sound and motion together for delivery.',
    image: 'film-post',
    icon: Scissors,
  },
];

export function BrandCollaborations() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="collaborations" className={`section dark-surface ${styles.brands}`} aria-labelledby="collaborations-title">
      <div className={styles.brandBackdrop} aria-hidden="true" />
      <div className="shell">
        <div className={`section-title ${styles.brandsHeading}`} data-entrance>
          <AnimatedTitle id="collaborations-title" text="Brands & Collaborations" />
          <p data-entrance-copy>From campaign films to beauty and retail creative.</p>
        </div>
        <div id="brand-rows" className={styles.brandRails} data-paused={paused}>
          {brandRows.map((row) => (
            <div className={styles.brandRail} key={row[0].slug}>
              <div className={styles.brandTrack}>
                {[false, true].map((copy) => (
                  <ul className={styles.brandGroup} key={String(copy)} aria-hidden={copy || undefined}>
                    {[...row, ...row].map(({ name, logo, slug }, index) => {
                      const repeated = copy || index >= row.length;
                      return (
                        <li key={`${slug}-${index}`} aria-hidden={repeated || undefined} data-repeat={repeated || undefined}>
                          <a
                            href={`/work/${slug}/`}
                            aria-label={`${name} portfolio project`}
                            tabIndex={repeated ? -1 : undefined}
                            onMouseDown={repeated ? (event) => event.preventDefault() : undefined}
                          >
                            <Image src={`/media/brand-${logo}.webp`} width={192} height={76} alt="" />
                            <span>{name}</span>
                            <ArrowUpRight className={styles.brandArrow} size={17} aria-hidden="true" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button
          className={styles.brandToggle}
          type="button"
          aria-controls="brand-rows"
          aria-label={paused ? 'Play brand rows' : 'Pause brand rows'}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}

export function LatestNews() {
  return (
    <section id="press" className={`section dark-surface ${styles.news}`} aria-labelledby="press-title">
      <div className={styles.brandBackdrop} aria-hidden="true" />
      <div className="shell">
        <div className="section-title section-title-center" data-entrance>
          <Eyebrow>Latest news</Eyebrow>
          <AnimatedTitle id="press-title" text={'Read the stories\nbehind the work'} />
        </div>
        <ul className={styles.newsRail} data-stagger>
          {press.map(({ title, image, action, href }) => (
            <li key={href}>
              <a className={`${styles.newsStory} motion-card`} href={href} target="_blank" rel="noreferrer" data-rise>
                <span className={styles.newsImage} data-image-reveal="side">
                  <span className={styles.newsMedia}>
                    <FilmImage name={image} sizes="(max-width: 700px) 30vw, (max-width: 1300px) 33vw, 410px" />
                  </span>
                </span>
                <div className={styles.newsDetails}>
                  <h3>{title}</h3>
                  <span className={styles.newsAction}>
                    {action}
                    <span className={styles.newsArrow} aria-hidden="true"><ArrowUpRight size={16} /></span>
                  </span>
                </div>
                <CardFinish />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProductionTimeline() {
  const root = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const timeline = root.current;
    if (!timeline) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    const stages = Array.from(timeline.querySelectorAll('li'));
    motion.add({ animated: '(prefers-reduced-motion: no-preference)', horizontal: '(min-width: 800px)' }, (context) => {
      if (!context.conditions?.animated) return;

      const horizontal = context.conditions.horizontal;
      gsap.fromTo(timeline, { '--line-fill': 0 }, {
        '--line-fill': 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: horizontal ? 'top 88%' : 'top 80%',
          end: horizontal ? 'top 48%' : 'bottom 70%',
          scrub: 0.35,
        },
      });

      stages.forEach((stage, index) => {
        gsap.from(stage.querySelector(`.${styles.stageCopy}`), {
          y: 22,
          opacity: 0,
          duration: 1.12,
          delay: horizontal ? index * 0.18 : 0,
          ease: 'power3.out',
          scrollTrigger: { trigger: stage, start: 'top 88%', toggleActions: enterOnce },
        });
      });
    }, timeline);

    return () => motion.revert();
  }, []);

  return (
    <section id="production-timeline" className={`section light-surface ${styles.process}`} aria-labelledby="production-timeline-title">
      <div className="shell">
        <div className="section-title" data-entrance>
          <Eyebrow>The production process</Eyebrow>
          <AnimatedTitle id="production-timeline-title" text="From Concept to Final Cut" />
        </div>
        <ol className={styles.timeline} ref={root}>
          {productionStages.map(({ title, text, image, icon: Icon }, index) => (
            <li key={title}>
              <div className={styles.stageMarker} aria-hidden="true">
                <span><Icon size={20} strokeWidth={1.6} /></span>
                <small>{`0${index + 1}`}</small>
              </div>
              <div className={styles.stageCopy}>
                <div className={styles.stagePhoto} data-image-reveal>
                  <FilmImage name={image} sizes="(max-width: 799px) 78vw, 300px" />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
