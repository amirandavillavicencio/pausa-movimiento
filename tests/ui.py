from playwright.sync_api import sync_playwright
import os
from pathlib import Path
Path('shots').mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser=(pw.webkit.launch() if os.getenv('WEBKIT') else pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox'],ignore_default_args=['--mute-audio']))
    for mobile in (False, True):
        page=browser.new_page(viewport={'width':390,'height':844} if mobile else {'width':960,'height':540},is_mobile=mobile,has_touch=mobile)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        def click(s):page.get_by_role('button',name=s,exact=True).first.click(timeout=5000)
        def status():return page.evaluate("async()=> (await import('./sound.js?v=media2')).status()")
        def time():return page.evaluate("async()=> (await import('./sound.js?v=media2')).time()")
        for mode in ('Pies y piernas','Dedos') if not os.getenv('FULL') else ('Combinada','Pies y piernas','Dedos','Muñecas','Brazos','Hombros','Cuello','Torso','Respiración'):
            page.goto('http://localhost:8080')
            click('Comenzar');click(mode);click('Siguiente')
            if mobile:page.get_by_role('button',name='>',exact=True).nth(1).click()
            click('Probar audio')
            page.wait_for_selector('button[aria-label=Detener]')
            page.wait_for_function("async()=> (await import('./sound.js?v=media2')).time()>.2",timeout=12000)
            click('Detener');click('Iniciar')
            page.wait_for_selector('button[aria-label=Pausa]',timeout=12000)
            page.wait_for_function("async()=> (await import('./sound.js?v=media2')).time()>.2",timeout=12000)
            page.wait_for_timeout(3300)
            a=page.locator('canvas').screenshot()
            page.wait_for_timeout(300)
            b=page.locator('canvas').screenshot()
            assert a!=b,'Animation static'
            page.locator('canvas').screenshot(path=f'shots/{mode}-{mobile}.png')
            click('Pausa');page.wait_for_selector('button[aria-label=Seguir]')
            before=time();page.wait_for_timeout(200);assert abs(time()-before)<.015
            click('Seguir');page.wait_for_timeout(400);assert time()>before+.2
            assert not errors,errors
            if os.getenv('FULL') and mode=='Respiración' and not mobile:
                page.wait_for_selector('button[aria-label="Otra pausa"]',timeout=190000)
            else:click('Salir')
            print(mode,mobile,'media clock, animated canvas, pause/resume OK',flush=True)
        page.close()
    browser.close()
