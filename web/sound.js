import {tracks} from './beats.js'
let ctx,source,gain,zero,volume=.6
export async function play(id,end){
 ctx??=new (window.AudioContext||window.webkitAudioContext)()
 await ctx.resume()
 let res=await fetch(id+'.wav')
 if(!res.ok)throw Error('Audio')
 const buffer=await ctx.decodeAudioData(await res.arrayBuffer())
 source=ctx.createBufferSource();source.buffer=buffer;source.loop=true
 source.loopEnd=tracks[id][2]*60/tracks[id][1]
 gain=ctx.createGain();gain.gain.value=volume
 source.connect(gain).connect(ctx.destination)
 zero=ctx.currentTime+.1;source.start(zero);source.stop(zero+end)
}
export function level(v){volume=v;if(gain)gain.gain.value=v}
export const time=()=>Math.max(0,ctx.currentTime-zero-(ctx.outputLatency||0))
export const stop=()=>source?.stop()
export const freeze=paused=>paused?ctx.suspend():ctx.resume()
