// The viewport and sprite use the same pixel grid. The shader changes color at fixed coordinates.
export const vertex = `#version 300 es
void main() {
  // A single oversized triangle covers the viewport without a shared edge.
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}
`;

export const fragment = `#version 300 es
precision highp float;

out vec4 fragmentColor;
uniform sampler2D poster;
uniform vec3 meteor; // Time since launch and two random placement seeds.
uniform float time;

const vec2 fire = vec2(0.429, 0.784);
const vec3 amber = vec3(1.0, 0.49, 0.15);

float ellipse(vec2 p, vec2 center, vec2 radii) {
  vec2 d = (p - center) / radii;
  return 1.0 - smoothstep(0.0, 1.0, dot(d, d));
}

float shootingStar(vec2 p) {
  vec2 start = vec2(mix(0.395, 0.485, meteor.y), mix(0.108, 0.24, meteor.z));
  vec2 direction = vec2(0.112, 0.059);
  vec2 offset = p - (start + direction * meteor.x);
  float trail = -dot(offset, direction) / dot(direction, direction);
  float distanceToTrail = length(offset + direction * clamp(trail, 0.0, 0.18));
  float rise = smoothstep(0.0, 0.12, meteor.x);
  float fade = 1.0 - smoothstep(0.36, 0.81, meteor.x);
  return rise * fade * (1.0 - smoothstep(0.0, 0.19, trail))
       * (1.0 - smoothstep(0.0005, 0.0018, distanceToTrail));
}

float embers(ivec2 pixel, vec2 size) {
  float light = 0.0;
  for (int i = 0; i < 4; i++) {
    float seed = float(i) * 0.31;
    float life = fract(time * (0.23 + seed * 0.08) + seed);
    vec2 center = fire + vec2((seed - 0.5) * 0.012 + life * 0.004, -0.013 - life * 0.032);
    if (all(equal(pixel, ivec2(center * size)))) {
      light += smoothstep(0.08, 0.25, life) * (1.0 - smoothstep(0.42, 0.94, life));
    }
  }
  return light;
}

void main() {
  ivec2 size = textureSize(poster, 0);
  ivec2 pixel = ivec2(int(gl_FragCoord.x), size.y - 1 - int(gl_FragCoord.y));
  vec2 p = (vec2(pixel) + 0.5) / vec2(size);
  vec3 color = texelFetch(poster, pixel, 0).rgb;

  // Campfire and windows only vary the existing warm pixels. The rocks, cabin, and flame stay in place.
  float warmth = smoothstep(0.09, 0.45, color.r - color.b);
  float flicker = 0.64 * sin(time * 3.4) + 0.25 * sin(time * 5.2 + 1.4) + 0.11 * sin(time * 7.0);
  float flame = ellipse(p, fire, vec2(0.019, 0.031));
  float cabin = ellipse(p, vec2(0.278, 0.664), vec2(0.126, 0.103));
  float windows = 0.024 * sin(time * 0.74) + 0.011 * sin(time * 1.63 + 0.91);
  color *= 1.0 + (0.095 * flame * flicker + cabin * windows) * warmth;

  // Keep a margin around the banks and foreground rocks. Only brightness changes in open water.
  float lake = smoothstep(0.640, 0.695, p.x) * smoothstep(0.692, 0.725, p.y);
  float reflection = ellipse(p, vec2(0.433, 0.925), vec2(0.031, 0.037)) * warmth;
  float wave = sin(p.y * 272.0 + p.x * 14.0 - time * 1.18);
  float smallWave = sin(p.y * 411.0 - p.x * 28.0 + time * 1.47);
  color *= 1.0 + lake * (0.045 * wave + 0.024 * smallWave)
               + reflection * (0.062 * flicker + 0.036 * smallWave);

  if (p.x > 0.29 && p.y < 0.39) {
    float openSky = smoothstep(0.29, 0.39, p.x) * (1.0 - smoothstep(0.305, 0.38, p.y));
    float star = smoothstep(0.23, 0.59, color.r);
    float twinkle = sin(time * (0.7 + fract(p.x * 51.0)) + p.x * 89.0 + p.y * 53.0);
    color *= 1.0 + 0.22 * twinkle * star * openSky;
    float haze = ellipse(p, vec2(0.640 + 0.054 * sin(time * 0.12), 0.313), vec2(0.27, 0.056));
    color += vec3(0.021, 0.040, 0.067) * haze * openSky * (0.10 + 0.04 * sin(time * 0.31 - p.x * 7.0));
    if (meteor.x >= 0.0 && meteor.x < 0.81) {
      color += vec3(0.54, 0.70, 0.87) * 0.60 * shootingStar(p) * openSky;
    }
  }

  if (abs(p.x - fire.x) < 0.017 && p.y > 0.737 && p.y < 0.774) {
    color += amber * embers(pixel, vec2(size)) * 0.50;
  }
  fragmentColor = vec4(color, 1.0);
}
`;
