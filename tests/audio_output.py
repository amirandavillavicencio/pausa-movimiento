"""Real browser audio output through a monitored PulseAudio virtual speaker."""
import array, math, subprocess, tempfile, time, wave
from pathlib import Path
from playwright.sync_api import sync_playwright

Path('shots').mkdir(exist_ok=True)
def capture(label, seconds=2.5):
    with tempfile.TemporaryFile() as dest:
        proc=subprocess.Popen(['parec','--device=pausabeat.monitor','--format=s16le',
                               '--rate=44100','--channels=2','--raw','--latency-msec=50','--process-time-msec=20'],stdout=dest)
        time.sleep(seconds)
        proc.terminate()
        proc.wait(timeout=5)
        dest.seek(0)
        raw=dest.read()
    assert len(raw)>44100*2, f'No PCM captured: {label}'
    pcm=array.array('h',raw[:len(raw)//2*2])
    rms=math.sqrt(sum(x*x for x in pcm)/len(pcm))
    # Preserve actual output and silent controls for independent inspection.
    with wave.open(f'shots/{label}.wav','wb') as f:
        f.setnchannels(2);f.setsampwidth(2);f.setframerate(44100);f.writeframes(raw)
    print(f'{label}: {len(pcm)} samples, RMS {rms:.1f}, peak {max(map(abs,pcm))}',flush=True)
    return rms

with sync_playwright() as pw:
    for engine in ('chromium','webkit'):
        kwargs={'ignore_default_args':['--mute-audio']} if engine=='chromium' else {}
        browser=getattr(pw,engine).launch(**kwargs)
        for mobile in (False,True):
            context=browser.new_context(**(pw.devices['iPhone 13'] if mobile else {'viewport':{'width':960,'height':540}}))
            # Explicit regression simulation: native output must work even if Web Audio cannot unlock.
            if mobile:
                context.add_init_script("""for(const key of ['AudioContext','webkitAudioContext'])
                 if(window[key]) Object.defineProperty(window,key,{value:class{constructor(){throw new Error('Web Audio unavailable')}}});""")
            page=context.new_page()
            page.goto('http://localhost:8080')
            def click(name):page.get_by_role('button',name=name,exact=True).first.click(timeout=25000)
            def clock():return page.evaluate("async()=> (await import('./sound.js?v=media2')).time()")
            prefix=f'{engine}-{"mobile" if mobile else "desktop"}'
            click('Comenzar');click('Pies y piernas');click('Siguiente')
            silent=capture(prefix+'-before')
            for track in (0,1):
                if track:page.get_by_role('button',name='>',exact=True).nth(1).click()
                click('Probar audio');page.wait_for_selector('button[aria-label=Detener]',timeout=25000)
                playing=capture(f'{prefix}-{track}-preview')
                assert playing>150 and playing>silent*10, 'Preview output silent'
                click('Detener');click('Iniciar');page.wait_for_selector('button[aria-label=Pausa]',timeout=25000)
                active=capture(f'{prefix}-{track}-playing')
                assert active>150 and active>silent*10, 'Session output silent'
                click('Pausa');page.wait_for_selector('button[aria-label=Seguir]')
                before=clock();page.wait_for_timeout(500)
                quiet=capture(f'{prefix}-{track}-paused')
                assert abs(clock()-before)<.1 and quiet<max(50,active*.08), 'Pause not silent'
                click('Seguir');page.wait_for_selector('button[aria-label=Pausa]')
                resumed=capture(f'{prefix}-{track}-resumed')
                assert clock()>before+1 and resumed>150 and resumed>quiet*10, 'Resume output silent'
                click('Salir');click('Comenzar');click('Pies y piernas');click('Siguiente')
            context.close()
        browser.close()
