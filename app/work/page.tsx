import type { Metadata } from 'next';
import { projects, workCollections } from '../content';
import { PageEntrances } from '../page-entrances';
import { Eyebrow, FilmImage } from '../portfolio-ui';
import { WorkCard, WorkHeader } from './work-ui';
import styles from './work.module.css';

export const metadata: Metadata = {
  title: 'Work — Vinayak Vyas',
  description: 'Browse films, campaigns, social design, assistant direction and AI projects by Vinayak Vyas.',
};

export default function WorkPage() {
  return (
    <PageEntrances className={`dark-surface ${styles.page}`}>
      <WorkHeader archive />
      <main>
        <section className={styles.hero} aria-labelledby="work-title" data-entrance>
          <div className={styles.heroArt} aria-hidden="true" data-photo-parallax>
            <FilmImage name="archive-true-self-street" sizes="(max-width: 720px) 100vw, 72vw" />
          </div>
          <div className="shell">
            <Eyebrow>Portfolio</Eyebrow>
            <h1 id="work-title" data-entrance-title>Selected work</h1>
            <p data-entrance-copy>{projects.length} projects across film, campaigns, design and AI.</p>
          </div>
        </section>
        <div className={`shell ${styles.archive}`}>
          <nav className={styles.categories} aria-label="Project categories" data-stagger="compact">
            {workCollections.map(({ id, title }) => <a key={id} href={`#${id}`} data-rise>{title}</a>)}
          </nav>
          {workCollections.map(({ id, title, projects: collection }) => (
            <section className={styles.collection} key={id} id={id} aria-labelledby={`${id}-title`}>
              <h2 id={`${id}-title`} data-entrance-title>{title}</h2>
              <div className={styles.grid} data-stagger>
                {collection.map((project) => <WorkCard key={project.slug} project={project} />)}
              </div>
            </section>
          ))}
        </div>
      </main>
    </PageEntrances>
  );
}
