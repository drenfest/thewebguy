// Shared WebGL setup and lifecycle. Scene math stays in vertex/fragment shaders.
export function createProgram(gl, vertexSource, fragmentSource) {
  const shaders = [];
  let program;
  try {
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
      const shader = gl.createShader(type);
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    }
    program = gl.createProgram();
    shaders.forEach(shader => gl.attachShader(program, shader));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    return program;
  } catch (error) {
    if (program) gl.deleteProgram(program);
    throw error;
  } finally {
    shaders.forEach(shader => gl.deleteShader(shader));
  }
}

export function createBuffer(gl, data, usage = gl.STATIC_DRAW) {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, usage);
  return buffer;
}

export function attribute(gl, program, name, buffer, size, stride = 0, offset = 0) {
  const location = gl.getAttribLocation(program, name);
  if (location < 0) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset);
}

export function createGpuAnimation(canvas, initiallyPaused, createScene, { initialTime = 0, maxDpr = 1.5 } = {}) {
  let gl;
  try {
    gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: "high-performance" });
  } catch { return null; }
  if (!gl) return null;
  const maxDimension = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE);

  let scene;
  let paused = initiallyPaused, visible = true, lost = false, destroyed = false;
  let frame = 0, last = 0, time = initialTime;
  let width = 1, height = 1, dpr = 1;
  function redraw(delta = 0) {
    if (!scene || lost || destroyed) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    scene.render({ width, height, dpr, time, delta });
  }
  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    dpr = Math.min(window.devicePixelRatio || 1, maxDpr, maxDimension / width, maxDimension / height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    scene?.resize?.({ width, height, dpr });
    redraw();
  }
  function loop(now) {
    frame = 0;
    if (destroyed || paused || !visible || lost || document.hidden) { last = 0; return; }
    const interval = width < 800 ? 1000 / 30 : 1000 / 60;
    if (!last || now - last >= interval - 0.5) {
      const delta = last ? Math.min(0.08, (now - last) / 1000) : 0;
      last = now;
      time += delta;
      redraw(delta);
    }
    frame = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = 0; last = 0;
    if (!destroyed && !paused && visible && !lost && !document.hidden) frame = requestAnimationFrame(loop);
  }
  function initialize() {
    scene = createScene(gl);
    canvas.dataset.renderer = "webgl";
    resize();
  }
  function contextLost(event) {
    event.preventDefault();
    lost = true;
    canvas.dataset.renderer = "webgl-lost";
    sync();
  }
  function contextRestored() {
    if (destroyed) return;
    lost = false;
    initialize();
    sync();
  }
  initialize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  visibilityObserver.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("webglcontextlost", contextLost);
  canvas.addEventListener("webglcontextrestored", contextRestored);
  sync();
  return {
    redraw,
    setPaused(value) { paused = value; scene?.setPaused?.(value); redraw(); sync(); },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect(); visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", contextLost);
      canvas.removeEventListener("webglcontextrestored", contextRestored);
      if (!lost) scene?.destroy();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
