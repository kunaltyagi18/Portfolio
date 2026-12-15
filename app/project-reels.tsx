'use client';

import { Play } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import type { Project } from './content';
import { FilmImage } from './portfolio-ui';
import styles from './project-reels.module.css';

export function ProjectReels({ reels }: { reels: NonNullable<Project['reels']> }) {
  const heading = useId();
  const videos = useRef<Array<HTMLVideoElement | null>>([]);
  const [active, setActive] = useState<number | null>(null);

  function playReel(index: number) {
    const video = videos.current[index];
    if (!video) return;

    if (active !== null && active !== index) videos.current[active]?.pause();
    if (!video.hasAttribute('src')) {
      video.poster = `/media/${reels[index].poster}.webp`;
      video.src = reels[index].source;
    }
    setActive(index);
    // Use the tap's activation to start playback with audio on mobile.
    void video.play().catch(() => {});
    requestAnimationFrame(() => video.focus({ preventScroll: true }));
  }

  return (
    <section className={styles.section} aria-labelledby={heading}>
      <h2 id={heading}>Watch the reels</h2>
      <ul className={styles.grid}>
        {reels.map(({ title, source, poster }, index) => (
          <li className={styles.card} key={source}>
            <div className={styles.media}>
              <video
                ref={(element) => { videos.current[index] = element; }}
                hidden={active !== index}
                preload="none"
                playsInline
                controls
                aria-label={title}
              />
              <button
                className={styles.preview}
                type="button"
                hidden={active === index}
                onClick={() => playReel(index)}
                aria-label={`Play ${title}`}
              >
                <FilmImage name={poster} sizes="(max-width: 700px) 44vw, 230px" />
                <span className={styles.play}><Play size={20} fill="currentColor" aria-hidden="true" /></span>
              </button>
            </div>
            <h3 className={styles.title}>{title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
