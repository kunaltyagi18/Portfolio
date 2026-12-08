import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function bindShowcaseControls(viewport: HTMLElement, move: (direction: number) => void) {
  const controls = viewport.closest('.showcase')?.querySelector('.showcase-controls');
  const onClick = (event: Event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>('[data-showcase-step]');
    if (button) move(button.dataset.showcaseStep === 'next' ? 1 : -1);
  };
  controls?.addEventListener('click', onClick);
  return () => controls?.removeEventListener('click', onClick);
}

export function setupStaticShowcaseControls(viewport: HTMLElement) {
  const [first, second] = viewport.querySelectorAll('.showcase-slot');
  if (!first || !second) return;
  return bindShowcaseControls(viewport, (direction) => {
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    viewport.scrollBy({ left: step * direction, behavior: 'instant' });
  });
}

export function setupShowcaseCarousel(viewport: HTMLElement) {
  const track = viewport.querySelector<HTMLElement>('.showcase-fan');
  const slots = Array.from(viewport.querySelectorAll<HTMLElement>('.showcase-slot'));
  const cards = Array.from(viewport.querySelectorAll<HTMLButtonElement>('.showcase-card'));
  if (!track || cards.length < 2 || slots.length !== cards.length) return;

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const state = { slide: 0 };
  const middle = (slots.length - 1) / 2;
  const wrapSlide = gsap.utils.wrap(-slots.length / 2, slots.length / 2);
  const shifts = slots.map(() => 0);
  const lefts = slots.map(() => 0);
  const projectDialog = document.querySelector<HTMLDialogElement>('.detail-dialog');
  let step = 0;
  let seam = 0;
  let expanded = false;
  let visible = false;
  let hovering = false;
  let keyboardFocus = false;
  let foldingFrom = 0;
  let blockClickUntil = 0;
  let autoplay: gsap.core.Timeline | undefined;
  let snap: gsap.core.Tween | undefined;
  let snapTarget: number | undefined;
  let pointer: { id: number; x: number; y: number; slide: number; dragging: boolean } | undefined;

  const render = () => {
    const cycle = step * slots.length;
    if (cycle <= 0) return;
    slots.forEach((slot, index) => {
      const left = lefts[index] - state.slide * step;
      // Recycle the existing card only where both ends of the loop are outside the viewport.
      const shift = gsap.utils.wrap(seam, seam + cycle, left) - lefts[index];
      shifts[index] = shift;
      slot.style.translate = `${shift}px 0`;
    });
  };

  const measure = () => {
    const bounds = viewport.getBoundingClientRect();
    const width = slots[0].getBoundingClientRect().width;
    step = width + parseFloat(getComputedStyle(track).columnGap);
    seam = (bounds.width - step * slots.length - width) / 2;
    cards.forEach((card, index) => {
      lefts[index] = card.getBoundingClientRect().left - bounds.left - shifts[index];
    });
  };

  const syncPlayback = () => {
    autoplay?.paused(!expanded || !visible || hovering || keyboardFocus || !!pointer ||
      !!projectDialog?.open || document.hidden);
  };

  const queueAutoplay = (delay: number) => {
    autoplay?.kill();
    autoplay = gsap.timeline({
      paused: true,
      onComplete: () => {
        state.slide = wrapSlide(state.slide);
        render();
        queueAutoplay(3);
      },
    }).to(state, {
      slide: Math.round(state.slide) + 1,
      duration: 1,
      ease: 'power2.inOut',
      onUpdate: render,
    }, delay);
    syncPlayback();
  };

  const stopPlayback = () => {
    autoplay?.kill();
    snap?.kill();
    autoplay = undefined;
    snap = undefined;
    snapTarget = undefined;
  };

  const snapTo = (slide: number, duration: number) => {
    stopPlayback();
    snapTarget = slide;
    snap = gsap.to(state, {
      slide,
      duration,
      ease: 'power3.out',
      onUpdate: render,
      onComplete: () => {
        snap = undefined;
        snapTarget = undefined;
        state.slide = wrapSlide(state.slide);
        render();
        queueAutoplay(3);
      },
    });
  };

  const releaseControls = bindShowcaseControls(viewport, (direction) => {
    if (expanded) snapTo((snapTarget ?? Math.round(state.slide)) + direction, 0.64);
  });

  const releasePointer = () => {
    const current = pointer;
    pointer = undefined;
    viewport.removeAttribute('data-dragging');
    if (current && viewport.hasPointerCapture(current.id)) viewport.releasePointerCapture(current.id);
    return current;
  };

  viewport.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovering = true;
    syncPlayback();
  }, options);
  viewport.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    hovering = false;
    syncPlayback();
  }, options);
  viewport.addEventListener('dragstart', (event) => event.preventDefault(), options);

  viewport.addEventListener('pointerdown', (event) => {
    if (!expanded || pointer || !event.isPrimary || event.button !== 0) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, slide: state.slide, dragging: false };
    snap?.pause();
    syncPlayback();
  }, options);
  window.addEventListener('pointermove', (event) => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = pointer.x - event.clientX;
    if (!pointer.dragging) {
      if (Math.abs(dx) < 7 || Math.abs(dx) <= Math.abs(pointer.y - event.clientY)) return;
      stopPlayback();
      pointer.dragging = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.setAttribute('data-dragging', '');
    }
    state.slide = pointer.slide + dx / step;
    render();
  }, options);

  const finishPointer = (event: PointerEvent) => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const finished = releasePointer();
    if (!finished?.dragging) {
      snap?.resume();
      syncPlayback();
      return;
    }
    blockClickUntil = performance.now() + 320;
    const distance = state.slide - finished.slide;
    const nearest = Math.round(state.slide);
    const start = Math.round(finished.slide);
    const target = Math.abs(distance * step) < 34
      ? nearest
      : distance > 0 ? Math.max(nearest, start + 1) : Math.min(nearest, start - 1);
    snapTo(target, 0.64);
  };
  window.addEventListener('pointerup', finishPointer, options);
  window.addEventListener('pointercancel', finishPointer, options);
  viewport.addEventListener('click', (event) => {
    if (!event.detail || performance.now() >= blockClickUntil) return;
    event.preventDefault();
    event.stopPropagation();
  }, { ...options, capture: true });

  viewport.addEventListener('focusin', (event) => {
    const index = cards.indexOf(event.target as HTMLButtonElement);
    if (index < 0 || !cards[index].matches(':focus-visible')) return;
    keyboardFocus = true;
    syncPlayback();
    if (!expanded) return;
    const bounds = viewport.getBoundingClientRect();
    const card = cards[index].getBoundingClientRect();
    if (card.left < bounds.left || card.right > bounds.right) {
      snapTo(state.slide + wrapSlide(index - middle - state.slide), 0.36);
    }
  }, options);
  viewport.addEventListener('focusout', (event) => {
    if (viewport.contains(event.relatedTarget as Node | null)) return;
    keyboardFocus = false;
    syncPlayback();
  }, options);
  document.addEventListener('visibilitychange', syncPlayback, options);
  projectDialog?.addEventListener('toggle', syncPlayback, options);

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }, { threshold: 0.1 });
  visibility.observe(viewport);
  const size = new ResizeObserver(() => {
    measure();
    render();
  });
  size.observe(viewport);

  const unfold = gsap.timeline().to(cards, {
    '--showcase-progress': 1,
    duration: 0.7,
    stagger: (index) => [0.24, 0.08, 0, 0.15, 0.32][index],
    ease: 'power2.inOut',
  });
  unfold.eventCallback('onUpdate', () => {
    const progress = unfold.progress();
    if (progress === 1 && !expanded) {
      expanded = true;
      viewport.setAttribute('data-expanded', '');
      state.slide = foldingFrom;
      measure();
      render();
      queueAutoplay(0);
    } else if (progress < 1) {
      if (expanded) {
        expanded = false;
        foldingFrom = wrapSlide(state.slide);
        viewport.removeAttribute('data-expanded');
        releasePointer();
        stopPlayback();
      }
      if (foldingFrom) {
        state.slide = foldingFrom * progress;
        measure();
        render();
      }
    }
  });
  unfold.eventCallback('onReverseComplete', () => {
    foldingFrom = 0;
    state.slide = 0;
    shifts.fill(0);
    slots.forEach((slot) => slot.style.removeProperty('translate'));
  });

  const trigger = ScrollTrigger.create({
    animation: unfold,
    trigger: viewport,
    start: 'center 68%',
    end: 'center 40%',
    scrub: 0.45,
  });

  return () => {
    listeners.abort();
    releaseControls();
    releasePointer();
    visibility.disconnect();
    size.disconnect();
    stopPlayback();
    trigger.kill();
    unfold.kill();
    viewport.removeAttribute('data-expanded');
    slots.forEach((slot) => slot.style.removeProperty('translate'));
  };
}
