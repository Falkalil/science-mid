# python3 test.py file.html prefix [w h]
import sys, asyncio, os
from playwright.async_api import async_playwright
async def run(path, pref, W, H):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await (await b.new_context(viewport={'width':W,'height':H})).new_page(); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        pg.on('console', lambda m: errs.append(m.text[:200]) if m.type=='error' else None)
        await pg.goto('file://'+os.path.abspath(path)+'?fast'); await pg.wait_for_timeout(2500)
        await pg.screenshot(path=f'{pref}_0.jpg', quality=55, type='jpeg')
        await pg.click('[data-h]'); await pg.click('#start'); last=-1; shotq=set()
        for i in range(300):
            await pg.wait_for_timeout(700)
            si,busy,nq,n = await pg.evaluate('''(()=>{const L=window.__lab.lab; return [L.si,L.busy,document.querySelectorAll('#sQ .opt').length,L.cfg.steps.length]})()''')
            if si>=n:
                await pg.wait_for_timeout(1500); await pg.screenshot(path=f'{pref}_end.jpg', quality=55, type='jpeg'); break
            if nq and si not in shotq: shotq.add(si); await pg.screenshot(path=f'{pref}_{si+1}q.jpg', quality=55, type='jpeg')
            await pg.evaluate('''(()=>{const L=window.__lab.lab; if(document.querySelector('#micro.on')){for(const s of document.querySelectorAll('#microS button')){s.click(); for(const m of document.querySelectorAll('[data-m]')) m.click();} for(const m of document.querySelectorAll('[data-m]')) m.click(); document.querySelector('#microClose').click(); return}
              if(document.querySelectorAll('#sQ .opt').length){const os=[...document.querySelectorAll('#sQ .opt')]; for(const o of os){ if(document.querySelector('#sQ .ok')) break; o.click(); } const nx=document.querySelector('#sQ .nx'); if(nx) nx.click(); return}
              if(!L.busy && document.querySelector('#go').style.display!=='none') window.__lab.doStep(); })()''')
            if si!=last and not busy and si>=0: await pg.screenshot(path=f'{pref}_{si+1}.jpg', quality=55, type='jpeg'); last=si
        print(os.path.basename(path), 'si', si, '/', n, 'errors:', errs[:4])
        await b.close()
a=sys.argv; asyncio.run(run(a[1], a[2], int(a[3]) if len(a)>3 else 900, int(a[4]) if len(a)>4 else 540))
