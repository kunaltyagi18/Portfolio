import { ArrowUpRight, Clapperboard, MonitorPlay, Play } from 'lucide-react';
import Link from 'next/link';
import { homepageProjects, projects, spaces } from './content';
import { AnimatedTitle, CardFinish, Eyebrow, FilmImage } from './portfolio-ui';
import styles from './featured-collections.module.css';

function DirectorChair({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3v19m20-19v19M6 6h24M6 12h24M4 19h6m16 0h6M7 22h22M10 22l16 11m0-11L10 33M7 34h7m8 0h7" />
    </svg>
  );
}

const expertiseIcons = [Clapperboard, DirectorChair, MonitorPlay];
const imageSizes = '(max-width: 620px) 92vw, (max-width: 900px) 31vw, 400px';

export function FeaturedCollections({ onOpenCollection }: {
  onOpenCollection: (title: string, indexes: readonly number[]) => void;
}) {
  return (
    <section id="work" className={styles.section} aria-labelledby="featured-collections-title">
      <div className={styles.inner}>
        <header className={styles.header} data-entrance>
          <div className={styles.title}>
            <Eyebrow>Featured Collections</Eyebrow>
            <AnimatedTitle id="featured-collections-title" text={'Explore selected work in\nfilm, campaigns and motion'} />
          </div>
          <Link className={styles.explore} href="/work/" data-entrance-copy>
            Explore All Work <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </header>

        <h3 className={styles.subheading} id="creative-expertise-heading" data-entrance-title>Creative Expertise</h3>
        <div className={styles.grid} role="group" aria-labelledby="creative-expertise-heading" data-stagger>
          {spaces.map(({ title, image, text, projects: indexes }, index) => {
            const Icon = expertiseIcons[index];

            return (
              <button
                type="button"
                className={`${styles.card} ${styles.expertise} collection-card motion-card`}
                key={title}
                onClick={() => onOpenCollection(title, indexes)}
                data-rise
              >
                <span className={styles.expertiseImage}>
                  <FilmImage name={image} sizes={imageSizes} />
                </span>
                <span className={styles.expertiseCaption}>
                  <span className={styles.expertiseIcon}><Icon size={36} aria-hidden="true" /></span>
                  <span className={styles.copy}>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </span>
                  <span className={styles.arrow}><ArrowUpRight size={19} aria-hidden="true" /></span>
                </span>
                <CardFinish />
              </button>
            );
          })}
        </div>

        <div className={`${styles.grid} ${styles.projects}`} role="group" aria-label="Featured projects" data-stagger>
          {homepageProjects.map((project) => (
            <Link href={`/work/${project.slug}/`} className={`${styles.card} ${styles.project} motion-card`} key={project.slug} data-rise>
              <span className={styles.thumbnail}>
                <FilmImage name={project.image} sizes={imageSizes} />
                {(project.trailer || project.href || project.reels?.length) && (
                  <span className={styles.play}><Play size={16} fill="currentColor" aria-hidden="true" /></span>
                )}
              </span>
              <span className={styles.projectCaption}>
                <span className={styles.copy}>
                  <strong>{project.title}</strong>
                  <span>{project.type}</span>
                </span>
                <span className={styles.arrow}><ArrowUpRight size={19} aria-hidden="true" /></span>
              </span>
              <CardFinish />
            </Link>
          ))}
        </div>

        <div className={styles.footer}>
          <Link className={styles.all} href="/work/" data-rise>
            View all {projects.length} projects <ArrowUpRight size={24} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
