from pathlib import Path
import re,base64
def bundle():
 js=''
 for name in ['beats','beatmaps','routine','sprites','world','road','sound','app']:
  src=Path('web/'+name+'.js').read_text()
  src=re.sub('^import .*$', '',src,flags=re.M).replace('export ','')
  if name=='sound':
   data=[base64.b64encode(Path('web/'+str(i)+'.wav').read_bytes()).decode() for i in range(2)]
   src=src.replace("id+'.wav'",'"data:audio/wav;base64,"+'+str(data)+'[id]')
   src='const audio=(()=>{'+src+'\nreturn {play,level,stop,freeze,time,status}})();'
  js+=src+'\n'
 return Path('web/index.html').read_text().replace('<script type=module src="app.js?v=media2"></script>','<script>\n"use strict";\n'+js+'</script>')
Path('Pausa-Beat.html').write_text(bundle())

