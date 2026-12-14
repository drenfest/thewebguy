import { createProgram, createBuffer, attribute, createGpuAnimation } from './gpu-animation.js';
import { createLivingCta2D } from './living-cta-2d.js';

const vertex=`
precision highp float;
attribute vec3 aPath;
uniform vec2 uSize;
uniform vec4 uA;
uniform vec4 uB;
uniform float uBlend;
uniform float uTime;
uniform float uDpr;
varying vec3 vColor;
varying float vAlpha;
varying float vPoint;
float rnd(float n){return fract(sin(n*127.1+311.7)*43758.5453);}
void main(){
 float i=aPath.x,u=aPath.y,mode=aPath.z;vec4 A=mix(uA,uB,uBlend);vec2 p;vPoint=0.;
 float hue=mod(i,3.);vColor=hue<.5?vec3(87.,161.,237.)/255.:hue<1.5?vec3(61.,218.,193.)/255.:vec3(134.,237.,167.)/255.;
 if(mode<.5||abs(mode-2.)<.1){
  if(mode>1.5){u=fract(uTime*(.15+rnd(i+9.)*.08)+rnd(i+19.));vPoint=1.;}
  float phase=i*6.2831853/86.,side=mod(i,2.)>.5?1.:-1.,span=min(uSize.x*.53,600.),ang=phase+u*2.7+uTime*.24,r=(1.-u)*(1.-u);
  vec2 start=A.xy+vec2(side*(A.z*.48+span*.87),(mod(i,4.)<2.?-1.:1.)*uSize.y*.65);
  p=mix(start,A.xy+vec2(side*A.z*.5,sin(phase)*A.w*.42),u);
  p+=vec2(sin(ang)*r*span*.36,cos(ang)*r*uSize.y*.36+sin(u*6.7+phase+uTime*.45)*sin(3.14159265*u)*uSize.y*.12);
  float moving=fract(uTime*(.15+rnd(i+9.)*.08)+rnd(i+19.));float tail=mod(moving-u+1.,1.);float pulse=(1.-smoothstep(0.,.16,tail))*(1.-step(.5,mod(i,4.)));
  vAlpha=vPoint>.5?.85:(.045+rnd(i)*.14)+pulse*.55;
 }else if(mode<1.5||mode>3.5){
  float a=mode>3.5?uTime*.37+i*.51:u*6.2831853;
  float rx=A.z*.54+15.+i*9.,ry=A.w*.66+8.+i*4.;
  p=A.xy+vec2(cos(a)*rx,sin(a)*ry+cos(a)*sin(uTime*.48+i*.22)*11.);
  vColor=vec3(104.,224.,202.)/255.;vAlpha=.075*(1.-i/14.);
  if(mode>3.5){vPoint=1.;vAlpha=.62;vColor=vec3(176.,249.,228.)/255.;}
 }else{
  p=vec2(fract(rnd(i+190.)+uTime*.003*(1.+mod(i,4.)))*uSize.x,(rnd(i+270.)+sin(uTime*.26+i)*.014)*uSize.y);
  vPoint=1.;vColor=vec3(151.,227.,235.)/255.;vAlpha=.03+rnd(i+310.)*.13;
 }
 gl_Position=vec4(p.x/uSize.x*2.-1.,1.-p.y/uSize.y*2.,0.,1.);gl_PointSize=(mode>2.5&&mode<3.5?1.5:6.)*uDpr;
}
`;
const fragment=`precision mediump float;varying vec3 vColor;varying float vAlpha;varying float vPoint;void main(){float a=vAlpha;if(vPoint>.5){vec2 p=gl_PointCoord-.5;a*=exp(-dot(p,p)*15.);}gl_FragColor=vec4(vColor,a);}`;

export function createLivingCta(canvas,links,initiallyPaused=false){
 let focus=0,blend=0,paused=initiallyPaused,anchors=[[0,0,1,1],[0,0,1,1]];
 function measure(){const b=canvas.getBoundingClientRect();anchors=[links[0],links[1]||links[0]].map(el=>{const r=el.getBoundingClientRect();return[r.left-b.left+r.width/2,r.top-b.top+r.height/2,r.width,r.height];});}
 const animation=createGpuAnimation(canvas,initiallyPaused,gl=>{
  const program=createProgram(gl,vertex,fragment),lineData=[],pointData=[];
  for(let i=0;i<86;i++)for(let j=0;j<48;j++)lineData.push(i,j/48,0,i,(j+1)/48,0);
  for(let i=0;i<12;i++)for(let j=0;j<100;j++)lineData.push(i,j/100,1,i,(j+1)/100,1);
  for(let i=0;i<86;i+=4)pointData.push(i,0,2);
  for(let i=0;i<70;i++)pointData.push(i,0,3);
  for(let i=0;i<12;i++)pointData.push(i,0,4);
  const lines=createBuffer(gl,new Float32Array(lineData)),points=createBuffer(gl,new Float32Array(pointData));
  const loc=Object.fromEntries(['uSize','uA','uB','uBlend','uTime','uDpr'].map(n=>[n,gl.getUniformLocation(program,n)]));
  return {
   resize:measure,
   render({width,height,time,dpr,delta}){
    blend+=(focus-blend)*Math.min(1,delta*5);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(program);
    gl.uniform2f(loc.uSize,width,height);gl.uniform4fv(loc.uA,anchors[0]);gl.uniform4fv(loc.uB,anchors[1]);gl.uniform1f(loc.uBlend,blend);gl.uniform1f(loc.uTime,time);gl.uniform1f(loc.uDpr,dpr);
    attribute(gl,program,'aPath',lines,3);gl.drawArrays(gl.LINES,0,lineData.length/3);attribute(gl,program,'aPath',points,3);gl.drawArrays(gl.POINTS,0,pointData.length/3);
   },
   setPaused(value){paused=value;if(paused)blend=focus;},
   destroy(){gl.deleteBuffer(lines);gl.deleteBuffer(points);gl.deleteProgram(program);}
  };
 });
 if(!animation){canvas.dataset.renderer='canvas-2d';return createLivingCta2D(canvas,links,initiallyPaused);}
 const observer=new ResizeObserver(()=>{measure();animation.redraw();});links.filter(Boolean).forEach(el=>observer.observe(el));
 return {setFocus(index){focus=index;if(paused){blend=focus;animation.redraw();}},setPaused:animation.setPaused,destroy(){observer.disconnect();animation.destroy();}};
}
