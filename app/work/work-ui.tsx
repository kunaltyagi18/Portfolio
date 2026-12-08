import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { Project } from '../content';
import { Brand, CardFinish, FilmImage } from '../portfolio-ui';
import styles from './work.module.css';

export function WorkHeader({ archive = false }: { archive?: boolean }) {
  return (
    <header className={styles.header}>
      <div className={`shell ${styles.headerInner}`}>
        <Brand href="/#top" />
        <nav aria-label="Portfolio navigation">
          <Link href="/work/" aria-current={archive ? 'page' : undefined}>Work</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export function WorkCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}/`} className={`${styles.card} motion-card`} data-rise>
      <span className={`image-frame ${styles.cardImage}`}>
        <FilmImage name={project.image} sizes="(max-width: 620px) 94vw, (max-width: 900px) 48vw, 34vw" />
      </span>
      <span className={styles.cardBody}>
        <span>
          <strong>{project.title}</strong>
          <small>{project.type}</small>
        </span>
        <span className="round-action round-outline" data-motion-arrow>
          <ArrowUpRight size={20} aria-hidden="true" />
        </span>
      </span>
      <CardFinish />
    </Link>
  );
}
