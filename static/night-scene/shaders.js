// Scene coordinates run from the top left of the lakeside photograph to the bottom right.
export const vertex = `#version 300 es
out vec2 screenUV;

void main() {
  // A single oversized triangle covers the viewport without a shared edge.
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
  screenUV = vec2(corner.x, 1.0 - corner.y);
}
`;

export const fragment = `#version 300 es
precision highp float;

in vec2 screenUV;
out vec4 fragmentColor;
uniform sampler2D poster;
uniform vec4 view; // UV origin and size of the CSS cover crop.
uniform vec2 pointer;
uniform vec3 meteor; // Time since launch and two random placement seeds.
uniform float time;

const vec2 fire = vec2(0.429, 0.785);
const vec3 amber = vec3(1.0, 0.49, 0.15);
const float aspect = 1672.0 / 941.0;

float random(vec2 id) {
  return fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453);
}

float ellipse(vec2 p, vec2 center, vec2 radii) {
  vec2 d = (p - center) / radii;
  return 1.0 - smoothstep(0.0, 1.0, dot(d, d));
}

float lake(vec2 p) {
  // The water opens behind the point and wraps around the rocks in front of it.
  float waterline = 0.673 + 0.014 * smoothstep(0.73, 1.0, p.x);
  float topOfPoint = 0.733 + 0.10 * smoothstep(0.49, 0.63, p.x);
  float footOfPoint = 0.93 - 0.065 * smoothstep(0.39, 0.53, p.x);
  float behind = smoothstep(0.40, 0.43, p.x) * (1.0 - smoothstep(topOfPoint - 0.01, topOfPoint, p.y));
  float beyond = smoothstep(0.609, 0.656, p.x);
  float inFront = smoothstep(footOfPoint, footOfPoint + 0.019, p.y) * smoothstep(0.39, 0.44, p.x);
  return smoothstep(waterline, waterline + 0.026, p.y) * max(behind, max(beyond, inFront));
}

float stars(vec2 p) {
  vec2 grid = p * vec2(48.0, 27.0);
  vec2 id = floor(grid);
  float seed = random(id);
  vec2 distanceToStar = fract(grid) - vec2(0.21 + 0.58 * seed, 0.23 + 0.54 * random(id + 13.7));
  float pulse = sin(time * (0.39 + seed * 1.3) + seed * 73.0)
              + 0.41 * sin(time * 1.09 + seed * 18.0);
  return smoothstep(0.67, 0.93, seed) * (0.38 + 0.19 * pulse)
       * (1.0 - smoothstep(0.012, 0.073, length(distanceToStar)));
}

float shootingStar(vec2 p) {
  vec2 start = vec2(mix(0.25, 0.69, meteor.y), mix(0.10, 0.23, meteor.z));
  // Keep the path in the visible sky on narrow portrait crops as well.
  start = clamp(start, view.xy + view.zw * vec2(0.24, 0.13), view.xy + view.zw * vec2(0.64, 0.34));
  vec2 direction = vec2(0.135, 0.072);
  vec2 head = start + direction * meteor.x;
  vec2 offset = p - head;
  float trail = -dot(offset, direction) / dot(direction, direction);
  float distanceToTrail = length(offset + direction * clamp(trail, 0.0, 0.22));
  float rise = smoothstep(0.0, 0.10, meteor.x);
  float fade = 1.0 - smoothstep(0.34, 0.81, meteor.x);
  return rise * fade * (1.0 - smoothstep(0.0, 0.23, trail))
       * (1.0 - smoothstep(0.00024, 0.0012, distanceToTrail));
}

float embers(vec2 p) {
  float light = 0.0;
  for (int i = 0; i < 8; i++) {
    float seed = float(i) * 0.137;
    float life = fract(time * (0.28 + seed * 0.16) + seed * 4.1);
    float rise = life * (0.029 + 0.032 * seed);
    vec2 center = fire + vec2((seed - 0.43) * 0.014 + rise * 0.23, -rise);
    center.x += sin(life * 5.0 + seed * 19.0) * life * 0.005;
    float radius = mix(0.0017, 0.0006, life);
    float fade = smoothstep(0.06, 0.20, life) * (1.0 - smoothstep(0.36, 0.95, life));
    light += ellipse(p, center, vec2(radius, radius * aspect)) * fade;
  }
  return light;
}

void main() {
  vec2 uv = view.xy + screenUV * view.zw;
  // Sky, ridges and foreground move at different rates. Ease the displacement
  // at the plate edges to keep the full cover crop valid at every aspect ratio.
  float depth = 0.0009 + 0.0017 * smoothstep(0.31, 0.56, uv.y)
                       + 0.0050 * smoothstep(0.56, 0.84, uv.y);
  depth += 0.0032 * (1.0 - smoothstep(0.06, 0.25, uv.x));
  vec2 edge = smoothstep(vec2(0.0), vec2(0.016), min(uv, 1.0 - uv));
  vec2 p = uv - pointer * depth * edge;

  float water = lake(p);
  float wave = sin(152.0 * p.y + 13.0 * p.x - time * 1.15);
  float fineWave = sin(382.0 * p.y - 24.0 * p.x + time * 1.63);
  float rippleDepth = smoothstep(0.67, 0.97, p.y);
  vec2 sampleUV = p + water * vec2((wave + 0.33 * fineWave) * mix(0.0007, 0.0040, rippleDepth),
                                   fineWave * rippleDepth * 0.00085);

  float flicker = 0.54 * sin(time * 8.3) + 0.29 * sin(time * 13.7 + 1.4) + 0.17 * sin(time * 21.4);
  float flame = ellipse(p, fire - vec2(0.0, 0.002), vec2(0.026, 0.027));
  sampleUV += flame * vec2(sin(158.0 * p.y - time * 7.0) * 0.003,
                          sin(264.0 * p.x + time * 5.1) * 0.0015 - flicker * 0.003);

  vec3 color = texture(poster, sampleUV).rgb;
  float warmth = smoothstep(0.035, 0.35, color.r - color.b);
  float cabin = ellipse(p, vec2(0.280, 0.669), vec2(0.147, 0.119));
  float windows = 0.055 * sin(time * 0.72) + 0.028 * sin(time * 1.73 + 0.91);
  float reflection = water * ellipse(p, vec2(0.438, 0.934), vec2(0.074, 0.077));
  float spill = ellipse(p, fire, vec2(0.071, 0.041));
  color *= 1.0 + (cabin * windows + (0.21 * flame + 0.08 * spill + 0.19 * reflection) * flicker) * warmth;
  color += amber * spill * (0.004 + 0.004 * flicker);
  color *= 1.0 + water * (wave * 0.010 + fineWave * 0.012);

  if (p.x > 0.39 && p.y < 0.69 && p.y > 0.52) {
    float drift = sin(12.0 * p.x - time * 0.079) * 0.009;
    float haze = ellipse(p, vec2(0.627 + 0.036 * sin(time * 0.12), 0.623 + drift), vec2(0.243, 0.041));
    color += vec3(0.064, 0.104, 0.145) * haze * (0.11 + 0.05 * sin(time * 0.39 - p.x * 8.0));
  }

  if (p.x > 0.24 && p.y < 0.35) {
    float clearSky = smoothstep(0.25, 0.43, p.x) * (1.0 - smoothstep(0.28, 0.35, p.y));
    color += vec3(0.57, 0.70, 0.86) * stars(p) * clearSky;
    if (meteor.x >= 0.0 && meteor.x < 0.81) {
      color += vec3(0.61, 0.75, 0.91) * 0.69 * shootingStar(p) * clearSky;
    }
  }

  if (abs(p.x - fire.x) < 0.042 && p.y > 0.715 && p.y < fire.y) {
    color += amber * embers(p) * 0.81;
  }

  fragmentColor = vec4(color, 1.0);
}
`;
