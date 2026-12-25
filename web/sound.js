import {beatmaps} from './beatmaps.js'
// Keep music on the native media output (including iOS), not the Web Audio graph.
let player,active=false,volume=.8,epoch=0,loops=0,last=0,held=0,duration=0
function clock(){
 if(!active||!player)return held
 const now=player.currentTime
 if(!Number.isFinite(now))return held
 if(last>duration*.5&&now<duration*.5&&last-now>duration*.5)loops++
 last=now
 held=Math.max(held,loops*duration+now)
 return held
}
function media(){
 if(player)return player
 player=new Audio()
 player.preload='auto';player.loop=true;player.volume=volume
 player.addEventListener('timeupdate',clock)
 return player
}
function session(){
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
}
async function begin(p,tag){
 // Call play directly inside the gesture, before any network/decode await.
 let timer
 try{
  const pending=p.play()
  await Promise.race([pending,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Tiempo de carga agotado')),20000)})])
  if(tag!==epoch)return false
  if(p.paused||p.error)throw Error('No se inició la reproducción')
  if(!Number.isFinite(p.duration)||Math.abs(p.duration-duration)>.05)throw Error('El mapa no coincide con el audio')
  return true
 }catch(e){if(tag===epoch)stop();throw e}
 finally{clearTimeout(timer)}
}
export async function play(id,end){
 stop()
 const tag=epoch,p=media()
 duration=beatmaps[id].duration
 session()
 p.src=id+'.wav';p.loop=true;p.muted=volume===0;p.volume=volume
 active=true
 return begin(p,tag)
}
export function level(v){volume=Math.max(0,Math.min(1,v));if(player){player.volume=volume;player.muted=volume===0}}
export function time(){return clock()}
export function stop(){
 epoch++;active=false;loops=0;last=0;held=0
 if(player){player.pause();player.removeAttribute('src');player.load()}
}
export async function freeze(want){
 if(!active)return false
 if(want){clock();player.pause();return true}
 session()
 return begin(player,epoch)
}
export function status(){
 return {active,paused:!player||player.paused,muted:!!player?.muted,volume:player?.volume??volume,
  readyState:player?.readyState??0,error:player?.error?.code??null,
  position:player?.currentTime??0,duration:player?.duration??0,loops}
}
