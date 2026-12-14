// Static semantic geometry; the shader supplies motion and projection.
export function buildGuideGeometry(kind){
 const lines=[],fills=[],points=[];
 const blue=[.43,.69,1,.65],teal=[.33,.89,.79,.65],mint=[.63,.95,.65,.65],amber=[.9,.67,.48,.85],palette=[blue,teal,mint];
 function v(target,p,col,op=0,group=0,aux=-1){target.push(...p,op,...col,group,aux);}
 function seg(a,b,col,op=0,group=0,aux=-1){v(lines,a,col,op,group,aux);v(lines,b,col,op,group,aux);}
 function dot(p,col,op=0,group=0,aux=-1){v(points,p,col,op,group,aux);}
 function quad(corners,col,op=0,group=0){for(const i of [0,1,2,0,2,3])v(fills,corners[i],col,op,group);for(let i=0;i<4;i++)seg(corners[i],corners[(i+1)%4],palette[group%3],op,group);}
 for(let i=-5;i<=5;i++){seg([-135,83,i*25],[135,83,i*25],[.46,.71,.81,.07]);seg([i*25,83,-135],[i*25,83,135],[.46,.71,.81,.07]);}
 if(kind===0){
  for(let k=0;k<4;k++){
   quad([[-80,0,-48],[80,0,-48],[80,0,48],[-80,0,48]],[.075,.18,.25,.92],1,k);
   for(let n=0;n<3;n++){const z=-33+n*27;seg([-65,-.2,z],[57-(n%2)*18,-.2,z],palette[(k+n)%3],1,k);}
   if(k<3)for(const x of [-72,72]){seg([x,54-k*22,38],[x,54-(k+1)*22,38],[.55,.85,.91,.38]);dot([x,0,38],palette[k%3],8,k);}
  }
 }else if(kind===1){
  for(let j=0;j<3;j++){v(lines,[0,0,0],palette[j],2,j,j);v(lines,[0,0,0],palette[j],2,j+1,j);dot([0,0,0],palette[j],6,j);}
  for(let j=0;j<4;j++){quad([[-15,-15,0],[15,-15,0],[15,15,0],[-15,15,0]],[.06,.14,.19,.95],2,j);dot([0,0,0],palette[j%3],2,j);}
 }else if(kind===2){
  for(let k=0;k<4;k++){const z=-60+k*40;quad([[-68,-55,z],[68,-55,z],[68,55,z],[-68,55,z]],[.05,.15,.21,.16],0,k);for(let j=0;j<4;j++){const y=-39+j*25;seg([-53,y,z],[53,y,z],[.52,.76,.82,.23]);for(let m=0;m<4;m++)dot([-48+m*31,y,z],palette[(j+k)%3]);}}
  quad([[-76,-64,0],[76,-64,0],[76,64,0],[-76,64,0]],[.28,.85,.77,.13],3);
  dot([20,10,20],amber);seg([20,10,20],[55,-15,20],amber);
 }else{
  for(let j=0;j<6;j++){
   v(lines,[0,0,0],[.42,.84,.85,.38],4,j);v(lines,[0,0,0],[.42,.84,.85,.38],4,(j+1)%6);
   dot([0,0,0],palette[j%3],4,j);dot([0,0,0],palette[j%3],7,j);
   for(let k=0;k<6;k++){const a=k*Math.PI*2/6+j*1.9,p=[23*Math.cos(a),23*Math.sin(a),12*Math.cos(a*2)];seg([0,0,0],p,[...palette[j%3].slice(0,3),.27],4,j);dot(p,[...palette[j%3].slice(0,3),.85],4,j);}
  }
 }
 for(let k=0;k<9;k++){seg([0,k,0],[1,k,0],[.38,.85,.76,.1],5);dot([0,k,0],[.49,.94,.8,.8],9);}
 return {lines:new Float32Array(lines),fills:new Float32Array(fills),points:new Float32Array(points)};
}
