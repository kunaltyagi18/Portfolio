import { cameraFrames } from './hero-camera-frames';

function CameraFrame({ frame, poster = false }: {
  frame: (typeof cameraFrames)[number];
  poster?: boolean;
}) {
  const { source, width, height } = frame;
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={source + '-mobile.webp'} />
      <img
        src={source + '.webp'}
        alt=""
        width={width}
        height={height}
        decoding="async"
        fetchPriority={poster ? 'high' : 'auto'}
      />
    </picture>
  );
}

export function HeroCameraStage() {
  return (
    <div className="hero-camera-stage" aria-hidden="true">
      <canvas />
      {cameraFrames.map((frame) => (
        <CameraFrame frame={frame} key={frame.source} />
      ))}
    </div>
  );
}

export function HeroCameraPoster() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <CameraFrame frame={cameraFrames[0]} poster />
    </div>
  );
}
