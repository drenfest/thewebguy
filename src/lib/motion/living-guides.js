import { createProgram, createBuffer, attribute, createGpuAnimation } from './gpu-animation.js';
import { buildGuideGeometry } from './guide-geometry.js';
import { createLivingGuides2D } from './living-guides-2d.js';

const vertex=`
precision highp float;
attribute vec4 aPosition;
attribute vec4 aColor;
attribute vec2 aMeta;
uniform mediump vec2 uSize;
uniform float uTime;
uniform float uFocus;
uniform float uDpr;
uniform mediump float uPoint;
varying vec4 vColor;
varying vec2 vLocal;
vec3 node(float j){float a=j*6.2831853/6.+uTime*.12;return vec3(58.*cos(a),43.*sin(a),23.*sin(a*2.));}
void main(){
 vec3 p=aPosition.xyz;float op=aPosition.w,k=aMeta.x,sep=22.+12.*sin(uTime*.65);vColor=aColor;
 if(abs(op-1.)<.1)p.y+=54.-k*sep;
 if(abs(op-2.)<.1){p.x+=-85.+57.*k;p.y+=sin(uTime*.65+k*.6)*5.;if(k==2.&&fract(uTime*.25)<.56&&aColor.r>.25)vColor.rgb=vec3(.89,.66,.48);}
 if(abs(op-3.)<.1)p.z=-72.+144.*fract(uTime*.22);
 if(abs(op-4.)<.1)p+=node(k);
 if(abs(op-6.)<.1){float u=fract(uTime*.7+k*.21);if(k==1.&&fract(uTime*.25)<.56){u*=.5;vColor.rgb=vec3(.91,.69,.51);}p=vec3(-85.+57.*(k+u),mix(sin(uTime*.65+k*.6),sin(uTime*.65+(k+1.)*.6),u)*5.,0.);}
 if(abs(op-7.)<.1)p=mix(node(k),node(mod(k+1.,6.)),fract(uTime*.35+k*.17));
 if(abs(op-8.)<.1)p.y=54.-k*sep-sep*fract(uTime*.65+k*.23);
 float scale=min(uSize.x,uSize.y)/255.;vec2 pixel;
 if(abs(op-5.)<.1||abs(op-9.)<.1){
  float u=op>8.5?fract(uTime*.19+p.y*.11):p.x;
  float y=57.+sin(p.y*.9+uTime*.7)*13.;pixel=vec2(28.+122.*u,y+18.*u);
  vColor.a=op>8.5?uFocus*.8:.025+uFocus*.09;
 }else{
  float yaw=.52+sin(uTime*.33)*.14,pitch=.38+cos(uTime*.25)*.08;
  float a=p.x*cos(yaw)+p.z*sin(yaw),b=-p.x*sin(yaw)+p.z*cos(yaw),y=p.y*cos(pitch)-b*sin(pitch),z=p.y*sin(pitch)+b*cos(pitch),q=470./(470.-z);
  pixel=vec2(a*q,y*q);
 }
 pixel=vec2(uSize.x*.49,uSize.y*.49)+pixel*scale;
 vLocal=pixel/uSize;gl_Position=vec4(vLocal.x*2.-1.,1.-vLocal.y*2.,0.,1.);
 float radius=abs(op-4.)<.1&&length(aPosition.xyz)<.1?6.:2.;
 gl_PointSize=max(3.,radius*3.*scale)*uDpr;
}
`;
const fragment=`
precision mediump float;
uniform mediump vec2 uSize;
uniform mediump float uPoint;
varying vec4 vColor;
varying vec2 vLocal;
void main(){
 vec2 q=abs(vLocal*uSize-uSize*.5)-(uSize*.5-vec2(10.));if(length(max(q,0.))+min(max(q.x,q.y),0.)>10.)discard;
 float a=vColor.a;if(uPoint>.5){float r=length(gl_PointCoord-.5);a*=(1.-smoothstep(.14,.25,r))*.8+exp(-r*r*15.)*.22;}
 gl_FragColor=vec4(vColor.rgb,a);
}
`;

export function createLivingGuides(canvas,elements,kinds,initiallyPaused=false){
 const cards=kinds.map((kind,i)=>({kind,index:i,visible:true,focus:0,target:0,x:0,y:0,width:1,height:1}));
 let paused=initiallyPaused;
 function measure(){const bounds=canvas.getBoundingClientRect();elements.forEach((el,i)=>{const r=el.getBoundingClientRect();Object.assign(cards[i],{x:r.left-bounds.left,y:r.top-bounds.top,width:r.width,height:r.height});});}
 const animation=createGpuAnimation(canvas,initiallyPaused,gl=>{
  const program=createProgram(gl,vertex,fragment),loc=Object.fromEntries(['uSize','uTime','uFocus','uDpr','uPoint'].map(n=>[n,gl.getUniformLocation(program,n)]));
  const buffers=cards.map(card=>{const geometry=buildGuideGeometry(card.kind);return Object.fromEntries(Object.entries(geometry).map(([name,data])=>[name,{buffer:createBuffer(gl,data),count:data.length/10}]));});
  function draw(data,mode,point){if(!data.count)return;gl.uniform1f(loc.uPoint,point);attribute(gl,program,'aPosition',data.buffer,4,40,0);attribute(gl,program,'aColor',data.buffer,4,40,16);attribute(gl,program,'aMeta',data.buffer,2,40,32);gl.drawArrays(mode,0,data.count);}
  return {
   resize:measure,
   render({height,dpr,time,delta}){
    gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.enable(gl.SCISSOR_TEST);gl.enable(gl.BLEND);gl.useProgram(program);
    for(const card of cards){
     if(!card.visible)continue;card.focus+=(card.target-card.focus)*Math.min(1,delta*6);
     const x=Math.round(card.x*dpr),y=Math.round((height-card.y-card.height)*dpr),w=Math.max(1,Math.round(card.width*dpr)),h=Math.max(1,Math.round(card.height*dpr));
     gl.viewport(x,y,w,h);gl.scissor(x,y,w,h);gl.uniform2f(loc.uSize,card.width,card.height);gl.uniform1f(loc.uTime,time+card.kind*1.25);gl.uniform1f(loc.uFocus,card.focus);gl.uniform1f(loc.uDpr,dpr);
     gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);draw(buffers[card.index].fills,gl.TRIANGLES,0);
     gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);draw(buffers[card.index].lines,gl.LINES,0);draw(buffers[card.index].points,gl.POINTS,1);
    }
    gl.disable(gl.SCISSOR_TEST);
   },
   setPaused(value){paused=value;if(paused)cards.forEach(card=>card.focus=card.target);},
   destroy(){buffers.forEach(data=>Object.values(data).forEach(item=>gl.deleteBuffer(item.buffer)));gl.deleteProgram(program);}
  };
 });
 if(!animation){canvas.dataset.renderer='canvas-2d';return createLivingGuides2D(canvas,elements,kinds,initiallyPaused);}
 const size=new ResizeObserver(()=>{measure();animation.redraw();});elements.forEach(el=>size.observe(el));
 const visibility=new IntersectionObserver(entries=>{entries.forEach(entry=>{const i=elements.indexOf(entry.target);if(i>=0)cards[i].visible=entry.isIntersecting;});animation.redraw();});elements.forEach(el=>visibility.observe(el));
 return {setPaused:animation.setPaused,setFocus(index,value){cards[index].target=value?1:0;if(paused){cards[index].focus=cards[index].target;animation.redraw();}},destroy(){size.disconnect();visibility.disconnect();animation.destroy();}};
}
