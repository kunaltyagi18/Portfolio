'use client';

import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { InquiryForm } from './contact';
import { process, projects, services } from './content';
import { ActionLink, Eyebrow, FilmImage } from './portfolio-ui';
import { ProjectGallery, ProjectPoster } from './project-content';
import { ProjectReels } from './project-reels';

export type PortfolioModal =
  | { kind: 'project'; index: number }
  | { kind: 'collection'; title: string; indexes: readonly number[] }
  | { kind: 'approach' }
  | { kind: 'contact' };

export function PortfolioDialog({
  current,
  onChange,
}: {
  current: PortfolioModal | null;
  onChange: (next: PortfolioModal | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (current && !dialog.current?.open) dialog.current?.showModal();
  }, [current]);

  function showProject(index: number) {
    onChange({
      kind: 'project',
      index: (index + projects.length) % projects.length,
    });
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  const project = current?.kind === 'project' ? projects[current.index] : null;

  return (
    <dialog
      ref={dialog}
      className="detail-dialog"
      aria-labelledby="dialog-title"
      data-lenis-prevent
      onClose={() => onChange(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      <div className="dialog-inner">
        <button
          className="round-action dialog-close"
          type="button"
          aria-label="Close dialog"
          onClick={() => dialog.current?.close()}
        >
          <X size={21} />
        </button>
        {project && current?.kind === 'project' && (
          <>
            {!project.video && <ProjectPoster project={project} />}
            <div className={project.video ? 'dialog-copy dialog-section' : 'dialog-copy'}>
              <Eyebrow>{project.type}</Eyebrow>
              <h2 id="dialog-title">{project.title}</h2>
              <p>{project.text}</p>
              {project.video && <ProjectPoster project={project} />}
              {project.href && (
                <div className="dialog-actions">
                  <ActionLink href={project.href} external>
                    {project.sourceLabel ?? 'Watch on Vimeo'}
                  </ActionLink>
                </div>
              )}
              {project.reels?.length ? <ProjectReels key={project.slug} reels={project.reels} /> : null}
              <ProjectGallery gallery={project.gallery} />
              <div className="dialog-controls">
                <button
                  type="button"
                  className="action action-ghost"
                  onClick={() => showProject(current.index - 1)}
                >
                  <ArrowLeft size={17} /> Previous
                </button>
                <button
                  type="button"
                  className="action action-ghost"
                  onClick={() => showProject(current.index + 1)}
                >
                  Next <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </>
        )}
        {current?.kind === 'collection' && (
          <div className="dialog-copy dialog-section">
            <Eyebrow>Portfolio</Eyebrow>
            <h2 id="dialog-title">{current.title}</h2>
            <div className="dialog-projects">
              {current.indexes.map((index) => {
                const item = projects[index];
                return (
                  <button
                    type="button"
                    key={item.title}
                    onClick={() => showProject(index)}
                  >
                    <span className="dialog-project-image image-frame">
                      <FilmImage
                        name={item.image}
                        alt={item.alt}
                        sizes="200px"
                      />
                    </span>
                    <span>
                      {item.title}
                      <small>{item.type}</small>
                    </span>
                    <ArrowRight aria-hidden="true" size={18} />
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {current?.kind === 'approach' && (
          <div className="dialog-copy dialog-section">
            <Eyebrow>Capabilities</Eyebrow>
            <h2 id="dialog-title">How a film comes together</h2>
            <div className="dialog-capabilities">
              {services.map((item) => (
                <details key={item.title}>
                  <summary>{item.title}</summary>
                  <p>{item.text}</p>
                </details>
              ))}
            </div>
            <ol className="dialog-process">
              {process.map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
        {current?.kind === 'contact' && (
          <div className="dialog-copy dialog-section">
            <Eyebrow>Project inquiry</Eyebrow>
            <h2 id="dialog-title">Tell Vinayak about it</h2>
            <InquiryForm />
          </div>
        )}
      </div>
    </dialog>
  );
}
