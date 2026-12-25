import {tracks} from './beats.js'
let ctx,source,gain,zero,meter,volume=.8
export async function play(id,end){
 try{if(window.navigator?.audioSession)window.navigator.audioSession.type='playback'}catch{}
 stop()
 ctx??=new (window.AudioContext||window.webkitAudioContext)()
 await ctx.resume()
 if(ctx.state&&ctx.state!=='running')throw Error('Audio suspendido')
 let res=await fetch(id+'.wav')
 if(!res.ok)throw Error('Audio')
 const buffer=await ctx.decodeAudioData(await res.arrayBuffer())
 source=ctx.createBufferSource();source.buffer=buffer;source.loop=true
 source.loopEnd=tracks[id][2]*60/tracks[id][1]
 gain=ctx.createGain();gain.gain.value=volume
 source.connect(gain)
 meter=ctx.createAnalyser?.()
 if(meter)gain.connect(meter).connect(ctx.destination)
 else gain.connect(ctx.destination)
 zero=ctx.currentTime+.1;source.start(zero);source.stop(zero+end)
}
export function level(v){volume=v;if(gain)gain.gain.value=v}
export const time=()=>Math.max(0,ctx.currentTime-zero-(ctx.outputLatency||0))
export const stop=()=>source?.stop()
export const freeze=paused=>paused?ctx.suspend():ctx.resume()
export function signal(){
 if(!meter)return 0
 const samples=new Float32Array(meter.fftSize)
 meter.getFloatTimeDomainData(samples)
 return samples.reduce((peak,v)=>Math.max(peak,Math.abs(v)),0)
}
