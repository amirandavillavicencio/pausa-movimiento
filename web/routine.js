import {moves} from './beats.js'
import {beatmaps} from './beatmaps.js'
export function stage(t,end,easy){
 if(t>=end-Math.min(20,end*.1))return 0
 if(easy||t<12)return 1
 return t<end*.42?2:3
}
export function timeline(id,end){
 const map=beatmaps[id],out=[]
 for(let base=0;base<end;base+=map.duration)
  for(let i=0;i<map.beats.length;i++){
   const [t,a,observed]=map.beats[i];if(base+t<end)out.push({t:base+t,a,observed,i})
  }
 return out
}
export function musicPulse(id,t){
 const map=beatmaps[id],local=((t%map.duration)+map.duration)%map.duration
 let lo=0,hi=map.onsets.length
 while(lo<hi){let m=(lo+hi)>>1;if(map.onsets[m][0]<=local)lo=m+1;else hi=m}
 const hit=map.onsets[Math.max(0,lo-1)]
 return hit&&hit[0]<=local?hit[1]*Math.exp(-(local-hit[0])*13):0
}
export function routine({mode,seat,minutes,music,easy}){
 const end=minutes*60,events=[],list=moves(seat),beats=timeline(music,end)
 const modes=[1,2,5,3,4,7,6,8]
 let visual=null,i=4,cycle=0
 const blockLen=mode?48:Math.max(16,Math.floor((end-38)/8/(60/beatmaps[music].bpm)))
 while(i<beats.length-8&&beats[i].t<end-8){
  let m=mode||modes[cycle%8],k=0,block=i+blockLen
  if(!mode&&cycle===4){visual=beats[i].t;while(i<beats.length&&beats[i].t<visual+20)i++;block=i+blockLen}
  while(i<block&&i<beats.length-8&&beats[i].t<end-8){
   const beat=beats[i],lv=stage(beat.t,end,easy),a=list[m]
   let side=k%2+1,idx=0,gap=2,hold=false
   if(m===1||m===2){
    // Repeated 4/8-beat dance motifs, with accent-aware doubles and slower mobility.
    const pattern=k%8,group=Math.floor(k/8)+cycle
    const motif=[1,2,1,2,2,1,2,1]
    side=motif[pattern]
    idx=m===1?(group%4===3?2:group%2):group%5
    gap=easy?2:lv===0?3:lv===1?2:1
    if(!easy&&lv>=2&&pattern===7&&beat.a>.55){side=3;gap=2}
    if(m===1&&idx===2){side=3;gap=Math.max(2,gap)}
   }else if(m===3||m===4||m===5){
    idx=Math.floor(k/4)%a.length;gap=easy?6:lv>=2?3:4
    if(m===5||m===4&&idx>=2)side=3
   }else if(m===6||m===7){
    idx=(Math.floor(k/2)*2+k%2)%a.length
    side=k%2?3:Math.floor(k/2)%2+1;gap=8;hold=k%2===0
   }else {idx=k%2;side=3;gap=idx?9:7;hold=true}
   // Choose a nearby real attack when a beat is missing, never crowd consecutive moves.
   let target=i
   if(!beat.observed&&m<=5&&i+1<block&&beats[i+1]?.observed){target=i+1}
   const b=beats[target],next=beats[Math.min(beats.length-1,target+gap)]
   const d=next.t-b.t
   if(d>0&&b.t+d<=end)events.push({m,label:a[idx],side,t:b.t,d,h:hold?d*.8:0,accent:b.a,observed:b.observed})
   i=target+gap;k++
  }
  i+=mode?2:1;cycle++
 }
 return {events,end,visual}
}
