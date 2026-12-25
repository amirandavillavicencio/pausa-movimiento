const assert=require('node:assert/strict'),fs=require('fs'),{createCanvas}=require('@napi-rs/canvas')
;(async()=>{
 const {graphics,icons}=await import('../web/sprites.js'),{world,colors}=await import('../web/world.js'),{road}=await import('../web/road.js'),{routine,musicPulse}=await import('../web/routine.js')
 fs.mkdirSync('shots',{recursive:true})
 const cv=createCanvas(320,180),ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false
 require('./grid.cjs')(icons,colors,ctx)
 const g=graphics(ctx)
 for(const [w,h] of [[320,180],[180,320]])for(let scene=0;scene<6;scene++){
  cv.width=w;cv.height=h;ctx.imageSmoothingEnabled=false
  const plan=routine({mode:1,minutes:3,music:0,seat:false,easy:false})
  const render=t=>{const pulse=musicPulse(0,t);const y=world(g,w,h,scene,t,pulse);road(g,w,h,y,t,plan.events,2,false,116,pulse);return cv.toBuffer('image/png')}
  const a=render(5),b=render(5.3);assert(!a.equals(b),'static scene')
  const out=createCanvas(w*3,h*3),c=out.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(cv,0,0,w*3,h*3)
  fs.writeFileSync('shots/render-'+w+'-'+scene+'.png',out.toBuffer('image/png'))
 }
 console.log('12 scenes rendered, integer rectangles, palette and animation checked')
})().catch(e=>{console.error(e);process.exit(1)})
