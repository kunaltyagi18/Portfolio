import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createCameraRenderer, getCameraContext, opticalAxis } from './hero-camera-renderer';

type Station = readonly [progress: number, x: number, y: number, z: number];
const clamp = gsap.utils.clamp(0, 1);
const ease = gsap.parseEase('sine.inOut');
const mix = gsap.utils.interpolate;

function measure(hero: HTMLElement, stage: HTMLElement, poster: HTMLElement, copy: HTMLElement) {
  const bounds = hero.getBoundingClientRect();
  const anchor = poster.getBoundingClientRect();
  const width = bounds.width;
  const heroHeight = bounds.height;
  const height = stage.getBoundingClientRect().height;
  const visibleHeight = Math.min(heroHeight, document.documentElement.clientHeight);
  const focalLength = Math.max(width * 0.66, visibleHeight * 0.965);
  const copyBottom = copy.getBoundingClientRect().bottom - bounds.top;
  const stacked = width < 768 && !(width > visibleHeight && visibleHeight <= 560);
  const finishY = stacked ? Math.max(visibleHeight * 0.7, copyBottom + 52) : visibleHeight * 0.54;

  return {
    width,
    height,
    heroHeight,
    copyBottom,
    openingZ: -focalLength / anchor.width,
    openingX: (anchor.left - bounds.left + anchor.width / 2) / width,
    openingY: (anchor.top - bounds.top + anchor.height / 2) / height,
    finalX: stacked ? 0.57 : 0.66,
    finalY: Math.min(visibleHeight - 48, finishY) / height,
    lens: [width / focalLength, height / focalLength] as const,
  };
}

function cameraPath(openingZ: number): Station[] {
  const [front, barrel, glass, iris] = opticalAxis;
  return [
    [0, 0, 0, openingZ],
    [0.16, front[0] * 0.32, front[1] * 0.34, openingZ * 0.63],
    [0.33, front[0] * 0.85, front[1] * 0.93, -0.255],
    [0.46, ...front, -0.092],
    [0.56, ...front, 0.003],
    [0.65, ...barrel, 0.071],
    [0.73, ...glass, 0.145],
    [0.81, ...iris, 0.175],
    [0.89, ...iris, 0.195],
    [1, iris[0] + 0.004, iris[1] + 0.004, 0.219],
  ];
}

// A monotone cubic path keeps the velocity continuous through every optical surface.
function interpolatePath(path: Station[], progress: number) {
  const segment = Math.max(0, path.findIndex(([time]) => time > progress) - 1);
  const index = progress === 1 ? path.length - 2 : segment;
  const start = path[index];
  const end = path[index + 1];
  const duration = end[0] - start[0];
  const t = (progress - start[0]) / duration;
  const t2 = t * t;
  const t3 = t2 * t;

  const coordinate = (axis: 1 | 2 | 3) => {
    const speed = (a: Station, b: Station) => (b[axis] - a[axis]) / (b[0] - a[0]);
    const tangent = (previous: Station, point: Station, next: Station) => {
      const a = speed(previous, point);
      const b = speed(point, next);
      return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    };
    const entering = index ? tangent(path[index - 1], start, end) : 0;
    const exiting = index + 2 < path.length ? tangent(start, end, path[index + 2]) : 0;
    return (2 * t3 - 3 * t2 + 1) * start[axis] +
      (t3 - 2 * t2 + t) * duration * entering +
      (-2 * t3 + 3 * t2) * end[axis] + (t3 - t2) * duration * exiting;
  };

  return { x: coordinate(1), y: coordinate(2), z: coordinate(3) };
}

export function setupCameraDolly(hero: HTMLElement) {
  const stage = hero.querySelector<HTMLElement>('.hero-camera-stage');
  const canvas = stage?.querySelector('canvas');
  const poster = hero.querySelector<HTMLImageElement>('.hero-visual img');
  const copy = hero.querySelector<HTMLElement>('.hero-copy');
  if (!canvas || !stage || !poster || !copy) return;
  const gl = getCameraContext(canvas);
  if (!gl) return;

  const images = Array.from(stage.querySelectorAll('img'));
  const playhead = { progress: 0 };
  let layout = measure(hero, stage, poster, copy);
  let path = cameraPath(layout.openingZ);
  let renderer: ReturnType<typeof createCameraRenderer> | undefined;
  let disposed = false;
  let previous = -1;
  let stageCrop = 0;

  const draw = () => {
    const progress = clamp(playhead.progress);
    if (!renderer || progress === previous) return;
    previous = progress;
    const aim = ease(clamp(progress / 0.65));
    const swing = Math.sin(Math.PI * clamp(progress / 0.86));
    renderer.draw({
      ...interpolatePath(path, progress),
      roll: 0.033 * swing,
      yaw: -0.085 * swing,
    }, [
      ...layout.lens,
      mix(layout.openingX, layout.finalX, aim),
      mix(layout.openingY, layout.finalY, aim),
    ]);
    stage.style.setProperty('--hero-scrim', String(ease(clamp(progress / 0.42))));
  };

  const resize = () => {
    layout = measure(hero, stage, poster, copy);
    path = cameraPath(layout.openingZ);
    stage.style.setProperty('--hero-copy-bottom', `${layout.copyBottom}px`);
    renderer?.resize(layout.width, layout.height);
    previous = -1;
    draw();
  };

  const cropAtSectionEnd = (trigger: ScrollTrigger) => {
    // On phones the camera fills the viewport during the pin. Reveal the
    // marquee as it reaches the compact hero, even while the scrub settles.
    const remaining = Math.max(0, trigger.end - trigger.scroll());
    const crop = Math.max(0, layout.height - layout.heroHeight - remaining);
    if (crop === stageCrop) return;
    stageCrop = crop;
    stage.style.setProperty('--hero-stage-crop', `${crop}px`);
  };

  const timeline = gsap.timeline({ onUpdate: draw }).to(playhead, {
    progress: 1,
    duration: 1,
    ease: 'none',
  });
  const pin = ScrollTrigger.create({
    animation: timeline,
    trigger: hero,
    start: 'top top',
    end: () => `+=${Math.round(gsap.utils.clamp(920, 1620, innerHeight * 1.75))}`,
    pin: true,
    scrub: 0.42,
    onUpdate: cropAtSectionEnd,
    onRefresh(trigger) {
      resize();
      cropAtSectionEnd(trigger);
    },
  });

  // The browser may resolve a deep link before ScrollTrigger inserts the pin spacing.
  const initialHash = location.hash;
  const anchor = document.getElementById(initialHash.slice(1));
  const anchorFrame = anchor && !hero.contains(anchor) &&
    (hero.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_FOLLOWING)
    ? requestAnimationFrame(() => {
      if (location.hash === initialHash) anchor.scrollIntoView({ behavior: 'instant' });
    })
    : 0;

  const stop = () => {
    disposed = true;
    cancelAnimationFrame(anchorFrame);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    hero.removeAttribute('data-camera-ready');
    stage.style.removeProperty('--hero-stage-crop');
    pin.kill();
    timeline.kill();
    renderer?.dispose();
    renderer = undefined;
  };

  function onContextLost(event: Event) {
    event.preventDefault();
    stop();
    ScrollTrigger.refresh();
  }

  canvas.addEventListener('webglcontextlost', onContextLost);
  // Keep the opening poster visible until all five textures are decoded and the first frame has drawn.
  Promise.all([poster, ...images].map((image) => image.decode()))
    .then(() => {
      if (disposed) return;
      renderer = createCameraRenderer(canvas, gl, images);
      if (!renderer) throw new Error('Could not initialize the camera renderer');
      resize();
      cropAtSectionEnd(pin);
      hero.setAttribute('data-camera-ready', '');
    })
    .catch(() => {
      if (disposed) return;
      stop();
      ScrollTrigger.refresh();
    });

  return stop;
}
