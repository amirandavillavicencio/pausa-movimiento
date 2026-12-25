import {white,gold,dark,ink,pink,blue} from './sprites.js'
export const scenes=['Ciudad','Bosque','Playa','Espacio','Básquetbol','Atletismo']
export const colors=[
'53418a a45b9e f28b93 673e81 372955 211e40 ffc482',
'6fbed1 aae3c7 f3efa8 5caa91 286e6b 174457 a9db70',
'529cda 80d5eb ffe1ae 5da3bb 208cb9 176089 f4bb81',
'161537 251b54 3b2764 664799 423778 26224c c380bc',
'524579 80538a f89487 594271 332950 201e3f ce7157',
'639edb 9ed9ed ffdba2 599792 356875 233d57 c75157'
].map(p=>p.split(' ').map(c=>'#'+c))
export function world(g,w,h,n,t,pulse=0){
 const {box:b,disc:o}=g,[sky,mid,low,far,near,shade,land]=colors[n],Y=Math.floor(h*.32)
 b(0,0,w,h,sky);b(0,Y-32,w,32,mid);b(0,Y-18,w,18,low)
 const x=Math.floor(w*.72),y=Y-27
 o(x,y,16,n===3?land:gold)
 if(n===3){o(x+5,y-4,12,far);for(let j=-23;j<=23;j++)b(x+j,y-Math.floor(j/4)+3,2,2,white)}
 else for(let i=0;i<3;i++)b(x-17,y+4+i*4,34,i+1,i===2?low:mid)
 for(let i=0;i<24;i++){
 let a=(i*79+Math.floor(t*2))%(w+48)-24,l=Y-22-i*17%Math.max(30,Y-33)
 if(n===3||n===0){b(a,l,1,1,(i+Math.floor(t*2))%4?white:mid)}
 else if(i%4===0){b(a,l,30,2,white);b(a+6,l-3,16,3,white);b(a+9,l-5,6,2,white)}
 }
 for(let layer=0;layer<2;layer++)for(let i=0;i<26;i++){
 let shift=Math.floor(t*(layer+1)*6),a=i*16-18-shift%16,l=((i+Math.floor(shift/16))*37%23)+7+layer*4,c=layer?near:far
 if(n===0||n===4){
 b(a,Y-l,15,l,c);b(a+3,Y-l-3,7,3,c);b(a+5,Y-l-8,1,6,c)
 if(layer){b(a+11,Y-l,4,l,shade);for(let j=3;j<l;j+=5)for(let k=2;k<10;k+=4)if((i+k+j)%3)b(a+k,Y-l+j,2,2,(i+j)%2?land:mid)}
 }else if(n===1||n===5){
 for(let j=0;j<l;j++)b(a-j,Y-l+j,j*2+1,1,c)
 }else if(n===2&&i%7===1)o(a,Y,12,c)
 }
 b(0,Y,w,h-Y,n===0?shade:n===3?sky:n===1?near:n===2?near:land)
 for(let i=0;i<70;i++){
 let a=(i*67+Math.floor(t*15))%w,j=Y+3+i*31%(h-Y)
 if(n===0){if(i%2)b(a,j,4+i%12,1,i%3?near:far)}else if(n===2||n===1||n===3)b(a,j,2+i%8,1,i%3?far:low)
 }
 if(n===2){b(0,Y+30,w,h-Y-30,land);b(0,Y+29,w,3,white)}
 for(let d of [-1,1]){
 let a=w/2+d*Math.floor(w*.412)
 if(n===1||n===2){
 b(a-2,Y-28,5,49,shade)
 if(n===1)for(let j=0;j<3;j++)for(let k=0;k<22;k++){let r=Math.floor(k*.78);b(a-r,Y-48+j*14+k,2*r+1,1,shade);b(a-r,Y-48+j*14+k,r,1,near);if(k<15)b(a-r,Y-48+j*14+k,2,1,land)}
 else for(let v of [-1,1])for(let k=0;k<22;k++)for(let j=0;j<2;j++)b(a+v*k,Y-28-Math.round(Math.sin(k/8)*13)+j*9,2,5,shade)
 }else if(n>=4){
 b(a-2,Y-30,4,47,shade);b(a-16,Y-37,32,20,shade);b(a-14,Y-35,28,16,white)
 if(n===4){b(a-8,Y-29,16,10,land);b(a-6,Y-27,12,8,white);b(a-9,Y-20,18,3,dark);for(let j=0;j<5;j++)b(a-6+j*3,Y-17,1,8,white)}
 else for(let k=0;k<5;k++)b(a-13+6*k,Y-35,2,16,shade)
 for(let i=0;i<4;i++)b(a-55,Y+26+i*23,110,2,white)
 }}
 if(n===4||n===5){
  for(let d of [-1,1]){
   let x=Math.round(w/2+d*w*.34)
   for(let j=0;j<4;j++){
    let yy=Y+4+j*5
    b(x-15,yy,30,3,shade)
    for(let k=0;k<5;k++){let cx=x-12+k*5;b(cx,yy-3,3,3,k%2?gold:white);b(cx-1,yy,5,3,k%2?near:far)}
   }
  }
 }
 // Original pixel sprites: side scenery moves in depth, with discreet musical accents.
 const step=t*0.68
 for(let lane of [-1,1])for(let q=0;q<7;q++){
  let z=(q/7+step)%1,depth=z*z*.69,yy=Y+Math.round((h-Y)*depth)
  let xx=w/2+lane*(22+depth*w*.61),scale=Math.max(1,Math.round(1+depth*2))
  if(xx<0||xx>=w)continue
  const r=(x,y,ww,hh,col)=>b(xx+x*scale,yy+y*scale,ww*scale,hh*scale,col)
  if(n===4||n===5){
   // Spectator silhouette: alternate arm poses, coloured shirts and shadow.
   r(-3,1,7,1,shade);r(-1,-7,3,3,gold);r(-2,-4,5,4,q%2?pink:blue)
   r(-2,0,2,2,shade);r(1,0,2,2,shade)
   let up=pulse>.3||Math.floor(t*4+q)%2===0
   r(-4,up?-6:-3,2,4,q%2?pink:blue);r(3,up?-6:-3,2,4,q%2?pink:blue)
  }else if(n===0||n===3){
   r(-1,-7,2,9,shade);r(-3,-9,6,3,pulse>.28?gold:q%2?pink:blue);r(-2,-8,4,1,white)
  }else{
   r(-1,-5,2,7,shade);r(-3,-7,6,3,near);r(-2,-9,4,3,land);r(1,-8,1,1,pulse>.35?gold:low)
  }
 }
 return Y
}

