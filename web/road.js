import {pink,blue,gold,dark,white,ink} from './sprites.js'
export function road(g,w,h,Y,t,events,flight,menu=false,bpm=120,pulse=0){
 const {box:b,text,icon,pose}=g,X=Math.floor(w/2),T=h-43,L=T-Y
 const span=y=>Math.round(8+(y-Y)*w*.42/L)
 const project=u=>Y+Math.round(L*(1-u)/(1+1.6*u))
 const phase=(t*bpm/60)%1
 for(let y=Y;y<h;y++){
  let r=span(y),u=(y-Y)/L
  let stripe=Math.floor((1-u)*15+t*bpm/60)%2
  b(X-r-5,y,r*2+11,1,dark)
  b(X-r,y,r,1,stripe?'#46254b':'#39233e')
  b(X+1,y,r,1,stripe?'#1e3657':'#192b45')
  b(X-r-3,y,2,1,pink);b(X+r+2,y,2,1,blue)
  if(stripe)b(X-1,y,2,1,'#615476')
 }
 for(let j=0;j<12;j++){
  let y=project((j+1-phase)/12),r=span(y)
  b(X-r,y,r*2,1,'#615476')
 }
 if(menu)return
 let r=span(T)
 for(let side of [-1,1]){
  let x=X+side*r/2,c=side<0?pink:blue
  b(x-r/2+2,T-10,r-4,22,dark)
  b(x-r/2+4,T-9,r-8,19,c)
  b(x-r/2+6,T-6,r-12,13,ink)
  text(side<0?'IZQ':'DER',x,T-3,c)
 }
 // Draw only events inside the visible highway, far to near.
 for(let i=events.length-1;i>=0;i--){
  let e=events[i],u=(e.t-t)/flight
  if(u>1||t>e.t+e.h+.22)continue
  let y=project(Math.max(0,u)),r=span(y),z=Math.max(1,Math.round(7*r/span(T)))
  for(let side of [1,2])if(e.side&side){
   const dir=side===1?-1:1,x=X+dir*r/2,c=dir<0?pink:blue
   if(e.h)for(let j=project(Math.min(1,Math.max(0,u+e.h/flight)));j<y;j++){
    let a=span(j);b(X+dir*a/2-a*.24,j,a*.48,1,c);b(X+dir*a/2-1,j,2,1,white)
   }
   b(x-r/2+1,y-z+2,r-2,z*2+4,dark)
   b(x-r/2+2,y-z+1,r-4,z*2+3,dir<0?'#ba386b':'#256baa')
   b(x-r/2+2,y-z,r-4,z*2,c)
   b(x-r/2+3,y-z,r-6,1,white)
   if(r>28&&z>4)pose(e.m,x,y,dark,u<=0,side===2)
   if(e.side===3)b(X-4,y-1,8,3,gold)
   // Small pixel particles on the exact impact; no score.
   if(u<=0&&t-e.t<.24){
    const age=(t-e.t)/.24
    b(x-r/2+1,T-11,r-2,2,white)
    for(let n=0;n<8;n++){
     const dx=(n%4-1.5)*(7+age*15),dy=(n<4?-1:1)*(10+age*10)
     b(x+dx,T+dy,2,2,n%2?c:gold)
    }
   }
  }
 }
 if(pulse>.12)for(let s of [-1,1]){
  let a=X+s*(span(T)+7),height=Math.round(4+pulse*15)
  b(a-2,T-height,4,height*2,gold)
 }
}
