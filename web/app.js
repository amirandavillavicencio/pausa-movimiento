import {graphics,white,dark,ink,pink,blue,gold} from './sprites.js'
import {world,scenes} from './world.js'
import {road} from './road.js'
import {names,tracks} from './beats.js'
import {routine,stage,musicPulse} from './routine.js'
import * as audio from './sound.js?v=media2'
const root=document.querySelector('main'),canvas=root.firstChild,ctx=canvas.getContext('2d'),g=graphics(ctx),{box:b,text,icon}=g
let w,h,X,p,page=0,buttons=[],index=0,plan,paused=false,vol=8,delay=0,flight=2.0,cfg={mode:0,minutes:3,seat:true,easy:false,music:0,scene:0}
function resize(){
 let W=innerWidth,H=innerHeight;p=H>W;w=canvas.width=p?180:320;h=canvas.height=p?320:180;X=w/2
 let s=Math.min(W/w,H/h);s=Math.floor(s)||s
 root.style.width=w*s+'px';root.style.height=h*s+'px';ctx.imageSmoothingEnabled=false
 buttons.forEach(el=>el.remove());buttons=[]
}
resize();window.onresize=resize
function button(label,x,y,width,action,c=ink,height=18){
 b(x-width/2,y+2,width,height,dark);b(x-width/2,y,width,height,c);b(x-width/2+2,y,width-4,1,c===ink?'#595482':white)
 text(label,x,y+Math.floor((height-7)/2),c===ink?white:dark)
 let el=buttons[index]
 if(!el){el=document.createElement('button');root.append(el);buttons.push(el)}
 const key=[label,x,y,width,height].join()
 if(el.dataset.key!==key){
 el.dataset.key=key;el.setAttribute('aria-label',label)
 el.style.cssText='left:'+(x-width/2)*100/w+'%;top:'+y*100/h+'%;width:'+width*100/w+'%;height:'+height*100/h+'%'
 }
 el.onclick=action;index++
}
let preview=false
function silence(){if(preview)audio.stop();preview=false}
async function listen(){
 if(preview){silence();return}
 page=6
 try{if(await audio.play(cfg.music,12)){preview=true;page=3}else page=3}catch{page=7}
}
const go=n=>()=>{silence();page=n}
function title(s){b(0,0,w,22,dark);text(s,X,8,gold)}
async function start(){
 silence();page=6;plan=routine(cfg);paused=false
 try{if(await audio.play(cfg.music,plan.end))page=4;else page=3}catch{page=7}
}
let switching=false
async function pause(){
 if(switching)return
 switching=true;const want=!paused
 try{if(await audio.freeze(want))paused=want}catch{audio.stop();page=7}finally{switching=false}
}
document.onvisibilitychange=()=>{if(document.hidden&&page===4&&!paused)pause()}
function row(y,label,value,change){
 b(X-85,y,170,19,dark);text(label+' '+value,X,y+6)
 button('<',X-74,y,22,()=>change(-1));button('>',X+74,y,22,()=>change(1))
}
function draw(ms){
 index=0
 if(page===4&&!switching&&audio.status().paused)paused=true
 if(page===4&&audio.status().error){audio.stop();page=7}
 if(preview&&audio.status().paused)silence()
 let raw=page===4?audio.time():ms/1000,t=page===4?raw+delay/1000:raw
 let pulse=page===4||preview?musicPulse(cfg.music,page===4?t:audio.time()):0
 let Y=world(g,w,h,cfg.scene,t,pulse)
 if(page===4&&raw>=plan.end){audio.stop();page=5}
 if(page===0||page===5){
 road(g,w,h,Y,t,[],flight,true)
 let y=p?62:25,s=p?3:4
 for(let [str,j,col] of [['PAUSA',0,white],['BEAT',1,gold]]){
 let a=y+j*(8*s+2)
 for(let [dx,dy,color] of [[-2,0,dark],[2,0,dark],[0,-2,dark],[0,5,dark],[0,3,pink],[0,0,col]])text(str,X+dx,a+dy,color,s)
 }
 if(page===5)title('Pausa completada')
 button(page?'Otra pausa':'Comenzar',X,h-61,112,go(1),gold,23)
 b(X-95,h-29,190,28,dark);if(p){text('Desarrollado por',X,h-25);text('Andrés Miranda',X,h-14)}else text('Desarrollado por Andrés Miranda',X,h-15,white)
 }else if(page===1){
 title('Elige tu pausa')
 names.forEach((n,i)=>{
 let x=p?X: X+(i%3-1)*100,y=p?27+i*28:33+Math.floor(i/3)*35
 button(n,x+7,y,p?143:81,()=>{cfg.mode=i;page=2},cfg.mode===i?gold:ink,23)
 icon(i,x-(p?74:40),y+12,i%2?pink:blue)
 })
 button('Volver',X,h-26,78,go(0))
 }else if(page===2){
 title(names[cfg.mode])
 let y=p?75:32
 ;[3,5,10].forEach((n,i)=>button(n+' min',X+(i-1)*56,y,52,()=>cfg.minutes=n,cfg.minutes===n?gold:ink))
 button(cfg.seat?'Sentado':'De pie',X-43,y+26,82,()=>cfg.seat=!cfg.seat,blue)
 button(cfg.easy?'Suave':'Progresivo',X+43,y+26,82,()=>cfg.easy=!cfg.easy,pink)
 b(X-88,y+52,176,45,dark)
 text('Rosa izq / Celeste der',X,y+58);text('Unidas / Ambos lados',X,y+71,gold);text('Cola larga / Mantén suave',X,y+84)
 }else if(page===3){
 title('Escenario y sonido')
 let y=p?150:64
 if(preview&&audio.time()>=12)silence()
 button(preview?'Detener':'Probar audio',X-41,y-27,86,listen,gold,21)
 button('Vol '+vol,X+45,y-27,76,()=>{vol=vol===10?4:Math.min(10,vol+2);audio.level(vol/10)},blue,21)
 row(y,'',scenes[cfg.scene],d=>cfg.scene=(cfg.scene+d+6)%6)
 row(y+21,'',tracks[cfg.music][0],()=>{silence();cfg.music=1-cfg.music})
 row(y+42,'Vuelo',flight+' s',d=>flight=Math.max(1.5,Math.min(4,flight+d*.5)))
 row(y+63,'Ajuste',delay+' ms',d=>delay=Math.max(-300,Math.min(300,delay+25*d)))
 }else if(page===4){
 road(g,w,h,Y,t,plan.events,flight,false,tracks[cfg.music][1],pulse)
 let left=Math.ceil(plan.end-raw),e=plan.events.find(a=>a.t+Math.min(a.d,Math.max(a.h,a.d<=.53?a.d:a.d*.7))>t),rest=plan.visual!==null&&t>=plan.visual&&t<plan.visual+18
 let pre=e&&e.t>t,wait=!e||e.t-t>3
 b(0,0,w,29,dark);b(0,0,Math.floor(w*raw/plan.end),2,gold)
 text(Math.floor(left/60)+':'+String(left%60).padStart(2,'0'),w-19,1)
 text(rest?'Descanso visual':wait?'Relaja el cuerpo':names[e.m],X,8,blue)
 text(rest?'Mira lejos unos segundos':wait?'Respira a tu ritmo':e.label,X,19)
 if(!wait&&!rest&&!p)icon(e.m,14,15,gold)
 b(X-55,33,110,14,dark)
 text(rest?'Sin pantalla':wait?'Descansa':pre?'Prepara':e.m===8?'Sin retener':e.m>=6&&e.side===3?'Suave':e.side===3?'Ambos lados':e.side===1?'Izquierda':'Derecha',X,37,pre?white:gold)
 let lv=stage(raw,plan.end,cfg.easy)
 let tag=lv?'N'+lv:'REC'
 b(1,33,23,14,dark);text(tag,12,37,gold)
 if(paused)title('En pausa')
 button(paused?'Seguir':'Pausa',X-59,h-23,52,pause,gold)
 button('-',X-19,h-23,22,()=>audio.level((vol=Math.max(0,vol-1))/10))
 text(vol+'',X+1,h-17)
 button('+',X+20,h-23,22,()=>audio.level((vol=Math.min(10,vol+1))/10))
 button('Salir',X+60,h-23,48,()=>{audio.stop();page=0})
 }else {title(page===6?'Cargando audio':'Audio no disponible');if(page===7)button('Volver',X,h-30,84,go(3))}
 if(page===2||page===3){
 button('Volver',X-44,h-26,80,go(page-1))
 button(page===2?'Siguiente':'Iniciar',X+44,h-26,80,page===2?go(3):start,gold)
 }
 while(buttons.length>index)buttons.pop().remove()
 requestAnimationFrame(draw)
}
requestAnimationFrame(draw)

