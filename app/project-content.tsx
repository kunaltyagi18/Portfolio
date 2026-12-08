import { Play } from 'lucide-react';
import type { Project } from './content';
import { FilmImage } from './portfolio-ui';

export function ProjectPoster({ project }: { project: Project }) {
  const video = project.trailer ?? project.href;
  const sizes = '(max-width: 680px) 90vw, 740px';

  return (
    <div className="dialog-image">
      {video ? (
        <a
          className="video-poster"
          href={video}
          target="_blank"
          rel="noreferrer"
          aria-label={`Watch ${project.title}${project.trailer ? ' trailer' : ''}`}
        >
          <FilmImage name={project.image} sizes={sizes} />
          <span className="round-action play-mark">
            <Play size={23} aria-hidden="true" />
          </span>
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
      <h3>Selected visuals</h3>
      <ul>
        {gallery.map(({ image, alt }) => (
          <li key={image}>
            <a href={`/media/${image}.webp`} target="_blank" rel="noreferrer" className="image-frame">
              <FilmImage name={image} alt={alt} sizes="(max-width: 680px) 45vw, 315px" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
