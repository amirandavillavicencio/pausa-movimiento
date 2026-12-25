import {beatmaps} from './beatmaps.js'
let ctx,source,gain,meter,zero=0,held=0,running=false,paused=false,volume=.8,epoch=0
const cache=new Map()
export async function play(id,end){
 stop()
 const tag=epoch
 ctx??=new (window.AudioContext||window.webkitAudioContext)()
 // Unlock synchronously from the user's click, before any fetch.
 await ctx.resume()
 if(ctx.state!=='running')throw Error('Audio suspendido')
 let buffer=cache.get(id)
 if(!buffer){
  const res=await fetch(id+'.wav')
  if(!res.ok)throw Error('No se pudo cargar el audio')
  buffer=await ctx.decodeAudioData(await res.arrayBuffer())
  cache.set(id,buffer)
 }
 if(tag!==epoch)return
 if(Math.abs(buffer.duration-beatmaps[id].duration)>.03)throw Error('El mapa no coincide con el audio')
 source=ctx.createBufferSource();source.buffer=buffer;source.loop=true
 source.loopStart=0;source.loopEnd=buffer.duration
 gain=ctx.createGain();gain.gain.value=volume
 meter=ctx.createAnalyser();meter.fftSize=256
 source.connect(gain).connect(meter).connect(ctx.destination)
 zero=ctx.currentTime+.075;held=0;paused=false;running=true
 source.start(zero)
}
export function level(v){volume=Math.max(0,Math.min(1,v));if(gain)gain.gain.value=volume}
export function time(){
 if(!running||paused)return held
 return Math.max(0,ctx.currentTime-zero)
}
export function stop(){
 epoch++;held=0;running=false;paused=false
 if(source){try{source.stop()}catch{};source.disconnect();source=null}
 if(gain){gain.disconnect();gain=null}
 if(meter){meter.disconnect();meter=null}
}
export async function freeze(want){
 if(!running||want===paused)return
 if(want){held=time();paused=true;await ctx.suspend()}
 else {await ctx.resume();if(ctx.state!=='running')throw Error('Audio suspendido');zero=ctx.currentTime-held;paused=false}
}
const samples=new Float32Array(256)
export function signal(){
 if(!meter||paused)return 0
 meter.getFloatTimeDomainData(samples)
 return Math.sqrt(samples.reduce((sum,v)=>sum+v*v,0)/samples.length)
}
