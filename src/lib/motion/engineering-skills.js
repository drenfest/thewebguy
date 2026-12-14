import { createProgram, createBuffer, attribute, createGpuAnimation } from './gpu-animation.js';
import { buildEngineeringGeometry } from './engineering-geometry.js';
import { createEngineeringSkills2D } from './engineering-skills-2d.js';

const projection=`
uniform vec2 uSize;
uniform float uTime;
uniform float uDpr;
uniform float uOpacity;
vec3 move(vec3 p,float op,float group){
 float bob=sin(uTime*.9)*6.;
 if(abs(op-1.)<.1||abs(op-5.)<.1)p.y+=bob;
 if(abs(op-2.)<.1){float a=group*6.2831853/4.+uTime*.16;p+=vec3(cos(a)*188.,sin(a)*110.+bob,28.*cos(a*2.));}
 if(abs(op-3.)<.1){float a=group*2.399+uTime*.08,r=group<.5?0.:72.+sqrt(group)*39.;p+=vec3(cos(a)*r,sin(a)*r*.56,sin(group*1.7)*46.);}
 if(abs(op-6.)<.1)p.x=-215.+mod(uTime*.35,4.)*144.;
 return p;
}
float sceneScale(){return min(uSize.x/620.,max(1.,uSize.y-100.)/430.);}
vec4 project(vec3 p){
 float yaw=.13+sin(uTime*.23)*.06,x=p.x*cos(yaw)+p.z*sin(yaw),z=-p.x*sin(yaw)+p.z*cos(yaw),y=p.y*.86-z*.36,q=850./(850.-z);
 vec2 pixel=vec2(uSize.x*.50,uSize.y*.47)+vec2(x,y)*q*sceneScale();return vec4(pixel.x/uSize.x*2.-1.,1.-pixel.y/uSize.y*2.,0.,1.);
}
`;
const vertex=`
precision highp float;
attribute vec4 aPosition;
attribute vec4 aColor;
attribute vec2 aMeta;
varying vec4 vColor;
`+projection+`
void main(){
 gl_Position=project(move(aPosition.xyz,aPosition.w,aMeta.x));vColor=aColor;vColor.a*=uOpacity;
 if(abs(aPosition.w-5.)<.1)vColor.a*=max(0.,1.-abs(mod(uTime*.26,4.)-aMeta.x));
 float r=abs(aPosition.w-3.)<.1&&length(aPosition.xyz)<.1?(aMeta.x<.5?10.:4.):2.;
 gl_PointSize=max(3.,r*3.*sceneScale())*uDpr;
}
`;
const ribbonVertex=`
precision highp float;
attribute vec4 aFrom;
attribute vec4 aTo;
attribute vec4 aFlow;
attribute float aToGroup;
attribute vec4 aColor;
uniform mediump float uPoint;
varying vec4 vColor;
`+projection+`
void main(){
 float u=aFlow.x,phase=aFrom.w,amp=aTo.w;if(uPoint>.5)u=fract(uTime*.32+phase*.13+u);
 vec3 a=move(aFrom.xyz,aFlow.y,aFlow.w),b=move(aTo.xyz,aFlow.z,aToGroup),p=mix(a,b,u);
 p.y+=sin(u*3.14159265)*sin(u*7.+uTime*1.35+phase)*amp;p.z+=sin(u*3.14159265)*cos(u*6.+uTime+phase)*amp;
 gl_Position=project(p);gl_PointSize=max(3.,5.*sceneScale())*uDpr;
 vColor=aColor;vColor.a*=uOpacity*(uPoint>.5?1.:.25);
}
`;
const fragment=`precision mediump float;uniform mediump float uPoint;varying vec4 vColor;void main(){float a=vColor.a;if(uPoint>.5){float r=length(gl_PointCoord-.5);a*=1.-smoothstep(.12,.28,r)+exp(-r*r*15.)*.16;}gl_FragColor=vec4(vColor.rgb,a);}`;

export function createEngineeringSkills(canvas,initiallyPaused=false){
 let chosen=0,previous=0,transition=1,paused=initiallyPaused;
 const animation=createGpuAnimation(canvas,initiallyPaused,gl=>{
  const program=createProgram(gl,vertex,fragment),ribbonProgram=createProgram(gl,ribbonVertex,fragment);
  const scenes=Array.from({length:6},(_,i)=>Object.fromEntries(Object.entries(buildEngineeringGeometry(i)).map(([name,data])=>[name,{buffer:createBuffer(gl,data),count:data.length/(name==='ribbons'||name==='heads'?17:10)}])));
  const locations=p=>Object.fromEntries(['uSize','uTime','uDpr','uOpacity','uPoint'].map(n=>[n,gl.getUniformLocation(p,n)]));
  const loc=locations(program),ribbonLoc=locations(ribbonProgram);
  function uniforms(p,values,state,opacity,point){gl.useProgram(p);gl.uniform2f(values.uSize,state.width,state.height);gl.uniform1f(values.uTime,state.time);gl.uniform1f(values.uDpr,state.dpr);gl.uniform1f(values.uOpacity,opacity);gl.uniform1f(values.uPoint,point);}
  function geometry(data,mode,state,opacity,point=0){if(!data.count)return;uniforms(program,loc,state,opacity,point);attribute(gl,program,'aPosition',data.buffer,4,40,0);attribute(gl,program,'aColor',data.buffer,4,40,16);attribute(gl,program,'aMeta',data.buffer,2,40,32);gl.drawArrays(mode,0,data.count);}
  function paths(data,mode,state,opacity,point=0){if(!data.count)return;uniforms(ribbonProgram,ribbonLoc,state,opacity,point);attribute(gl,ribbonProgram,'aFrom',data.buffer,4,68,0);attribute(gl,ribbonProgram,'aTo',data.buffer,4,68,16);attribute(gl,ribbonProgram,'aFlow',data.buffer,4,68,32);attribute(gl,ribbonProgram,'aToGroup',data.buffer,1,68,48);attribute(gl,ribbonProgram,'aColor',data.buffer,4,68,52);gl.drawArrays(mode,0,data.count);}
  function scene(index,state,opacity){if(opacity<.001)return;const data=scenes[index];gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);geometry(data.floor,gl.LINES,state,opacity);paths(data.ribbons,gl.LINES,state,opacity);paths(data.heads,gl.POINTS,state,opacity,1);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);geometry(data.fills,gl.TRIANGLES,state,opacity);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);geometry(data.lines,gl.LINES,state,opacity);geometry(data.points,gl.POINTS,state,opacity,1);}
  return {
   render(state){transition=Math.min(1,transition+state.delta*1.6);const blend=transition*transition*(3-2*transition);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);if(previous!==chosen)scene(previous,state,1-blend);scene(chosen,state,previous===chosen?1:blend);},
   setPaused(value){paused=value;if(value)transition=1;},
   destroy(){scenes.forEach(data=>Object.values(data).forEach(item=>gl.deleteBuffer(item.buffer)));gl.deleteProgram(program);gl.deleteProgram(ribbonProgram);}
  };
 });
 if(!animation){canvas.dataset.renderer='canvas-2d';return createEngineeringSkills2D(canvas,initiallyPaused);}
 return {setActiveIndex(index){previous=chosen;chosen=Math.max(0,Math.min(5,index));transition=paused?1:0;animation.redraw();},setPaused:animation.setPaused,destroy:animation.destroy};
}
