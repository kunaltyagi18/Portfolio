import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { projects } from '../../content';
import { PageEntrances } from '../../page-entrances';
import { ActionLink, Eyebrow } from '../../portfolio-ui';
import { ProjectGallery, ProjectPoster } from '../../project-content';
import { ProjectReels } from '../../project-reels';
import { WorkHeader } from '../work-ui';
import styles from '../work.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: `${project.title} — Vinayak Vyas`, description: project.text } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <PageEntrances className={`dark-surface ${styles.page}`}>
      <WorkHeader />
      <main className={`shell ${styles.project}`}>
        <Link className={styles.back} href="/work/">
          <ArrowLeft size={17} aria-hidden="true" /> All work
        </Link>
        <header className={styles.projectHeading} data-entrance>
          <Eyebrow>{project.type}</Eyebrow>
          <h1 data-entrance-title>{project.title}</h1>
          <p data-entrance-copy>{project.text}</p>
          {project.href && (
            <ActionLink href={project.href} external entrance>{project.sourceLabel ?? 'Watch on Vimeo'}</ActionLink>
          )}
        </header>
        {project.reels?.length ? <ProjectReels key={project.slug} reels={project.reels} /> : null}
        <div className={project.video ? undefined : styles.projectMedia} data-image-reveal="side">
          <ProjectPoster project={project} />
        </div>
        <ProjectGallery gallery={project.gallery} />
      </main>
    </PageEntrances>
  );
}
