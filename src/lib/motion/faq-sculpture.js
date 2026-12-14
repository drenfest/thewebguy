import { createProgram, createBuffer, attribute, createGpuAnimation } from './gpu-animation.js';
import { faqShapes } from './faq-shapes.js';
import { createFaqSculpture2D } from './faq-sculpture-2d.js';

export function sampleFaqShapes(count = 540) {
  return faqShapes.map(group => {
    const paths = group.map(d => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); return p; });
    const lengths = paths.map(p => p.getTotalLength()), total = lengths.reduce((a, b) => a + b, 0);
    return Array.from({ length: count }, (_, i) => {
      let distance = (i + .5) / count * total, j = 0;
      while (j < paths.length - 1 && distance > lengths[j]) distance -= lengths[j++];
      const a = paths[j].getPointAtLength(distance), b = paths[j].getPointAtLength(Math.min(lengths[j], distance + 1));
      return [a.x, a.y, Math.atan2(b.y - a.y, b.x - a.x), j];
    });
  });
}

const vertex = `precision highp float;
attribute vec4 aFrom; attribute vec4 aTo; attribute vec2 aSeed;
uniform vec2 uSize; uniform float uTime; uniform float uMorph; uniform float uDpr;
varying vec3 vColor; varying float vAlpha;
void main(){
 float q=uMorph*uMorph*(3.-2.*uMorph),i=aSeed.x,layer=aSeed.y;
 vec4 p=mix(aFrom,aTo,q);
 float offset=(layer-11.5)*.48+sin(i*.036+uTime*1.1+layer*.29)*3.8+sin(uTime*.72+layer*.29)*1.4;
 vec3 pos=vec3(p.xy+vec2(-sin(p.z),cos(p.z))*offset,(layer-11.5)*2.35+sin(i*.027-uTime*.8+layer*.29)*4.3);
 if(layer<0.){float a=i*6.2831853;float r=119.+aFrom.x*5.;pos=vec3(cos(a)*r,sin(a)*r*.35+72.,sin(a)*r*.55);}
 float yaw=sin(uTime*.46)*.33,pitch=-.12+sin(uTime*.33)*.11;
 float x=pos.x*cos(yaw)+pos.z*sin(yaw),z=-pos.x*sin(yaw)+pos.z*cos(yaw),y=pos.y*cos(pitch)-z*sin(pitch);z=pos.y*sin(pitch)+z*cos(pitch);
 float scale=min(uSize.x*.00365,uSize.y*.0035),depth=480./(480.-z);
 vec2 pixel=vec2(uSize.x*.5+x*depth*scale,uSize.y*.46+y*depth*scale);
 gl_Position=vec4(pixel.x/uSize.x*2.-1.,1.-pixel.y/uSize.y*2.,0.,1.);gl_PointSize=2.*uDpr;
 float hue=layer/23.,pulse=pow(.5+.5*sin(i*.035-uTime*2.4+layer*.19),6.);
 vColor=vec3(65.+94.*hue+35.*pulse,156.+74.*hue,230.-55.*hue)/255.;vAlpha=.11+.15*hue+.35*pulse;
 if(layer<0.){vColor=vec3(.43,.73,.86);vAlpha=.055+aFrom.x*.014;}
}`;
const fragment = `precision mediump float;varying vec3 vColor;varying float vAlpha;void main(){gl_FragColor=vec4(vColor,vAlpha);}`;

export function createFaqSculpture(canvas, initiallyPaused = false, initialScene = 0) {
  const shapes = sampleFaqShapes(), count = shapes[0].length, layers = 24;
  // Two endpoints for every segment; long SVG moves are omitted by collapsing the segment.
  const expand = shape => {
    const out = [];
    for (let layer = 0; layer < layers; layer++) for (let i = 1; i < count; i++) {
      const a = shape[i - 1], b = shape[i], joined = a[3] === b[3] && Math.hypot(a[0] - b[0], a[1] - b[1]) < 25;
      out.push(...a, ...(joined ? b : a));
    }
    for (let ring = 0; ring < 5; ring++) for (let k = 0; k < 160; k++) out.push(ring, 0, 0, 0, ring, 0, 0, 0);
    return new Float32Array(out);
  };
  let from = shapes[initialScene], to = from, transition = 1, paused = initiallyPaused, upload = () => {};
  const animation = createGpuAnimation(canvas, initiallyPaused, gl => {
    const program = createProgram(gl, vertex, fragment);
    const fromBuffer = createBuffer(gl, new Float32Array(0)), toBuffer = createBuffer(gl, new Float32Array(0));
    const seeds = [];
    for (let layer = 0; layer < layers; layer++) for (let i = 1; i < count; i++) seeds.push(i - 1, layer, i, layer);
    for (let ring = 0; ring < 5; ring++) for (let k = 0; k < 160; k++) seeds.push(k / 160, -1, (k + 1) / 160, -1);
    const seedBuffer = createBuffer(gl, new Float32Array(seeds));
    upload = () => { for (const [buffer, data] of [[fromBuffer, from], [toBuffer, to]]) { gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, expand(data), gl.STATIC_DRAW); } };
    upload();
    const loc = Object.fromEntries(['uSize', 'uTime', 'uMorph', 'uDpr'].map(n => [n, gl.getUniformLocation(program, n)]));
    return {
      render({ width, height, time, delta, dpr }) {
        transition = Math.min(1, transition + delta / 1.2);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(program); gl.uniform2f(loc.uSize, width, height); gl.uniform1f(loc.uTime, time); gl.uniform1f(loc.uMorph, transition); gl.uniform1f(loc.uDpr, dpr);
        attribute(gl, program, 'aFrom', fromBuffer, 4); attribute(gl, program, 'aTo', toBuffer, 4); attribute(gl, program, 'aSeed', seedBuffer, 2); gl.drawArrays(gl.LINES, 0, seeds.length / 2);
      },
      setPaused(value) { paused = value; if (value) transition = 1; },
      destroy() { [fromBuffer, toBuffer, seedBuffer].forEach(b => gl.deleteBuffer(b)); gl.deleteProgram(program); }
    };
  });
  if (!animation) { canvas.dataset.renderer = 'canvas-2d'; return createFaqSculpture2D(canvas, shapes, initiallyPaused, initialScene); }
  return {
    setActiveIndex(index) {
      const q = transition * transition * (3 - 2 * transition);
      from = from.map((p, i) => p.map((v, j) => v + (to[i][j] - v) * q)); to = shapes[index] || shapes[0]; transition = paused ? 1 : 0; upload(); animation.redraw();
    },
    setPaused: animation.setPaused, destroy: animation.destroy
  };
}
