import { fragment, vertex } from './shaders.js';

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Could not allocate the scene shader.');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

  const log = gl.getShaderInfoLog(shader);
  gl.deleteShader(shader);
  throw new Error(log || 'Could not compile the scene shader.');
}

function createProgram(gl) {
  const program = gl.createProgram();
  if (!program) throw new Error('Could not allocate the scene program.');

  const shaders = [];
  try {
    shaders.push(compile(gl, gl.VERTEX_SHADER, vertex));
    shaders.push(compile(gl, gl.FRAGMENT_SHADER, fragment));
    for (const shader of shaders) gl.attachShader(program, shader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || 'Could not link the scene program.');
    }
    return program;
  } catch (error) {
    gl.deleteProgram(program);
    throw error;
  } finally {
    for (const shader of shaders) gl.deleteShader(shader);
  }
}

export function createRenderer(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl || gl.isContextLost()) return null;

  const program = createProgram(gl);
  const texture = gl.createTexture();
  const uniforms = Object.fromEntries(
    ['poster', 'view', 'pointer', 'meteor', 'time'].map(name => [name, gl.getUniformLocation(program, name)]),
  );
  gl.useProgram(program);
  gl.uniform1i(uniforms.poster, 0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const maxViewport = gl.getParameter(gl.MAX_VIEWPORT_DIMS);

  return {
    upload(image) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      if (gl.getError() !== gl.NO_ERROR) throw new Error('Could not upload the scene photograph.');
    },
    resize(width, height, image, positionX, positionY) {
      // Bound per-frame work independently of DPR while retaining high-density output on phones.
      const pixelBudget = width <= 768 ? 850_000 : 1_750_000;
      const scale = Math.min(devicePixelRatio, 2, Math.sqrt(pixelBudget / (width * height)),
                             maxViewport[0] / width, maxViewport[1] / height);
      const pixelsWide = Math.max(1, Math.round(width * scale));
      const pixelsHigh = Math.max(1, Math.round(height * scale));
      if (canvas.width !== pixelsWide) canvas.width = pixelsWide;
      if (canvas.height !== pixelsHigh) canvas.height = pixelsHigh;
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);

      // Match the poster's object-fit and object-position so fallback never reframes.
      const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const visibleWidth = width / (image.naturalWidth * cover);
      const visibleHeight = height / (image.naturalHeight * cover);
      gl.uniform4f(uniforms.view, (1 - visibleWidth) * positionX, (1 - visibleHeight) * positionY,
                   visibleWidth, visibleHeight);
    },
    draw(time, x, y, meteorTime, meteorX, meteorY) {
      if (gl.isContextLost()) return false;
      gl.uniform1f(uniforms.time, time);
      gl.uniform2f(uniforms.pointer, x, y);
      gl.uniform3f(uniforms.meteor, meteorTime, meteorX, meteorY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
  };
}
