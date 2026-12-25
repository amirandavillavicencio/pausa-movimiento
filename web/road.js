import {pink,blue,gold,dark,white,ink} from './sprites.js'
export function road(g,w,h,Y,t,events,speed,menu=false,bpm=120){
 const {box:b,text,icon}=g,X=w/2,T=h-40,L=T-Y
 const span=y=>Math.round(5+(y-Y)*w*.36/L)
 const project=u=>Y+Math.round(L*(1-u)/(1+1.1*u))
 for(let y=Y;y<h;y++){
 let r=span(y)
 b(X-r-4,y,2*r+9,1,dark)
 b(X-r,y,r,1,'#46254b');b(X+1,y,r,1,'#1e3657')
 for(let dir of [-1,1])b(X+dir*(r+2)-1,y,2,1,dir<0?pink:blue)
 }
 const phase=(t*bpm/60)%1
 for(let j=0;j<9;j++){
 let y=project((j+1-phase)/9),r=span(y)
 b(X-r,y,2*r,1,'#615476')
 }
 if(menu)return
 const pulse=phase<.24
 for(let side of [-1,1]){
  let a=X+side*(span(T)+6)
  b(a-2,T-(pulse?10:4),4,pulse?20:8,pulse?gold:ink)
 }
 for(let dir of [-1,1]){
 let r=span(T),x=X+dir*r/2
 b(x-r/2+2,T-9,r-4,19,white);b(x-r/2+4,T-7,r-8,15,dark)
 text(dir<0?'IZQ':'DER',x,T-3,dir<0?pink:blue)
 }
 for(let i=events.length-1;i>=0;i--){
 let e=events[i]
 let u=(e.t-t)/speed
 if(u>1||t>e.t+e.h+.22)continue
 let y=project(Math.max(0,u)),r=span(y),z=Math.max(1,Math.round(8*r/span(T)))
 for(let side of [1,2])if(e.side&side){
 const dir=side===1?-1:1,x=X+dir*r/2,c=dir<0?pink:blue
 if(e.h)for(let j=project(Math.min(1,Math.max(0,u+e.h/speed)));j<y;j++){let a=span(j);b(X+dir*a/2-a*.28,j,a*.56,1,c);b(X+dir*a/2-1,j,2,1,white)}
 b(x-r/2+2,y-z,r-4,z*2+4,dark);b(x-r/2+3,y-z,r-6,z*2+2,dir<0?'#ba386b':'#256baa')
 b(x-r/2+3,y-z,r-6,z*2,u<=0?white:c);b(x-r/2+4,y-z,r-8,1,white)
 if(z>=6)icon(e.m,x,y,dark,1,side===2)
 if(e.side===3)b(X-4,y-1,8,3,gold)
 }}
}
