import gsap from 'gsap';

const titleSelector = '[data-title]:not(h1), [data-entrance-title]';
const stagger = 0.18;
const clearLift = 'opacity,--entrance-translate';

// Keep entrance triggers registered until the page context is reverted. `once`
// can remove a trigger while ScrollTrigger is refreshing the rest of the page.
export const enterOnce = 'play none none none';

function liftFrom(distance: number) {
  return { '--entrance-translate': `0 ${distance}px`, opacity: 0 };
}

const liftTo = {
  '--entrance-translate': '0 0px',
  opacity: 1,
  duration: 1.12,
  ease: 'power3.out',
  clearProps: clearLift,
};

function revealTitle(timeline: gsap.core.Timeline, heading: HTMLElement, at = 0) {
  const lines = heading.querySelectorAll('.title-line');
  timeline.fromTo(lines.length ? lines : heading, {
    '--entrance-translate': '0 18%',
    clipPath: 'inset(0% -0.35em 100% -0.35em)',
    opacity: 0,
  }, {
    ...liftTo,
    '--entrance-translate': '0 0%',
    clipPath: 'inset(-0.25em -0.35em -0.34em -0.35em)',
    clearProps: `${clearLift},clipPath`,
    duration: 1.16,
    stagger,
  }, at);
  return lines.length || 1;
}

export function setupSectionEntrances(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-entrance]').forEach((group) => {
    const heading = group.querySelector<HTMLElement>(titleSelector);
    const eyebrow = group.querySelector('.eyebrow');
    const copy = group.querySelectorAll('[data-entrance-copy]');
    const timeline = gsap.timeline({ scrollTrigger: { trigger: heading ?? group, start: 'top 94%', toggleActions: enterOnce } });
    if (eyebrow) timeline.fromTo(eyebrow, liftFrom(9), liftTo, 0);
    const lines = heading ? revealTitle(timeline, heading, eyebrow ? stagger : 0) : 0;
    if (copy.length) timeline.fromTo(copy, liftFrom(19), { ...liftTo, stagger }, Math.max(1, lines + Number(!!eyebrow)) * stagger);
  });

  root.querySelectorAll<HTMLElement>(titleSelector).forEach((heading) => {
    if (heading.closest('[data-entrance]')) return;
    const timeline = gsap.timeline({ scrollTrigger: { trigger: heading, start: 'top 94%', toggleActions: enterOnce } });
    revealTitle(timeline, heading);
  });

  root.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    const cards = [...group.querySelectorAll<HTMLElement>('[data-rise]')].filter((card) => card.closest('[data-stagger]') === group);
    const distance = group.dataset.stagger === 'compact' ? 16 : 30;
    let rowTop = -Infinity;
    let column = 0;

    cards.forEach((card) => {
      const top = card.offsetTop;
      column = top === rowTop ? column + 1 : 0;
      rowTop = top;
      gsap.fromTo(card, liftFrom(distance), {
        ...liftTo,
        delay: Math.min(column, 3) * stagger,
        scrollTrigger: { trigger: card, start: 'top 97%', toggleActions: enterOnce },
      });
    });
  });

  root.querySelectorAll('[data-rise]').forEach((element) => {
    if (element.closest('[data-stagger]')) return;
    gsap.fromTo(element, liftFrom(24), {
      ...liftTo,
      scrollTrigger: { trigger: element, start: 'top 94%', toggleActions: enterOnce },
    });
  });

  root.querySelectorAll<HTMLElement>('[data-image-reveal]').forEach((frame) => {
    const style = frame.dataset.imageReveal;
    const mask = style === 'side' ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 100% 0%)';
    gsap.fromTo(frame, { clipPath: mask, '--entrance-image-scale': 1.075 }, {
      clipPath: 'inset(0% 0% 0% 0%)',
      '--entrance-image-scale': 1,
      clearProps: 'clipPath,--entrance-image-scale',
      duration: 1.26,
      ease: 'power3.out',
      scrollTrigger: { trigger: frame, start: 'top 94%', toggleActions: enterOnce },
    });
  });
}

export function setupPhotoParallax(root: HTMLElement) {
  root.querySelectorAll('[data-photo-parallax]').forEach((frame) => {
    gsap.fromTo(frame, { '--photo-translate': '0 -1.25%', '--photo-scale': 1.035 }, {
      '--photo-translate': '0 1.25%',
      '--photo-scale': 1.035,
      ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
    });
  });
}
