import { ArrowUpRight, Clapperboard, Film, Sparkles } from 'lucide-react';
import { projects } from './content';
import { AnimatedTitle, Eyebrow, FilmImage } from './portfolio-ui';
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
  return (
    <section id="films" className={styles.section} aria-labelledby="film-spotlight-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <Eyebrow>Film spotlight</Eyebrow>
          <AnimatedTitle id="film-spotlight-title" text={'Featured films and\ncreative projects'} />
        </header>

        <div className={styles.grid} data-stagger>
          {spotlight.map(({ index, Icon, still }) => {
            const { title, type, image } = projects[index];

            return (
              <button className={`${styles.card} spotlight-card`} type="button" key={index} onClick={() => onProject(index)} data-rise aria-label={`View ${title}`}>
                <span className={styles.picture}>
                  <FilmImage name={still ?? image} sizes="(max-width: 620px) 90vw, (max-width: 1300px) 30vw, 405px" />
                </span>
                <span className={styles.caption}>
                  <Icon size={49} strokeWidth={1.4} aria-hidden="true" />
                  <strong>{title}</strong>
                  <span>{type}</span>
                </span>
              </button>
            );
          })}
        </div>

        <button className={styles.explore} type="button" onClick={onExplore}>
          Explore All Films <ArrowUpRight size={26} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
