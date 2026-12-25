from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 browser=pw.webkit.launch() if os.getenv('WEBKIT') else pw.chromium.launch()
 page=browser.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
 page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
 def click(s):page.get_by_role('button',name=s,exact=True).first.click(timeout=3000)
 def shot(s):page.locator('canvas').screenshot(path='shots/'+s+'.png')
 for i in range(2 if os.getenv('WEBKIT') else 9):
  direct=i not in (2,3)
  verify="async()=> (await import('./sound.js')).time()>.12" if direct else "async()=> (await import('./sound.js')).signal()>.001"
  page.set_viewport_size(dict(width=960,height=540) if i%2==0 else dict(width=360,height=740))
  page.goto('http://localhost:8080')
  page.wait_for_selector('button')
  if not i:shot('inicio')
  click('Comenzar')
  page.wait_for_selector('button[aria-label=Combinada]')
  page.locator('button').nth(i).click()
  click('Siguiente')
  page.wait_for_selector('button[aria-label=Iniciar]')
  for j in range(i%6):click('>')
  if i%2:page.get_by_role('button',name='>',exact=True).nth(1).click()
  if not direct:click('Nativo')
  if i<4:
   click('Probar audio')
   page.wait_for_selector('button[aria-label=Detener]')
   page.wait_for_function(verify,timeout=5000)
   click('Detener')
  click('Iniciar')
  page.wait_for_selector('button[aria-label=Pausa]')
  clock="async()=> (await import('./sound.js')).time()"
  page.wait_for_timeout(4300 if i<6 else 250)
  page.wait_for_function(verify,timeout=5000)
  click('Pausa');page.wait_for_selector('button[aria-label=Seguir]')
  a=page.evaluate(clock);page.wait_for_timeout(100);assert page.evaluate(clock)==a
  click('Seguir');page.wait_for_timeout(500);assert page.evaluate(clock)>a
  if i<6:shot(str(i))
  print(i,a,errors,flush=True)
  if i==8 and os.getenv('FULL'):
   page.wait_for_selector('button[aria-label="Otra pausa"]',timeout=190000)
   shot('fin')
  else:click('Salir')
 assert not errors,errors
