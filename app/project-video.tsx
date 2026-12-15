'use client';

import { Play } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Project } from './content';
import { CardFinish, FilmImage } from './portfolio-ui';
import styles from './project-video.module.css';

export function ProjectVideo({ title, video, poster }: { title: string; video: NonNullable<Project['video']>; poster: string }) {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    const element = player.current;
    if (!element) return;

    element.src = video.source;
    setStarted(true);
    void element.play().catch(() => {});
    requestAnimationFrame(() => element.focus({ preventScroll: true }));
  }

  return (
    <div className={`${styles.player} ${styles[video.orientation]}`}>
      <video
        ref={player}
        hidden={!started}
        aria-label={title}
        poster={`/media/${poster}.webp`}
        preload="none"
        controls
        playsInline
      />
      {!started && (
        <button type="button" className="video-poster motion-card" aria-label={`Play ${title}`} onClick={play}>
          <FilmImage name={poster} sizes={video.orientation === 'portrait' ? '(max-width: 400px) 90vw, 380px' : '(max-width: 900px) 92vw, 860px'} className="motion-zoom" />
          <span className="round-action play-mark">
            <Play size={21} fill="currentColor" aria-hidden="true" />
          </span>
          <CardFinish />
        </button>
      )}
    </div>
  );
}
