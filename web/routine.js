import {moves,tracks} from './beats.js'
export function stage(t,end,easy){
 if(t>=end-Math.min(25,end*.12))return 0
 if(easy||t<Math.min(15,end*.15))return 1
 return t<end*.42?2:3
}
export function routine({mode,seat,minutes,music,easy}){
 const sec=60/tracks[music][1],end=minutes*60,events=[],list=moves(seat)
 let b=5,cycle=0,visual=null
 const add=(m,label,side,d,hold=0)=>{
 if((b+d)*sec<=end)events.push({m,label,side,t:b*sec,h:hold*sec,d:d*sec})
 b+=d
 }
 while(b*sec<end-12){
 let m=mode||[1,2,5,3,4,7,6,8][cycle%8]
 if(!mode&&cycle===4){visual??=b*sec;b+=40}
 const start=b,runLength=[0,8,12,16][stage(b*sec,end,easy)]
 let k=0
 const block=mode?48:m===6||m===7||m===8?32:24
 while(b-start<block&&b*sec<end-10){
 const level=stage(b*sec,end,easy)
 let j=(mode?cycle*3:0)+k, a=list[m],i=j%a.length,side=k%2+1,d=easy?4:[4,3,2,1][level],h=0
 if(m===1){i=Math.floor(j/2)%6;if(i===2||i===5&&!seat)side=3;if(i===2||i===3)d=Math.max(2,d);if(i>=4)d=6}
 if(m===2&&i>=5){side=3;d=Math.max(2,d)}
 if(!easy&&level&&m<=2){
  const count=runLength
  if(k<count){
   d=1;side=k%2+1
   i=m===1?Math.floor(k/4)%2:Math.floor(k/4)%5
  }else if(m===1){
   i=2+Math.floor((k-count)/2+cycle)%4
   side=i===2||i===5&&!seat?3:k%2+1
   d=i>=4?6:2
  }else{
   i=(k-count+1)%7;side=i>=5?3:k%2+1;d=i>=5?2:1
  }
 }
 if(m===3)d=easy?8:[8,4,3,3][level]
 if(m===4||m===5){d=easy?8:[8,4,3,3][level];if(i<2&&m===5||i>=2&&m===4)side=3;else side=Math.floor(k/2)%2+1}
 if((m===6||m===7)&&k%2===0&&b*sec+16*sec>end){b+=16;break}
 if(m===6||m===7){i=(Math.floor(k/4)*2+k%2+(mode?cycle*2:0))%a.length;side=k%2||i===4||i===6&&seat?3:Math.floor(k/2)%2+1;d=8;h=k%2?0:6}
 if(m===8){i=k%2;side=3;d=i?9:7;h=d}
 add(m,a[i],side,d,h);k++
 }
 b+=easy?6:m<=2?1:3;cycle++
 }
 return {events,end,visual}
}
