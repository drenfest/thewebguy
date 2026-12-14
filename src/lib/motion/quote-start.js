import { createProgram, createBuffer, attribute, createGpuAnimation } from './gpu-animation.js';
import { createQuoteStart2D } from './quote-start-2d.js';

const vertex=`
precision highp float;
attribute vec4 aPath;
uniform vec2 uSize;
uniform vec4 uWeights;
uniform float uTime;
uniform float uDpr;
uniform mediump float uPoint;
varying vec4 vColor;
varying vec2 vLens;
varying float vIsLens;
float weight(float k){if(k<.5)return uWeights.x;if(k<1.5)return uWeights.y;if(k<2.5)return uWeights.z;return uWeights.w;}
vec3 palette(float k){if(k<.5)return vec3(77.,154.,239.)/255.;if(k<1.5)return vec3(79.,208.,231.)/255.;if(k<2.5)return vec3(85.,226.,185.)/255.;return vec3(171.,227.,207.)/255.;}
vec2 ellipse(float angle,float rx,float ry,float rotation){vec2 p=vec2(cos(angle)*rx,sin(angle)*ry);return vec2(p.x*cos(rotation)-p.y*sin(rotation),p.x*sin(rotation)+p.y*cos(rotation));}
void main(){
 float k=aPath.x,j=aPath.y,u=aPath.z,type=aPath.w,R=min(uSize.x*.56,uSize.y*.46),rr=R*.14,w=weight(k);vec2 p;vIsLens=0.;vLens=vec2(0.);vColor=vec4(.65,.94,.86,.3);
 if(type<.5){
  if(uPoint>.5)u=fract(uTime*(.15+w*.1)+j*.073+k*.16);
  float theta=k*6.2831853/4.+.55,phase=uTime*.43+k*.9,start=theta+sin(uTime*.25+k)*.12,f=pow(max(0.,1.-u),1.35),spread=(j-13.5)/13.5,angle=start+u*1.5+sin(u*5.-phase)*.28,r=(.87*f+.12)*R,twist=theta+u*5.-uTime*.3;
  p=vec2(cos(angle)*r,sin(angle)*r*.65)+vec2(cos(twist)*spread*26.*(.3+.7*f),sin(twist)*spread*22.*(.3+.7*f));p.y+=sin(u*3.14159265)*sin(phase+u*3.)*16.;
  vColor.rgb=mix(palette(k),vec3(.78,1.,.92),smoothstep(.76,1.,u));vColor.a=uPoint>.5?.38+w*.55:(.02+smoothstep(0.,.76,u)*(.24+w*.45));
 }else if(type<1.5){p=ellipse(u*6.2831853,R*(.22+k*.14),R*(.13+k*.083),-.12);vColor=vec4(.59,.82,.89,.035+k*.005);}
 else if(type<2.5){p=ellipse(u*6.2831853,rr+k*4.,rr*.73+k*3.,-.22);vColor=vec4(.59,.91,.86,.35-k*.055);}
 else if(type<3.5){float a=k*6.2831853/14.+uTime*.16+u*.29;p=ellipse(a,rr+8.,rr*.73+8.,-.22);vColor=vec4(.68,.94,.88,.18+.18*sin(a+uTime));}
 else if(type<4.5){float shift=(j-11.5)*1.2;p=vec2(shift*(1.-u)*2.+sin(u*7.-uTime*.65+j*.12)*12.*sin(3.14159265*u),rr*.7+u*uSize.y*.23);vColor=vec4(.7,.99,.91,.63*(1.-u)*(1.-u));}
 else {float a=k*6.2831853;vLens=vec2(cos(a),sin(a))*j;p=ellipse(a,rr*j,rr*.73*j,-.22);vIsLens=1.;}
 p+=vec2(uSize.x*.52,uSize.y*.36);gl_Position=vec4(p.x/uSize.x*2.-1.,1.-p.y/uSize.y*2.,0.,1.);gl_PointSize=(4.+w*3.)*uDpr;
}
`;
const fragment=`
precision mediump float;
uniform mediump float uPoint;
varying vec4 vColor;
varying vec2 vLens;
varying float vIsLens;
void main(){
 vec4 color=vColor;
 if(vIsLens>.5){float r=clamp(length(vLens-vec2(-.22,-.25)),0.,1.);if(r<.28)color=mix(vec4(.83,1.,.95,.69),vec4(.53,.9,.83,.30),r/.28);else if(r<.72)color=mix(vec4(.53,.9,.83,.30),vec4(.20,.49,.56,.19),(r-.28)/.44);else color=mix(vec4(.20,.49,.56,.19),vec4(.65,.96,.89,.45),(r-.72)/.28);}
 if(uPoint>.5){float r=length(gl_PointCoord-.5);color.a*=1.-smoothstep(.10,.25,r)+exp(-r*r*14.)*.2;}
 gl_FragColor=color;
}
`;

export function createQuoteStart(canvas,initiallyPaused=false){
 let selected=0,weights=[1,0,0,0],paused=initiallyPaused;
 const animation=createGpuAnimation(canvas,initiallyPaused,gl=>{
  const program=createProgram(gl,vertex,fragment),lineData=[],pointData=[],lensData=[];
  const line=(k,j,type,count)=>{for(let n=0;n<count;n++)lineData.push(k,j,n/count,type,k,j,(n+1)/count,type);};
  for(let k=0;k<4;k++)for(let j=0;j<28;j++){line(k,j,0,65);if(j%3===0)pointData.push(k,j,0,0);}
  for(let i=0;i<6;i++)line(i,0,1,100);for(let i=0;i<4;i++)line(i,0,2,100);for(let i=0;i<14;i++)line(i,0,3,8);for(let j=0;j<24;j++)line(0,j,4,45);
  for(let i=0;i<64;i++)lensData.push(0,0,0,6,i/64,1,0,6,(i+1)/64,1,0,6);
  const lines=createBuffer(gl,new Float32Array(lineData)),points=createBuffer(gl,new Float32Array(pointData)),lens=createBuffer(gl,new Float32Array(lensData));
  const loc=Object.fromEntries(['uSize','uWeights','uTime','uDpr','uPoint'].map(n=>[n,gl.getUniformLocation(program,n)]));
  const draw=(buffer,count,mode,point)=>{gl.uniform1f(loc.uPoint,point);attribute(gl,program,'aPath',buffer,4);gl.drawArrays(mode,0,count);};
  return {
   render({width,height,time,dpr,delta}){weights=weights.map((w,i)=>w+((i===selected?1:0)-w)*Math.min(1,delta*3));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.useProgram(program);gl.uniform2f(loc.uSize,width,height);gl.uniform4fv(loc.uWeights,weights);gl.uniform1f(loc.uTime,time);gl.uniform1f(loc.uDpr,dpr);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);draw(lines,lineData.length/4,gl.LINES,0);draw(points,pointData.length/4,gl.POINTS,1);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);draw(lens,lensData.length/4,gl.TRIANGLES,0);},
   setPaused(value){paused=value;if(paused)weights=weights.map((_,i)=>i===selected?1:0);},
   destroy(){gl.deleteBuffer(lines);gl.deleteBuffer(points);gl.deleteBuffer(lens);gl.deleteProgram(program);}
  };
 });
 if(!animation){canvas.dataset.renderer='canvas-2d';return createQuoteStart2D(canvas,initiallyPaused);}
 return {setActiveIndex(index){selected=index;if(paused)weights=weights.map((_,i)=>i===selected?1:0);animation.redraw();},setPaused:animation.setPaused,destroy:animation.destroy};
}
