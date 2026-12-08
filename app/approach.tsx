'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clapperboard, Film, Sparkles, Video } from 'lucide-react';
import Image from 'next/image';
import { useLayoutEffect, useRef } from 'react';
import { projects, spaces } from './content';
import { AnimatedTitle, Eyebrow } from './portfolio-ui';
import styles from './approach.module.css';

const media = '/media/approach';
const frameAngles = [0, 72, 144, 216, 288];
const reelSize = '(max-width: 680px) min(68vw, 300px), (max-width: 1000px) 48vw, 505px';
// Camera registration measured on the reference's 520 px reel crop.
const projection = { centerX: 293, centerY: 263, xx: 186, xy: -14, yx: 5, yy: 231, px: .103, py: -.004 };

const metrics = [
  { icon: Video, number: 2017, title: 'Filmmaking since', text: 'Moved into filmmaking after starting in animation.' },
  { icon: Clapperboard, number: projects.length, digits: 2, title: 'Selected projects', text: 'Independent films, fashion projects and brand campaigns.' },
  { icon: Film, number: spaces.length, digits: 2, title: 'Creative disciplines', text: 'Direction, creative direction, and editing and motion graphics.' },
  { icon: Sparkles, number: 2019, title: 'Film Bazaar catalogue', text: 'STORY was listed in the short films Viewing Room catalogue.' },
];

export function Approach({ onExplore }: { onExplore: () => void }) {
  return (
    <section id="process" className={`${styles.section} light-surface`} aria-labelledby="approach-title">
      <div className={styles.inner}>
        <header className={styles.heading} data-entrance>
          <div className={styles.label}><Eyebrow>Why work together</Eyebrow></div>
          <AnimatedTitle id="approach-title" text={'A filmmaker’s approach to\nvisual storytelling'} />
          <p data-entrance-copy>
            From concept development and filming to the final edit, Vinayak works across production and post to carry a film’s creative direction through each stage.
          </p>
          <button type="button" className={styles.explore} onClick={onExplore} data-entrance-copy>
            See capabilities and process <ArrowRight size={18} aria-hidden="true" />
          </button>
        </header>
        <div id="services" className={styles.composition}>
          {[metrics.slice(0, 2), metrics.slice(2)].map((group, index) => (
            <div className={`${styles.metrics} ${index === 0 ? styles.left : styles.right}`} data-stagger="compact" key={group[0].title}>
              {group.map(({ icon: Icon, number, digits = 1, title, text }) => (
                <article className={styles.metric} key={title} data-rise>
                  <div className={styles.metricHeading}>
                    <span className={styles.icon}><Icon size={39} strokeWidth={1.6} aria-hidden="true" /></span>
                    <div className={styles.stat}>
                      <span data-count={number} data-digits={digits}>{String(number).padStart(digits, '0')}</span>
                      <h3>{title}</h3>
                    </div>
                  </div>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          ))}
          <ApproachReel />
        </div>
      </div>
    </section>
  );
}

function ApproachReel() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    if (!stage.current || !canvas.current) return;
    const root = stage.current;
    const section = root.closest('section');
    const output = canvas.current;
    const context = output.getContext('2d');
    if (!context) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const texture = new window.Image();
      const frames = new Map<number, HTMLImageElement>();
      let progress = 0;
      let previous = -1;
      let disposed = false;
      let ready = false;
      let neutral = 0;

      const draw = (force = false) => {
        if (!ready || (!force && progress === previous)) return;
        const width = root.getBoundingClientRect().width;
        const size = Math.min(1200, Math.max(1, Math.round(width * Math.min(devicePixelRatio, 2))));
        if (output.width !== size || output.height !== size) {
          output.width = output.height = size;
        }
        if (force) output.style.transform = reelProjection(width);
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, size, size);
        const degrees = ((progress - neutral + 1) % 1) * 360;
        const keyframe = frames.get(degrees);
        if (keyframe) {
          context.drawImage(keyframe, 0, 0, size, size);
        } else {
          context.translate(size / 2, size / 2);
          context.rotate(degrees * Math.PI / 180);
          context.drawImage(texture, -size / 2, -size / 2, size, size);
        }
        // Restore the source photograph at its registered angle. The projected
        // wheel and the photograph share the same rim, axis and stationary strip.
        const distance = Math.min(degrees, 360 - degrees);
        const referenceOpacity = Math.min(1, Math.max(0, (4 - distance) / 3));
        root.style.setProperty('--reel-reference-opacity', String(referenceOpacity));
        previous = progress;
      };

      const scroller = ScrollTrigger.create({
        trigger: root,
        start: 'center bottom',
        end: 'center top',
        refreshPriority: -1,
        onUpdate(self) {
          progress = self.progress;
          draw();
        },
        onRefresh(self) {
          const bounds = root.getBoundingClientRect();
          neutral = Math.min(1, Math.max(0, 1 - (bounds.top + bounds.height / 2 - (section?.getBoundingClientRect().top ?? bounds.top)) / innerHeight));
          progress = self.progress;
          draw(true);
        },
      });
      const resize = new ResizeObserver(() => draw(true));
      resize.observe(root);

      const load = () => {
        texture.src = `${media}/reel-face.webp`;
        void texture.decode().then(() => {
          if (disposed) return;
          progress = scroller.progress;
          ready = true;
          draw(true);
          root.dataset.reelReady = '';
          frameAngles.forEach((angle, index) => {
            const frame = new window.Image();
            frame.src = `${media}/reel-frame-${index}.webp`;
            void frame.decode().then(() => {
              if (!disposed) frames.set(angle, frame);
            }).catch(() => {});
          });
        }).catch(() => {});
      };

      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        load();
      }, { rootMargin: '420px' });
      observer.observe(root);

      return () => {
        disposed = true;
        observer.disconnect();
        resize.disconnect();
        delete root.dataset.reelReady;
        root.style.removeProperty('--reel-reference-opacity');
        output.style.removeProperty('transform');
      };
    }, root);

    return () => motion.revert();
  }, []);

  return (
    <div className={styles.reel} aria-hidden="true">
      <div className={styles.rings} />
      <div className={styles.reelStage} ref={stage}>
        <div className={styles.moving}>
          <div className={styles.winding} />
          <Image src={`${media}/reel-back.webp`} alt="" fill sizes={reelSize} />
          <canvas ref={canvas} />
          <Image src={`${media}/reel-strip.webp`} alt="" fill sizes={reelSize} className={styles.strip} />
        </div>
        <Image src={`${media}/reel-reference.webp`} alt="" fill sizes={reelSize} className={styles.poster} />
      </div>
    </div>
  );
}

function reelProjection(width: number) {
  const { centerX, centerY, xx, xy, yx, yy, px, py } = projection;
  const offset = 1 - px - py;
  return `matrix3d(${[
    2 * (xx + centerX * px) / 520, 2 * (yx + centerY * px) / 520, 0, 2 * px / width,
    2 * (xy + centerX * py) / 520, 2 * (yy + centerY * py) / 520, 0, 2 * py / width,
    0, 0, 1, 0,
    width * (centerX * offset - xx - xy) / 520, width * (centerY * offset - yx - yy) / 520, 0, offset,
  ].join(', ')})`;
}
