import Image from 'next/image';
import { ArrowUpRight, Asterisk } from 'lucide-react';
import { Fragment, type ReactNode } from 'react';

export function FilmImage({
  name,
  alt = '',
  sizes = '(max-width: 767px) 100vw, 33vw',
  className,
}: {
  name: string;
  alt?: string;
  sizes?: string;
  className?: string;
}) {
  return <Image src={`/media/${name}.webp`} alt={alt} fill sizes={sizes} className={className} />;
}

export function CardFinish({ effect = 'both' }: { effect?: 'both' | 'edge' | 'shine' }) {
  return <span className="card-finish" data-finish={effect} aria-hidden="true" />;
}

export function Brand({ href = '#top' }: { href?: string }) {
  return (
    <a href={href} className="brand" aria-label="Vinayak Vyas home">
      <Image src="/media/crimson-filmstrip-v.webp" alt="" width={50} height={50} className="brand-mark" loading="eager" />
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
  entrance = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  ghost?: boolean;
  entrance?: boolean;
}) {
  return (
    <a
      className={`action${ghost ? ' action-ghost' : ''}`}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      data-entrance-copy={entrance ? '' : undefined}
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
  entrance = false,
}: {
  onClick: () => void;
  children: ReactNode;
  ghost?: boolean;
  entrance?: boolean;
}) {
  return (
    <button
      type="button"
      className={`action${ghost ? ' action-ghost' : ''}`}
      onClick={onClick}
      data-entrance-copy={entrance ? '' : undefined}
    >
      <span>{children}</span>
      <ArrowUpRight size={19} aria-hidden="true" />
    </button>
  );
}
