const frames = [1, 2, 3, 4, 5] as const;

function CameraFrame({
  frame,
  primary = false,
}: {
  frame: number;
  primary?: boolean;
}) {
  const source = `/media/hero-lens-${frame}`;

  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={`${source}-mobile.webp`} />
      <img
        src={`${source}.webp`}
        alt=""
        width={1672}
        height={941}
        decoding="async"
        fetchPriority={primary ? 'high' : 'auto'}
      />
    </picture>
  );
}

export function HeroCameraStage() {
  return (
    <div className="hero-camera-stage" aria-hidden="true">
      <canvas />
      {frames.map((frame) => (
        <CameraFrame frame={frame} key={frame} />
      ))}
    </div>
  );
}

export function HeroCameraPoster() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <CameraFrame frame={1} primary />
    </div>
  );
}
