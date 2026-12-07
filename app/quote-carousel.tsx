'use client';

import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { publishedQuotes } from './content';
import { FilmImage } from './portfolio-ui';

const total = publishedQuotes.length;
const cards = [...publishedQuotes, ...publishedQuotes];

export function QuoteCarousel() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const active = useRef(0);
  const step = useRef(0);
  const tween = useRef<gsap.core.Tween | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  const move = useCallback((delta: number) => {
    const track = rail.current;
    if (!track || !step.current || tween.current?.isActive()) return;
    const next = (active.current + delta + total) % total;
    let end = active.current + delta;
    if (end < 0) {
      gsap.set(track, { x: -total * step.current });
      end = total - 1;
    }
    active.current = next;
    setIndex(next);
    tween.current = gsap.to(track, {
      x: -end * step.current,
      duration: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 0
        : 1.5,
      ease: 'power2.inOut',
      onComplete: () => gsap.set(track, { x: -next * step.current }),
    });
  }, []);

  useEffect(() => {
    const track = rail.current;
    const window = viewport.current;
    if (!track || !window) return;
    const update = () => {
      tween.current?.kill();
      const first = track.children[0].getBoundingClientRect();
      const second = track.children[1].getBoundingClientRect();
      step.current = second.left - first.left;
      setVisible(
        Math.round(
          (window.clientWidth + step.current - first.width) / step.current,
        ),
      );
      gsap.set(track, { x: -active.current * step.current });
    };
    const intersection = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    const resize = new ResizeObserver(update);
    intersection.observe(window);
    resize.observe(window);
    update();
    return () => {
      intersection.disconnect();
      resize.disconnect();
      tween.current?.kill();
    };
  }, []);

  useEffect(() => {
    if (
      !inView ||
      hovered ||
      focused ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const timer = window.setInterval(() => move(1), 5500);
    return () => window.clearInterval(timer);
  }, [inView, hovered, focused, move]);

  return (
    <div
      className="quote-carousel"
      aria-label="Published quotes carousel"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      <div
        className="quote-viewport"
        ref={viewport}
        data-slide={index + 1}
        onPointerDown={(event) => {
          if (event.pointerType === 'touch') {
            touch.current = { x: event.clientX, y: event.clientY };
            swiped.current = false;
          }
        }}
        onPointerUp={(event) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const distance = event.clientX - start.x;
          if (
            Math.abs(distance) > 42 &&
            Math.abs(distance) > Math.abs(event.clientY - start.y)
          ) {
            swiped.current = true;
            move(distance < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          touch.current = null;
        }}
        onClickCapture={(event) => {
          if (swiped.current) {
            event.preventDefault();
            swiped.current = false;
          }
        }}
      >
        <div className="quote-track" ref={rail}>
          {cards.map((item, position) => {
            const showing = position >= index && position < index + visible;
            return (
              <article
                className="quote-card"
                key={`${item.href}-${position}`}
                aria-hidden={!showing}
              >
                <Quote
                  className="quote-watermark"
                  aria-hidden="true"
                  strokeWidth={1.2}
                />
                <Quote
                  className="quote-icon"
                  size={23}
                  aria-hidden="true"
                  fill="currentColor"
                />
                <blockquote>“{item.quote}”</blockquote>
                <a
                  className="quote-source"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={showing ? 0 : -1}
                >
                  <span className="quote-avatar">
                    <FilmImage name={item.image} sizes="50px" />
                  </span>
                  <span>
                    <strong>{item.author}</strong>
                    <small>{item.detail}</small>
                  </span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
      <div className="quote-controls" aria-label="Quote controls">
        <button
          type="button"
          className="round-action round-outline"
          aria-label="Previous quote"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={20} />
        </button>
        <span aria-live="polite">
          {index + 1} / {total}
        </span>
        <button
          type="button"
          className="round-action round-outline"
          aria-label="Next quote"
          onClick={() => move(1)}
        >
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
