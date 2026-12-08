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

export function createRenderer(canvas, sprite) {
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
    ['poster', 'meteor', 'time'].map(name => [name, gl.getUniformLocation(program, name)]),
  );
  gl.useProgram(program);
  gl.uniform1i(uniforms.poster, 0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, sprite);
  if (gl.getError() !== gl.NO_ERROR) throw new Error('Could not upload the lakeside sprite.');

  // Render one fragment per authored pixel. CSS gives the still and the canvas the same cover crop.
  canvas.width = sprite.naturalWidth;
  canvas.height = sprite.naturalHeight;
  gl.viewport(0, 0, canvas.width, canvas.height);

  return {
    draw(time, meteorTime, meteorX, meteorY) {
      if (gl.isContextLost()) return false;
      gl.uniform1f(uniforms.time, time);
      gl.uniform3f(uniforms.meteor, meteorTime, meteorX, meteorY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
  };
}
