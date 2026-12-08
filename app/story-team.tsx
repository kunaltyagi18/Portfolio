import { ArrowUpRight } from 'lucide-react';
import { credits, storyTrailer } from './content';
import { AnimatedTitle, CardFinish, Eyebrow, FilmImage } from './portfolio-ui';
import styles from './story-team.module.css';

export function StoryTeam() {
  return (
    <section id="credits" className={styles.section} aria-labelledby="story-team-title">
      <div className={styles.inner}>
        <header className={styles.header} data-entrance>
          <Eyebrow>The STORY team</Eyebrow>
          <AnimatedTitle id="story-team-title" text={'Meet the collaborators\nbehind STORY'} />
        </header>
        <div className={styles.grid} data-stagger>
          {credits.map(({ name, role, image, alt }) => (
            <a
              className={`${styles.card} credit-card motion-card`}
              href={storyTrailer}
              target="_blank"
              rel="noreferrer"
              key={name}
              data-rise
            >
              <span className={`${styles.picture} image-frame`}>
                <FilmImage name={image} alt={alt} sizes="(max-width: 460px) 90vw, (max-width: 900px) 46vw, 342px" />
                <span className={`${styles.arrow} round-action card-arrow`} aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </span>
              <div className={styles.caption}>
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
              <svg className={styles.border} aria-hidden="true" focusable="false">
                <rect x="1" y="1" pathLength="100" />
              </svg>
              <CardFinish effect="shine" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
