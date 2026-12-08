export const cameraFrames = [
  { source: '/media/hero-camera/front-quarter', width: 1536, height: 1072 },
  ...[2, 3, 4, 5].map((frame) => ({ source: `/media/hero-lens-${frame}`, width: 1672, height: 941 })),
];
