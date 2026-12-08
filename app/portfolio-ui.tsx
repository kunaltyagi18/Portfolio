import Image from 'next/image';
import { ArrowUpRight, Asterisk } from 'lucide-react';
import { Fragment, type ReactNode } from 'react';

export function FilmImage({
  name,
  alt = '',
  sizes = '(max-width: 767px) 100vw, 33vw',
}: {
  name: string;
  alt?: string;
  sizes?: string;
}) {
  return <Image src={`/media/${name}.webp`} alt={alt} fill sizes={sizes} />;
}

export function Brand({ href = '#top' }: { href?: string }) {
  return (
    <a href={href} className="brand" aria-label="Vinayak Vyas home">
      <span className="brand-mark" aria-hidden="true">
        V.
      </span>
      <span>
        Vinayak Vyas<span className="brand-dot">.</span>
      </span>
    </a>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow">
      <Asterisk size={19} strokeWidth={3} aria-hidden="true" />
      {children}
    </span>
  );
}

export function AnimatedTitle({
  text,
  hero = false,
  id,
}: {
  text: string;
  hero?: boolean;
  id?: string;
}) {
  const Tag = hero ? 'h1' : 'h2';
  const lines = text.split('\n');
  return (
    <Tag id={id} aria-label={lines.join(' ')} data-title>
      <span aria-hidden="true">
        {lines.map((line) => (
          <span className="title-line" key={line}>
            {line.split(' ').map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                {index > 0 && ' '}
                <span className="title-word">
                  {[...word].map((letter, position) => (
                    <span key={position}>{letter}</span>
                  ))}
                </span>
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export function SectionTitle({
  label,
  title,
  center = false,
}: {
  label: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={`section-title${center ? ' section-title-center' : ''}`}>
      <Eyebrow>{label}</Eyebrow>
      <AnimatedTitle text={title} />
    </div>
  );
}

export function ActionLink({
  href,
  children,
  external = false,
  ghost = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  ghost?: boolean;
}) {
  return (
    <a
      className={`action${ghost ? ' action-ghost' : ''}`}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <span>{children}</span>
      <ArrowUpRight size={19} aria-hidden="true" />
    </a>
  );
}

export function ActionButton({
  onClick,
  children,
  ghost = false,
}: {
  onClick: () => void;
  children: ReactNode;
  ghost?: boolean;
}) {
  return (
    <button
      type="button"
      className={`action${ghost ? ' action-ghost' : ''}`}
      onClick={onClick}
    >
      <span>{children}</span>
      <ArrowUpRight size={19} aria-hidden="true" />
    </button>
  );
}
