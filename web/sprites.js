export const icons=[
'0000 0c30 1e78 3ffc 3ffc 3ffc 1ff8 0ff0 07e0 03c0 0180 0000',
'0380 07c0 0fe0 0fe0 0fe0 07e0 03c0 01c0 03c0 03c0 0180 0000',
'0100 0540 0540 1550 1550 1550 1ff0 1ff8 0ffc 0ff0 07e0 07e0',
'01e0 07f0 0ff0 0ff0 1fe0 0fc0 0780 0000 0fc0 0fc0 0fc0 0fc0',
'0000 3800 7800 7000 3000 3860 39f0 3ff8 1ff8 0ff0 0000 0000',
'03c0 07e0 07e0 03c0 0180 0ff0 1ff8 3ffc 37ec 07e0 07e0 0000',
'03c0 07e0 07f0 07e0 03e0 0300 0300 0300 0fc0 1fe0 3ff0 0000',
'0000 0c30 1ff8 3ffc 37ec 07e0 03c0 03c0 07e0 07e0 0ff0 0000',
'0180 0180 0180 05a0 0e70 1c38 1e78 3e7c 3e7c 3c3c 300c 0000'
].map(x=>x.split(' ').map(y=>parseInt(y,16)))
const font='7e1111117e 7f49494936 3e41414122 7f4141221c 7f49494941 7f09090901 3e41495172 7f0808087f 00417f4100 2040413f01 7f08142241 7f40404040 7f020c027f 7f0408107f 3e4141413e 7f09090906 3e4151215e 7f09192946 2649494932 01017f0101 3f4040403f 1f2040201f 7f2018207f 6314081463 0304780403 6151494543 3e5149453e 00427f4000 6249514946 2241494936 1814127f10 2745454539 3e49494932 0171090503 3649494936 264949493e 0036360000 0808080808 08081c3e7f 7f3e1c0808 08083e0808 0060600000 4020100804'.split(' ')
export const dark='#12122e',white='#fff5df',pink='#ff608b',blue='#43dafa',gold='#ffcf57',ink='#27234c'
export function graphics(ctx){
 const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function text(str,x,y,c=white,s=1){
 x=Math.round(x-(str.length*6-1)*s/2)
 for(let ch of str.toUpperCase()){
 let k='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:-<>+./'.indexOf(ch.normalize('NFD')[0])
 if(k>=0)for(let i=0;i<5;i++)for(let j=0;j<7;j++)if(parseInt(font[k].slice(2*i,2*i+2),16)&1<<j)box(x+i*s,y+j*s,s,s,c)
 if('ÁÉÍÓÚÑ'.includes(ch)){box(x+2*s,y-2*s,2*s,s,c);if(ch==='Ñ')box(x+s,y-3*s,2*s,s,c)}
 x+=6*s
 }}
 function icon(m,x,y,c,s=1,flip=false){
 icons[m].forEach((row,j)=>{for(let i=0;i<16;i++)if(row&1<<i)box(x+(flip?i-8:7-i)*s,y+(j-6)*s,s,s,c)})
 }
 // Original bitmap animation, with an explicit press pose rather than a scaled icon.
 function pose(m,x,y,c,active=false,flip=false){
  const rows=m===1?['001110','011110','011100','011100','111110','111111','011110']:
   m===2?['0101000','1111100','1111100','1111110','0111100','0111100','0011000']:
   null
  if(!rows){icon(m,x,y,c,1,flip);return}
  const offset=active?2:0
  rows.forEach((row,j)=>[...row].forEach((v,i)=>{
   if(v==='1')box(x+(flip?3-i:i-3)*2,y+(j-3)*2+offset,2,2,j===5?white:c)
  }))
 }
 function disc(x,y,r,c){for(let i=-r;i<=r;i++){let l=Math.floor(Math.sqrt(r*r-i*i));box(x-l,y+i,l*2+1,1,c)}}
 return {box,text,icon,disc,pose}
}

