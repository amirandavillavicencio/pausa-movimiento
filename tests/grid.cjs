const assert=require('node:assert/strict')
module.exports=(icons,colors,context)=>{
 let singles=0
 for(const rows of icons){
 assert.equal(rows.length,12)
 rows.forEach((r,y)=>{
 assert(Number.isInteger(r)&&r>=0&&r<65536)
 for(let i=0;i<16;i++)if((r>>i&1)&&!((r<<1|r>>1|rows[y-1]|rows[y+1])>>i&1))singles++
 })
 }
 console.log('isolated icon pixels (review)',singles)
 const allowed=new Set([...colors.flat(),'#12122e','#fff5df','#ff608b','#43dafa','#ffcf57','#27234c','#46254b','#1e3657','#615476','#ba386b','#256baa','#595482','#39233e','#192b45'])
 let orig=context.fillRect.bind(context)
 context.fillRect=(...a)=>{assert(a.every(Number.isInteger));assert(allowed.has(context.fillStyle.toLowerCase()),context.fillStyle);orig(...a)}
}

