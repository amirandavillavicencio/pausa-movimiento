const assert=require('node:assert/strict'),fs=require('fs'),crypto=require('crypto')
;(async()=>{
 const {beatmaps}=await import('../web/beatmaps.js')
 const {routine,timeline,musicPulse,stage}=await import('../web/routine.js')
 for(let id=0;id<2;id++){
  const m=beatmaps[id]
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync('web/'+id+'.wav')).digest('hex'),m.sha256)
  assert(m.beats.filter(b=>b[2]).length/m.beats.length>.9)
  assert(m.onsets.length>m.beats.length)
  assert(m.beats.every((b,i)=>b[0]>=0&&b[0]<m.duration&&(!i||b[0]>m.beats[i-1][0])))
  assert(musicPulse(id,m.onsets[10][0]+.005)>.01)
  const ts=timeline(id,600);assert(ts.every((b,i)=>!i||b.t>ts[i-1].t))
 }
 let count=0
 for(let mode=0;mode<9;mode++)for(let minutes of [3,5,10])for(let music of [0,1])for(let seat of [true,false])for(let easy of [true,false]){
  const {events,end}=routine({mode,minutes,music,seat,easy})
  assert.equal(end,minutes*60)
  assert.equal(new Set(events.map(e=>e.m)).size,mode?1:8,JSON.stringify({mode,minutes,music,seat,easy}))
  let last=0
  const beats=new Set(timeline(music,end).map(b=>b.t))
  for(const e of events){assert(e.t>=last-1e-6&&e.t+e.d<=end&&e.label&&e.side>=1&&e.side<=3);assert(beats.has(e.t));last=e.t+e.d}
  count++
 }
 assert.deepEqual([0,.3,.6,.99].map(x=>stage(x*180,180,false)),[1,2,3,0])
 console.log(count+' rutinas; hashes, ataques, continuidad y mapas verificados')
})().catch(e=>{console.error(e);process.exit(1)})
