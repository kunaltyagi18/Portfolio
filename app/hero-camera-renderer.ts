import { cameraFrames } from './hero-camera-frames';

const imageAspect = 1672 / 941;
const bodyAspect = cameraFrames[0].width / cameraFrames[0].height;

const vertexSource = `#version 300 es
out vec2 screenUv;

void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  screenUv = vec2(corner.x, 1.0 - corner.y);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}
`;

const fragmentSource = `#version 300 es
precision highp float;

in vec2 screenUv;
out vec4 color;
uniform sampler2D uCameraBody;
uniform sampler2D uBarrel;
uniform sampler2D uGlass;
uniform sampler2D uIris;
uniform sampler2D uStudio;
uniform vec4 uCamera;
uniform vec4 uProjection;
uniform vec2 uLean;
uniform vec4 uPlanes[5];
uniform vec4 uOpenings[4];

const float imageAspect = 1672.0 / 941.0;
const vec2 imageRatio = vec2(1.0, imageAspect);
const vec2 bodyRatio = vec2(1.0, ${bodyAspect});

vec2 project(vec4 plane, vec2 ray, float distance) {
  return vec2(0.5) + (uCamera.xy + ray * distance - plane.xy) * imageRatio / plane.w;
}

float imageEdge(vec2 uv) {
  vec2 border = min(uv, 1.0 - uv);
  return smoothstep(0.0, 0.035, min(border.x, border.y));
}

vec3 room(vec2 ray) {
  vec4 plane = uPlanes[4];
  float distance = plane.z - uCamera.z;
  vec2 uv = project(plane, ray, distance);

  // The wall recedes behind the chair, dolly and stage floor as the view advances.
  vec2 chair = (uv - vec2(0.484, 0.575)) / vec2(0.070, 0.155);
  vec2 dolly = (uv - vec2(0.301, 0.557)) / vec2(0.105, 0.212);
  float props = 1.0 - smoothstep(0.42, 1.1, min(length(chair), length(dolly)));
  float floorDepth = smoothstep(0.61, 0.92, uv.y);
  uv -= ray * (0.019 * max(props, floorDepth)) * imageRatio / plane.w;
  return texture(uStudio, uv).rgb * imageEdge(uv);
}

vec4 opticalSurface(sampler2D image, vec4 plane, vec4 opening, vec2 ray, bool iris) {
  float distance = plane.z - uCamera.z;
  if (distance <= 0.0001) return vec4(0.0);

  vec2 uv = project(plane, ray, distance);
  vec2 fromAxis = (uv - opening.xy) / opening.zw;
  float apertureRadius = length(fromAxis);
  if (iris) {
    // Follow the photographed diaphragm's five faceted blades.
    float angle = atan(fromAxis.y, fromAxis.x);
    float bladeAngle = mod(angle + 0.52, 1.256637) - 0.628319;
    apertureRadius *= cos(bladeAngle) / 0.951057;
  }

  float openingSize = plane.w * opening.z / distance;
  float transmission = smoothstep(0.085, 0.173, openingSize);
  float aperture = (1.0 - smoothstep(0.88, 1.05, apertureRadius)) * transmission;
  if (aperture >= 0.999) return vec4(0.0);

  // Give the glass a shallow curvature around the common optical axis.
  uv += (uv - opening.xy) * (0.018 * min(dot(fromAxis, fromAxis), 5.0)) * transmission;
  float opacity = (1.0 - aperture) * imageEdge(uv);
  return vec4(texture(image, uv).rgb * opacity, opacity);
}

void main() {
  vec2 screen = (screenUv - uProjection.zw) * uProjection.xy;
  float roll = uCamera.w;
  mat2 twist = mat2(cos(roll), sin(roll), -sin(roll), cos(roll));
  vec2 ray = twist * screen / (1.0 + dot(uLean, screen));
  float bodyDistance = uPlanes[0].z - uCamera.z;
  float coverage = 1.0;
  vec4 scene = vec4(0.0);
  if (bodyDistance > 0.0001) {
    vec2 uv = 0.5 + (uCamera.xy + ray * bodyDistance - uPlanes[0].xy) * bodyRatio;
    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) {
      color = vec4(0.0);
      return;
    }
    vec4 body = texture(uCameraBody, uv);
    coverage = body.a * clamp(uv.x / 0.07, 0.0, 1.0) * clamp((1.0 - uv.x) / 0.16, 0.0, 1.0)
      * clamp(uv.y / 0.10, 0.0, 1.0) * clamp((1.0 - uv.y) / 0.12, 0.0, 1.0);
    vec4 opening = uOpenings[0];
    float radius = length((uv - opening.xy) / opening.zw);
    float transmission = smoothstep(0.085, 0.173, opening.z / bodyDistance);
    float opacity = 1.0 - transmission * (1.0 - smoothstep(0.84, 1.08, radius));
    scene = vec4(body.rgb * opacity, opacity);
  }

  // Trace from the nearest surface to the set. Opaque metal stops the ray before it samples deeper textures.
  if (scene.a < 0.999) scene += (1.0 - scene.a) * opticalSurface(uBarrel, uPlanes[1], uOpenings[1], ray, false);
  if (scene.a < 0.999) scene += (1.0 - scene.a) * opticalSurface(uGlass, uPlanes[2], uOpenings[2], ray, false);
  if (scene.a < 0.999) scene += (1.0 - scene.a) * opticalSurface(uIris, uPlanes[3], uOpenings[3], ray, true);
  if (scene.a < 0.999) scene.rgb += (1.0 - scene.a) * room(ray);
  color = vec4(scene.rgb * coverage, coverage);
}
`;

// The opening contours are measured against the supplied photographs, in image UV coordinates.
const openings = [
  [637 / 1501, 599 / 1048, 107 / 1501, 104 / 1048],
  [0.547, 0.495, 0.096, 0.155],
  [0.55, 0.527, 0.105, 0.17],
  [0.597, 0.548, 0.033, 0.057],
] as const;

// Each layer has its own metric depth and width. Its registration point sits behind the previous opening.
const surfaces = [
  { z: 0, width: 1, registration: [0.5, 0.5] },
  { z: 0.065, width: 0.48, registration: [0.517, 0.472] },
  { z: 0.132, width: 0.33, registration: [0.514, 0.503] },
  { z: 0.178, width: 0.225, registration: [0.561, 0.52] },
  { z: 0.335, width: 0.40, registration: [0.477, 0.539] },
] as const;

type Point = readonly [number, number];
const axis: Point[] = [];
const planes = surfaces.flatMap(({ z, width, registration }, index) => {
  const aspect = index === 0 ? bodyAspect : imageAspect;
  const [x, y] = axis[index - 1] ?? [0, 0];
  const centerX = x - (registration[0] - 0.5) * width;
  const centerY = y - ((registration[1] - 0.5) * width) / aspect;
  const opening = openings[index];
  if (opening) {
    axis.push([
      centerX + (opening[0] - 0.5) * width,
      centerY + ((opening[1] - 0.5) * width) / aspect,
    ]);
  }
  return [centerX, centerY, z, width];
});

export const opticalAxis: readonly Point[] = axis;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Could not allocate the hero shader');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  const message = gl.getShaderInfoLog(shader);
  gl.deleteShader(shader);
  throw new Error(message || 'Could not compile the hero shader');
}

export function getCameraContext(canvas: HTMLCanvasElement) {
  return canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  });
}

export function createCameraRenderer(
  canvas: HTMLCanvasElement,
  gl: WebGL2RenderingContext,
  images: HTMLImageElement[],
) {
  const textures: WebGLTexture[] = [];
  const program = gl.createProgram();
  if (!program) return;
  const dispose = () => {
    textures.forEach((texture) => gl.deleteTexture(texture));
    gl.deleteProgram(program);
  };
  const shaders: WebGLShader[] = [];
  try {
    shaders.push(compile(gl, gl.VERTEX_SHADER, vertexSource));
    shaders.push(compile(gl, gl.FRAGMENT_SHADER, fragmentSource));
    shaders.forEach((shader) => gl.attachShader(program, shader));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || 'Could not link the hero shaders');
    }
    gl.useProgram(program);
    gl.uniform4fv(gl.getUniformLocation(program, 'uPlanes[0]'), planes);
    gl.uniform4fv(gl.getUniformLocation(program, 'uOpenings[0]'), openings.flat());
    const samplers = ['uCameraBody', 'uBarrel', 'uGlass', 'uIris', 'uStudio'];
    images.forEach((image, index) => {
      const texture = gl.createTexture();
      if (!texture) throw new Error('Could not allocate a hero texture');
      textures.push(texture);
      gl.activeTexture(gl.TEXTURE0 + index);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.uniform1i(gl.getUniformLocation(program, samplers[index]), index);
    });
    if (gl.getError() !== gl.NO_ERROR) throw new Error('Could not upload the hero textures');
  } catch (error) {
    dispose();
    throw error;
  } finally {
    shaders.forEach((shader) => gl.deleteShader(shader));
  }

  const camera = gl.getUniformLocation(program, 'uCamera');
  const projection = gl.getUniformLocation(program, 'uProjection');
  const lean = gl.getUniformLocation(program, 'uLean');

  return {
    resize(width: number, height: number) {
      const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(1_500_000 / (width * height)));
      const renderWidth = Math.max(1, Math.round(width * ratio));
      const renderHeight = Math.max(1, Math.round(height * ratio));
      if (canvas.width === renderWidth && canvas.height === renderHeight) return;
      canvas.width = renderWidth;
      canvas.height = renderHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(pose: { x: number; y: number; z: number; roll: number; yaw: number }, view: readonly [number, number, number, number]) {
      gl.uniform4f(camera, pose.x, pose.y, pose.z, pose.roll);
      gl.uniform4f(projection, ...view);
      gl.uniform2f(lean, pose.yaw, -pose.yaw * 0.24);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose,
  };
}
