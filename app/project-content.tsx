import { Play } from 'lucide-react';
import type { Project } from './content';
import { CardFinish, FilmImage } from './portfolio-ui';
import { ProjectVideo } from './project-video';

export function ProjectPoster({ project }: { project: Project }) {
  if (project.video) {
    return <ProjectVideo key={project.slug} title={project.title} video={project.video} poster={project.image} />;
  }

  const video = project.trailer ?? project.href;
  const sizes = '(max-width: 680px) 90vw, 740px';

  return (
    <div className="dialog-image">
      {video ? (
        <a
          className="video-poster motion-card"
          href={video}
          target="_blank"
          rel="noreferrer"
          aria-label={`Watch ${project.title}${project.trailer ? ' trailer' : ''}`}
        >
          <FilmImage name={project.image} sizes={sizes} className="motion-zoom" />
          <span className="round-action play-mark">
            <Play size={23} aria-hidden="true" />
          </span>
          <CardFinish />
        </a>
      ) : (
        <div className="project-still">
          <FilmImage name={project.image} alt={project.alt} sizes={sizes} />
        </div>
      )}
    </div>
  );
}

export function ProjectGallery({ gallery }: { gallery: Project['gallery'] }) {
  if (!gallery?.length) return null;

  return (
    <div className="project-gallery">
      <h3 data-entrance-title>Selected visuals</h3>
      <ul data-stagger>
        {gallery.map(({ image, alt }) => (
          <li key={image}>
            <a href={`/media/${image}.webp`} target="_blank" rel="noreferrer" className="image-frame motion-card" data-rise>
              <FilmImage name={image} alt={alt} sizes="(max-width: 680px) 45vw, 315px" className="motion-zoom" />
              <CardFinish />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
