import { createProgram, createBuffer, attribute, createGpuAnimation } from './gpu-animation.js';
import { buildRecentFixShape } from './recent-fix-shapes.js';
import { createRecentFixes2D } from './recent-fixes-2d.js';

const projection = `
uniform vec2 uSize;
uniform float uTime;
uniform float uMorph;
vec4 project(vec3 p){
 float q=uMorph*uMorph*(3.0-2.0*uMorph),wave=sin(3.14159265*q);
 float yaw=.28+sin(uTime*.27)*.30+wave*.95,pitch=-.13+cos(uTime*.22)*.12;
 float x=p.x*cos(yaw)+p.z*sin(yaw),z=-p.x*sin(yaw)+p.z*cos(yaw);
 float y=p.y*cos(pitch)-z*sin(pitch);z=p.y*sin(pitch)+z*cos(pitch);
 float depth=550.0/(550.0-z),scale=min(uSize.x/380.0,uSize.y/300.0);
 vec2 pixel=vec2(uSize.x*.5+x*scale*depth,uSize.y*.48+y*scale*depth);
 return vec4(pixel.x/uSize.x*2.0-1.0,1.0-pixel.y/uSize.y*2.0,z,depth);
}
`;
const vertex = `
precision highp float;
attribute vec4 aFrom;
attribute vec4 aTo;
attribute vec2 aSeed;
uniform float uDpr;
varying vec3 vColor;
varying float vAlpha;
varying float vCore;
varying float vGlow;
` + projection + `
vec3 palette(float n){if(n<.5)return vec3(93.,176.,225.)/255.;if(n<1.5)return vec3(77.,219.,205.)/255.;if(n<2.5)return vec3(170.,247.,189.)/255.;return vec3(230.,151.,111.)/255.;}
void main(){
 if(aFrom.w<-.5){
  vec2 pixel=vec2(fract(aFrom.x+uTime*.004*(mod(aSeed.x,3.0)+1.0))*uSize.x,(aFrom.y+sin(uTime*.19+aSeed.x)*.013)*uSize.y);
  gl_Position=vec4(pixel.x/uSize.x*2.-1.,1.-pixel.y/uSize.y*2.,0.,1.);
  gl_PointSize=(1.0+aSeed.y)*uDpr;vColor=vec3(139.,200.,218.)/255.;vAlpha=.06+aSeed.y*.17;vCore=.5;vGlow=0.;return;
 }
 float q=uMorph*uMorph*(3.0-2.0*uMorph),wave=sin(3.14159265*q),i=aSeed.x;
 vec4 p=mix(aFrom,aTo,q);float phi=i*.037+uTime*.7,swirl=wave*(.35+aSeed.y*.95);
 p.xyz+=vec3(sin(phi)*65.,cos(phi*.89)*45.,sin(phi*.71)*105.)*swirl;
 p.y+=sin(uTime*.75+i*.028)*1.5;
 vec4 projected=project(p.xyz);gl_Position=vec4(projected.xy,0.,1.);
 float pulse=pow((1.0+sin(uTime*2.1+i*.037))*.5,10.0),scale=min(uSize.x/380.,uSize.y/300.);
 float core=(.68+aSeed.y*.62+pulse*.8)*projected.w*scale*.79;
 float size=max(3.0,core*6.0);gl_PointSize=size*uDpr;vCore=core/size*.5;
 vGlow=step(.84,pulse)*(1.0-step(.5,mod(i,4.0)));
 vColor=palette(floor(p.w+.5));vAlpha=clamp(.18+(projected.z+180.0)/650.0+pulse*.43,0.0,1.0);
}
`;
const fragment = `
precision mediump float;
varying vec3 vColor;
varying float vAlpha;
varying float vCore;
varying float vGlow;
void main(){vec2 p=gl_PointCoord-.5;float edge=max(abs(p.x),abs(p.y));float core=1.0-smoothstep(max(0.,vCore-.015),vCore+.015,edge);float glow=exp(-dot(p,p)*15.0)*.045*vGlow;float a=core*vAlpha+glow;if(a<.002)discard;gl_FragColor=vec4(vColor,a);}
`;
const lineVertex = `
precision highp float;
attribute vec4 aPosition;
varying float vAlpha;
` + projection + `
void main(){
 if(aPosition.w>.5){float u=aPosition.x,b=aPosition.y;vec2 pixel=vec2(u*uSize.x,uSize.y*.48+sin(u*5.+uTime*.27+b*.22)*uSize.y*.17+(b-2.)*12.);gl_Position=vec4(pixel.x/uSize.x*2.-1.,1.-pixel.y/uSize.y*2.,0.,1.);vAlpha=.055;}
 else{vec4 p=project(aPosition.xyz);gl_Position=vec4(p.xy,0.,1.);vAlpha=.082;}
}
`;
const lineFragment = `precision mediump float;varying float vAlpha;void main(){gl_FragColor=vec4(.44,.72,.78,vAlpha);}`;

export function createRecentFixes(canvas, sceneIds, initiallyPaused = false) {
 const N=2100, dustCount=120;
 const random=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
 const shapes=sceneIds.map(id=>new Float32Array(buildRecentFixShape(id,N).flat()));
 let from=shapes[0],to=shapes[0],transition=1,paused=initiallyPaused,uploadScene=()=>{};
 const animation=createGpuAnimation(canvas,initiallyPaused,gl=>{
  const program=createProgram(gl,vertex,fragment),linesProgram=createProgram(gl,lineVertex,lineFragment);
  const fromBuffer=createBuffer(gl,new Float32Array(0)),toBuffer=createBuffer(gl,new Float32Array(0));
  const seeds=new Float32Array((N+dustCount)*2);
  for(let i=0;i<N+dustCount;i++)seeds.set([i,random(i+19)],i*2);
  const seedBuffer=createBuffer(gl,seeds);
  const lineData=[];
  for(let j=-8;j<=8;j++){const x=j*38;lineData.push(x,132,-300,0,x,132,300,0,-300,132,x,0,300,132,x,0);}
  for(let b=0;b<5;b++)for(let j=0;j<120;j++)lineData.push(j/120,b,0,1,(j+1)/120,b,0,1);
  const lines=createBuffer(gl,new Float32Array(lineData));
  const positions=source=>{
   const out=new Float32Array((N+dustCount)*4);out.set(source);
   for(let i=0;i<dustCount;i++)out.set([random(i+1000),random(i+2000),0,-1],(N+i)*4);
   return out;
  };
  uploadScene=()=>{
   gl.bindBuffer(gl.ARRAY_BUFFER,fromBuffer);gl.bufferData(gl.ARRAY_BUFFER,positions(from),gl.STATIC_DRAW);
   gl.bindBuffer(gl.ARRAY_BUFFER,toBuffer);gl.bufferData(gl.ARRAY_BUFFER,positions(to),gl.STATIC_DRAW);
  };
  uploadScene();
  const locations=p=>Object.fromEntries(['uSize','uTime','uMorph','uDpr'].map(n=>[n,gl.getUniformLocation(p,n)]));
  const loc=locations(program),lineLoc=locations(linesProgram);
  const uniforms=(p,values,{width,height,dpr,time})=>{gl.useProgram(p);gl.uniform2f(values.uSize,width,height);gl.uniform1f(values.uTime,time);gl.uniform1f(values.uMorph,transition);gl.uniform1f(values.uDpr,dpr);};
  return {
   render(state){
    transition=Math.min(1,transition+state.delta/1.65);
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    uniforms(linesProgram,lineLoc,state);attribute(gl,linesProgram,'aPosition',lines,4);gl.drawArrays(gl.LINES,0,lineData.length/4);
    uniforms(program,loc,state);attribute(gl,program,'aFrom',fromBuffer,4);attribute(gl,program,'aTo',toBuffer,4);attribute(gl,program,'aSeed',seedBuffer,2);gl.drawArrays(gl.POINTS,0,N+dustCount);
   },
   setPaused(value){paused=value;if(value)transition=1;},
   destroy(){for(const buffer of [fromBuffer,toBuffer,seedBuffer,lines])gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteProgram(linesProgram);}
  };
 });
 if(!animation){canvas.dataset.renderer='canvas-2d';return createRecentFixes2D(canvas,sceneIds,initiallyPaused);}
 return {
  setActiveIndex(index){
   const q=transition*transition*(3-2*transition),snapshot=new Float32Array(from.length);
   for(let i=0;i<from.length;i++)snapshot[i]=from[i]+(to[i]-from[i])*q;
   from=snapshot;to=shapes[index]||shapes[0];transition=paused?1:0;uploadScene();animation.redraw();
  },
  setPaused:animation.setPaused,
  destroy:animation.destroy
 };
}
