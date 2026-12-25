const {createCanvas}=require('@napi-rs/canvas'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
const {routine}=await import('../web/routine.js'),{tracks,names}=await import('../web/beats.js'),{icons}=await import('../web/sprites.js')
for(let mode=0;mode<9;mode++)for(let minutes of [3,5,10])for(let music of [0,1])for(let seat of [true,false])for(let easy of [true,false]){
 const {events,end}=routine({mode,minutes,music,seat,easy})
 assert.equal(end,minutes*60)
 assert.equal(new Set(events.map(e=>e.m)).size,mode?1:8)
 if(!easy&&mode<=2)for(let i=1;i<8;i++){
  assert(Math.abs(events[i].t-events[i-1].t-60/tracks[music][1])<1e-6)
  assert.notEqual(events[i].side,events[i-1].side)
 }
 let last=0
 for(let e of events){
 assert(e.t>=last-.001&&e.t+e.d<=end+.001&&e.label&&e.side>=1&&e.side<=3)
 let beat=e.t*tracks[music][1]/60
 assert(Math.abs(beat-Math.round(beat))<1e-6)
 last=e.t+e.d
 }
}
const {stage}=await import('../web/routine.js')
for(const end of [180,300,600]){assert.deepEqual([0,.3,.6,.99].map(x=>stage(x*end,end,false)),[1,2,3,0]);assert.equal(stage(end*.7,end,true),1)}
console.log('216 routines')
const cv=createCanvas(320,180),buttons=[],context=cv.getContext('2d')
require("./grid.cjs")(icons,(await import("../web/world.js")).colors,context)
let tick,clock
global.window=global;global.document={querySelector:()=>({firstChild:cv,style:{},append:e=>buttons.push(e)}),createElement:()=>({dataset:{},style:{},setAttribute(k,v){this.name=v},remove(){buttons.splice(buttons.indexOf(this),1)}})}
global.requestAnimationFrame=f=>tick=f
global.innerWidth=960;global.innerHeight=540
global.AudioContext=class{
 constructor(){clock=this;this.currentTime=0}
 resume(){} suspend(){} decodeAudioData(data){assert(data.length>2000000);return {}}
 createBufferSource(){return {start(){},stop(){},connect:x=>x}}
 createGain(){return {gain:{},connect(){}}}
}
global.fetch=async path=>({ok:true,arrayBuffer:()=>fs.readFileSync('web/'+path)})
await import('../web/app.js')
const click=async(name,n=0)=>{await buttons.filter(e=>e.name===name)[n].onclick();tick(1000)}
const pm=require('pixelmatch').default||require('pixelmatch')
fs.mkdirSync('shots',{recursive:true})
function shot(name){
 const {width:w,height:h}=cv,out=createCanvas(w*3,h*3),c=out.getContext('2d')
 c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,w*3,h*3)
 const src=context.getImageData(0,0,w,h).data,dst=c.getImageData(0,0,w*3,h*3).data,expected=new Uint8ClampedArray(dst.length)
 let palette=new Set()
 for(let i=0;i<w*h;i++){
 assert.equal(src[i*4+3],255)
 palette.add(Buffer.from(src.slice(i*4,i*4+3)).toString('hex'))
 for(let y=0;y<3;y++)for(let x=0;x<3;x++)expected.set(src.slice(i*4,i*4+4),4*((Math.floor(i/w)*3+y)*w*3+i%w*3+x))
 }
 assert.equal(pm(expected,dst,null,w*3,h*3,{threshold:0,includeAA:true}),0)
 assert.equal(context.imageSmoothingEnabled,false)
 console.log(name,palette.size)
 fs.writeFileSync('shots/'+name+'.png',out.toBuffer('image/png'))
}
tick(1000);shot('inicio')
for(let i=0;i<9;i++){
 global.innerWidth=i%2?360:960;global.innerHeight=i%2?740:540;onresize();tick(1000)
 await click('Comenzar');if(!i)shot('menu')
 await click(names[i]);await click('Siguiente')
 if(i)await click('>');await click('>',1)
 clock&&(clock.currentTime=0)
 await click('Iniciar')
 clock.currentTime=4.28;tick(5400);shot('pista'+i)
 await click('Pausa');await click('Seguir')
 let start=performance.now()
 for(let j=0;j<120;j++){clock.currentTime+=1/60;tick(6000)}
 console.log('ms/frame',(performance.now()-start)/120)
 clock.currentTime=180.2;tick(180200);assert(buttons.some(e=>e.name==='Otra pausa'))
 await click('Otra pausa');await click('Volver')
}
})()
