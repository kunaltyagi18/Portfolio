'use client';

import { ArrowLeft, ArrowRight, Copy, Play, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { contactEmail, process, projects, services } from './content';
import { ActionLink, Eyebrow, FilmImage } from './portfolio-ui';

export type PortfolioModal =
  | { kind: 'project'; index: number }
  | { kind: 'collection'; title: string; indexes: readonly number[] }
  | { kind: 'approach' }
  | { kind: 'contact'; email?: string };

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
            <div className="dialog-image">
              <a
                className="video-poster"
                href={project.trailer ?? project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Watch ${project.title}${project.trailer ? ' trailer' : ''} on Vimeo`}
              >
                <FilmImage
                  name={project.image}
                  sizes="(max-width: 680px) 90vw, 740px"
                />
                <span className="round-action play-mark">
                  <Play size={23} />
                </span>
              </a>
            </div>
            <div className="dialog-copy">
              <Eyebrow>{project.type}</Eyebrow>
              <h2 id="dialog-title">{project.title}</h2>
              <p>{project.text}</p>
              <div className="dialog-actions">
                <ActionLink href={project.href} external>
                  {project.sourceLabel ?? 'Watch on Vimeo'}
                </ActionLink>
              </div>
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
        {current?.kind === 'contact' && <Inquiry email={current.email} />}
      </div>
    </dialog>
  );
}

function Inquiry({ email }: { email?: string }) {
  const [draft, setDraft] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const draftField = useRef<HTMLTextAreaElement>(null);

  function prepareInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setDraft(
      `Name: ${fields.get('name')}\nEmail: ${fields.get('email')}\nProject type: ${fields.get('type')}\n\n${fields.get('brief')}`,
    );
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus('Copied to clipboard.');
    } catch {
      draftField.current?.select();
      setCopyStatus('Draft selected. Copy it with your keyboard.');
    }
  }

  return (
    <div className="dialog-copy dialog-section inquiry">
      <Eyebrow>Project inquiry</Eyebrow>
      <h2 id="dialog-title">Tell Vinayak about it</h2>
      {draft ? (
        <div className="inquiry-result">
          <label htmlFor="draft">
            Open the draft in your email app or copy it.
          </label>
          <textarea
            id="draft"
            ref={draftField}
            rows={7}
            readOnly
            value={draft}
          />
          <div className="dialog-actions">
            <ActionLink
              href={`mailto:${contactEmail}?subject=Project%20inquiry&body=${encodeURIComponent(draft)}`}
            >
              Open email draft
            </ActionLink>
            <button
              type="button"
              className="action action-ghost"
              onClick={copyDraft}
            >
              Copy inquiry <Copy size={16} />
            </button>
          </div>
          <p role="status">{copyStatus}</p>
        </div>
      ) : (
        <form onSubmit={prepareInquiry}>
          <label>
            Your name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={email}
              required
            />
          </label>
          <label>
            Project type
            <select name="type" defaultValue="Film direction">
              <option>Film direction</option>
              <option>Creative production</option>
              <option>Editing &amp; motion</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            What are you planning?
            <textarea name="brief" rows={4} required />
          </label>
          <button type="submit" className="action">
            Prepare inquiry <ArrowRight size={18} />
          </button>
        </form>
      )}
    </div>
  );
}
