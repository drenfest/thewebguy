// Engineering panels and paths are built once. Motion is applied in shaders.
export function buildEngineeringGeometry(kind){
 const floor=[],fills=[],lines=[],points=[],ribbons=[],heads=[];
 const palette=[[.44,.69,1,1],[.44,.87,.92,1],[.58,.95,.75,1],[.82,1,.94,1]];
 function v(target,p,color,op=0,group=0,aux=0){target.push(...p,op,...color,group,aux);}
 function seg(a,b,color,op=0,group=0){v(lines,a,color,op,group);v(lines,b,color,op,group);}
 function dot(p,color,op=0,group=0){v(points,p,color,op,group);}
 function quad(corners,color,op=0,group=0){for(const i of [0,1,2,0,2,3])v(fills,corners[i],color,op,group);}
 function panel(x,y,z,w,h,k=0,fieldKind=0,op=0,group=0){
  const col=palette[k%4],corners=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([a,b])=>[x+a,y+b,z]);
  quad(corners,[.065,.15,.21,.96],op,group);
  quad([[x-w/2,y+h/2,z-10],[x+w/2,y+h/2,z-10],corners[2],corners[3]],[.06,.16,.22,.96],op,group);
  quad([[x+w/2,y-h/2,z-10],[x+w/2,y+h/2,z-10],corners[2],corners[1]],[.11,.24,.29,.96],op,group);
  quad([corners[0],corners[1],[x+w/2,y-h/2+16,z+.2],[x-w/2,y-h/2+16,z+.2]],[.15,.30,.36,.95],op,group);
  for(let i=0;i<4;i++)seg(corners[i],corners[(i+1)%4],[...col.slice(0,3),.65],op,group);
  for(let i=0;i<3;i++)dot([x-w/2+8+i*6,y-h/2+8,z+1],col,op,group);
  if(fieldKind===1){
   for(let i=0;i<4;i++){const xx=x-w/2+9+i*(w-18)/4,ww=(w-26)/4;quad([[xx,y-h/2+25,z+.5],[xx+ww,y-h/2+25,z+.5],[xx+ww,y+h/2-12,z+.5],[xx,y+h/2-12,z+.5]],[...col.slice(0,3),.18],op,group);}
  }else if(fieldKind===2){
   for(let i=0;i<5;i++){const hh=(.3+.7*(.5+.5*Math.sin(i*1.9)))*(h-28),xx=x-w/2+10+i*(w-20)/5,ww=(w-30)/6,yy=y+h/2-9;quad([[xx,yy-hh,z+.5],[xx+ww,yy-hh,z+.5],[xx+ww,yy,z+.5],[xx,yy,z+.5]],[...col.slice(0,3),.65],op,group);}
  }else for(let i=0;i<5;i++){const yy=y-h/2+25+i*(h-31)/5,xx=x-w/2+9+(i%3)*5,len=(w-24)*(.48+.35*Math.sin(i*1.3)**2);seg([xx,yy,z+.5],[xx+len,yy,z+.5],[...col.slice(0,3),i%2?.27:.57],op,group);}
 }
 function ribbon(a,b,k=0,phase=0,amp=12,fromOp=0,toOp=0,fromGroup=0,toGroup=0){
  function vertex(u,target){target.push(...a,phase,...b,amp,u,fromOp,toOp,fromGroup,toGroup,...palette[k%4]);}
  for(let j=0;j<52;j++){vertex(j/52,ribbons);vertex((j+1)/52,ribbons);}
  for(let j=0;j<3;j++)vertex(j/3,heads);
 }
 for(let j=-7;j<=7;j++){v(floor,[j*48,176,-250],[.55,.76,.82,.085]);v(floor,[j*48,176,250],[.55,.76,.82,.085]);v(floor,[-340,176,j*48],[.55,.76,.82,.085]);v(floor,[340,176,j*48],[.55,.76,.82,.085]);}
 if(kind===0){
  const xs=[-210,-70,70,210];for(let i=0;i<3;i++)for(let k=0;k<6;k++)ribbon([xs[i]+42,32+(k-3)*6,0],[xs[i+1]-42,32+(k-3)*6,0],i,k*.7);
  for(let i=0;i<4;i++){for(let k=0;k<3;k++)panel(xs[i],-22+k*25,-28+k*23,94,116,i,k===1?1:0,1);for(let j=0;j<80;j++){const a=j*Math.PI*2/80,b=(j+1)*Math.PI*2/80;seg([xs[i]+59*Math.cos(a),-4+77*Math.sin(a),55],[xs[i]+59*Math.cos(b),-4+77*Math.sin(b),55],[.71,1,.91,.8],5,i);}}
 }else if(kind===1){
  for(let i=0;i<4;i++){for(let k=0;k<7;k++)ribbon([0,(k-3)*5,10],[0,0,0],i,k*.4+i,18,0,2,0,i);panel(0,0,0,105,75,i,1,2,i);}panel(0,0,38,142,130,2,0,1);
 }else if(kind===2){
  for(let i=1;i<19;i++){const parent=i<5?0:1+Math.floor((i-5)/3);ribbon([0,0,0],[0,0,0],i%3,i*.23,5,3,3,parent,i);if(i>7&&i%3===0)ribbon([0,0,0],[0,0,0],2,i*.2,7,3,3,i-3,i);}
  for(let i=0;i<19;i++){dot([0,0,0],palette[i%3],3,i);if(i%3===0)panel(0,-13,0,i===0?78:38,i===0?60:34,i%3,0,3,i);}
 }else if(kind===3){
  for(let i=0;i<7;i++){const y=-93+i*26;panel(-209,y,-15,66,34,i%3,1);ribbon([-170,y,0],[26,-30+(i-3)*9,0],i%3,i*.38,14);}
  for(let k=0;k<3;k++)panel(62,-11,-36+k*32,205,145,k,k===2?1:0,1);panel(217,9,34,78,147,2,1);ribbon([165,20,0],[185,20,34],2,0,9);
 }else if(kind===4){
  const xs=[-215,-73,72,216];for(let i=0;i<3;i++)for(let k=0;k<9;k++)ribbon([xs[i]+43,-15+k*5,0],[xs[i+1]-43,-15+k*5,0],k%3,k*.22,14);xs.forEach((x,i)=>panel(x,-12,20,101,132,i,i===3?2:0,1));seg([-215,91,0],[216,91,0],[.55,.93,.8,.33]);dot([0,91,0],[.75,1,.92,1],6);
 }else{
  for(let k=0;k<5;k++){panel(-201,-66+k*29,-20,78,43,k%3,1);ribbon([-160,-66+k*29,0],[-49,-4+k*6,0],k%3,k*.6,15);}panel(-4,-10,0,117,135,1,0,1);for(let k=0;k<8;k++)ribbon([57,-25+k*7,0],[125,-25+k*7,30],k%3,k*.3,12);panel(171,-12,30,148,140,2,1,1);panel(237,53,80,60,99,3,1);
 }
 return Object.fromEntries(Object.entries({floor,fills,lines,points,ribbons,heads}).map(([name,data])=>[name,new Float32Array(data)]));
}
