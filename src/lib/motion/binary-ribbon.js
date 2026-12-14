import { createProgram, createBuffer, attribute, createGpuAnimation } from './gpu-animation.js';
import { createBinaryRibbon2D } from './binary-ribbon-2d.js';

const vertex = `
precision highp float;
attribute vec3 aSurface;
attribute vec2 aCorner;
attribute vec2 aCell;
uniform vec2 uSize;
uniform vec2 uGrid;
uniform float uTime;
varying vec2 vUV;
varying vec3 vColor;
varying float vAlpha;
float hash(vec3 p) { return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
vec3 shape(float s,float v,float k,float t) {
 float phase=k*1.85,ww=v*2.0-1.0,x=s*4.9-2.45,ang=s*6.7+t+phase;
 float y=.58*sin(s*4.9+t*.64+phase)+.23*cos(s*9.0-t*.8+phase);
 float z=.63*cos(s*5.1+t*.48+phase),tw=ang+.65*sin(s*5.5-t*.6);
 float width=(.49+.22*sin(s*3.14159265))*(1.0-.10*k),wy=ww*width;
 y+=wy*cos(tw);z+=wy*sin(tw);
 float fold=sin(ww*6.4+s*11.0+t*.9)*.045+sin(ww*13.0-s*7.0+t*.5)*.017;
 y+=fold*sin(tw);z-=fold*cos(tw);
 float roll=-.46+.10*sin(t*.4);
 return vec3(x*cos(roll)-y*sin(roll),x*sin(roll)+y*cos(roll)+.16*k-.14,z+.14*k);
}
vec3 palette(float n) {
 if(n<.5)return vec3(34.,111.,201.)/255.;
 if(n<1.5)return vec3(42.,166.,238.)/255.;
 if(n<2.5)return vec3(58.,201.,218.)/255.;
 if(n<3.5)return vec3(73.,219.,158.)/255.;
 if(n<4.5)return vec3(164.,244.,180.)/255.;
 return vec3(228.,255.,246.)/255.;
}
void main() {
 float t=uTime*.20,k=aSurface.z;
 vec3 p=shape(aSurface.x,aSurface.y,k,t);
 float mobile=1.0-step(800.0,uSize.x),scale=mix(.87,.76,mobile);
 float cx=mix(.55,.09,mobile),cy=mix(.03,.64,mobile),q=1.0/(1.0+p.z*.16);
 vec2 pixel=vec2((1.0+cx)*uSize.x*.5+p.x*scale*q*uSize.y*.5,(1.0-cy)*uSize.y*.5-p.y*scale*q*uSize.y*.5);
 gl_Position=vec4(pixel.x/uSize.x*2.0-1.0,1.0-pixel.y/uSize.y*2.0,0.0,1.0);
 float s=(aCell.x+.5)/uGrid.x,v=(aCell.y+.5)/uGrid.y;
 float facing=abs(cos(s*6.7+t+k*1.85+.65*sin(s*5.5-t*.6)));
 float band=sin(s*8.4+v*2.7-t*.9+k*.9)*.5+.5;
 float sheenTerm=(sin(s*7.1-v*4.6-t*.74+k)-.72)*4.7;
 float pulseTerm=(sin(s*9.2+v*1.3-t*1.65+k)-.94)*7.0;
 float sheen=exp(-sheenTerm*sheenTerm),pulse=exp(-pulseTerm*pulseTerm);
 float fade=smoothstep(0.0,.105,s)*(1.0-smoothstep(.89,1.0,s));
 float edge=pow(abs(v*2.0-1.0),9.0);
 vAlpha=(.22+.36*facing+.34*sheen+.22*pulse+.12*edge)*fade*(1.0-.13*k)*.76;
 float col=min(5.0,floor(band*4.0+step(.82,pulse)*2.0));
 if(hash(vec3(aCell,k))>.982)col=5.0;
 vColor=palette(col);
 float bit=step(.5,hash(vec3(aCell.x+floor(uTime*.6+aCell.y*.17),aCell.y,k)));
 vUV=vec2((bit+aCorner.x)*.5,aCorner.y);
}
`;
const fragment = `
precision mediump float;
uniform sampler2D uAtlas;
varying vec2 vUV;
varying vec3 vColor;
varying float vAlpha;
void main(){vec2 uv=vUV;if(!gl_FrontFacing)uv.y=1.0-uv.y;float a=texture2D(uAtlas,uv).a*vAlpha;if(a<.008)discard;gl_FragColor=vec4(vColor,a);}
`;
const dustVertex = `
precision highp float;
attribute vec4 aSeed;
uniform vec2 uSize;
uniform float uTime;
uniform float uDpr;
varying float vBit;
varying float vAlpha;
void main(){float x=aSeed.x*uSize.x,y=mod(aSeed.y*uSize.y+uTime*(4.0+aSeed.z*11.0),uSize.y);gl_Position=vec4(x/uSize.x*2.0-1.0,1.0-y/uSize.y*2.0,0.,1.);gl_PointSize=(8.0+aSeed.z*8.0)*uDpr;vBit=mod(aSeed.w,2.0);vAlpha=.035+aSeed.z*.1;}
`;
const dustFragment = `
precision mediump float;
uniform sampler2D uAtlas;
varying float vBit;
varying float vAlpha;
void main(){float a=texture2D(uAtlas,vec2((vBit+gl_PointCoord.x)*.5,gl_PointCoord.y)).a;gl_FragColor=vec4(.20,.65,.85,a*vAlpha);}
`;

export function createBinaryRibbon(canvas, initiallyPaused = false) {
 const animation=createGpuAnimation(canvas,initiallyPaused,gl=>{
  const program=createProgram(gl,vertex,fragment),dustProgram=createProgram(gl,dustVertex,dustFragment);
  const geometry=createBuffer(gl,new Float32Array(0));
  const random=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
  const seeds=new Float32Array(105*4);
  for(let i=0;i<105;i++)seeds.set([random(i+1),random(i+18),random(i+99),i],i*4);
  const dust=createBuffer(gl,seeds);
  const atlas=document.createElement('canvas');atlas.width=84;atlas.height=54;
  const paint=atlas.getContext('2d');paint.fillStyle='#fff';paint.font='600 40px monospace';paint.textAlign='center';paint.textBaseline='middle';paint.fillText('0',21,28);paint.fillText('1',63,28);
  const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const locations=p=>Object.fromEntries(['uSize','uTime','uGrid','uDpr','uAtlas'].map(name=>[name,gl.getUniformLocation(p,name)]));
  const loc=locations(program),dustLoc=locations(dustProgram);
  let count=0,nx=112,ny=23;
  return {
   resize({width,height}){
    const mobile=width<800;nx=Math.min(mobile?78:112,Math.max(62,Math.round(height/7.5)));ny=mobile?18:23;
    const data=new Float32Array(nx*ny*3*6*7);let cursor=0;
    for(let k=2;k>=0;k--)for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(const [u,v] of [[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]]){
     data.set([(i+.02+u*.96)/nx,(j+.02+v*.96)/ny,k,u,v,i,j],cursor);cursor+=7;
    }
    count=data.length/7;gl.bindBuffer(gl.ARRAY_BUFFER,geometry);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
   },
   render({width,height,dpr,time}){
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.useProgram(dustProgram);attribute(gl,dustProgram,'aSeed',dust,4);
    gl.uniform2f(dustLoc.uSize,width,height);gl.uniform1f(dustLoc.uTime,time);gl.uniform1f(dustLoc.uDpr,dpr);gl.uniform1i(dustLoc.uAtlas,0);
    gl.drawArrays(gl.POINTS,0,width<800?48:105);
    gl.useProgram(program);attribute(gl,program,'aSurface',geometry,3,28,0);attribute(gl,program,'aCorner',geometry,2,28,12);attribute(gl,program,'aCell',geometry,2,28,20);
    gl.uniform2f(loc.uSize,width,height);gl.uniform2f(loc.uGrid,nx,ny);gl.uniform1f(loc.uTime,time);gl.uniform1i(loc.uAtlas,0);
    gl.drawArrays(gl.TRIANGLES,0,count);
   },
   destroy(){gl.deleteBuffer(geometry);gl.deleteBuffer(dust);gl.deleteTexture(texture);gl.deleteProgram(program);gl.deleteProgram(dustProgram);}
  };
 },{initialTime:12.3});
 if(animation)return animation;
 canvas.dataset.renderer='canvas-2d';
 return createBinaryRibbon2D(canvas,initiallyPaused);
}
