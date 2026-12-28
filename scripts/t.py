import asyncio,sys
from playwright.async_api import async_playwright as P
MOCK='''(()=>{const m=new Map(JSON.parse(sessionStorage.m||'[]'));let cb;const snap=()=>({docs:[...m].map(([id,b])=>({id,exists:true,data:()=>Object.freeze({...b})})),metadata:{fromCache:false}});const fire=()=>{sessionStorage.m=JSON.stringify([...m]);cb&&cb(snap())};
window.claude={use:async n=>n!=='db'?null:{collection:()=>({onSnapshot:f=>{cb=f;setTimeout(fire,50)}}),doc:p=>({set:async d=>{m.set(p.split('/')[1],JSON.parse(JSON.stringify(d)));fire()},delete:async()=>{m.delete(p.split('/')[1]);fire()}})}}})()'''
async def main():
    async with P() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        async def mk(w,hh,theme='light'):
            c=await b.new_context(viewport={'width':w,'height':hh},color_scheme=theme); await c.add_init_script(MOCK); q=await c.new_page()
            q.on('pageerror',lambda e:print('PAGEERR',e)); q.on('console',lambda m:m.type in('error','warning') and 'GPU stall' not in m.text and print('CON',m.text[:200]))
            await q.goto('http://localhost:8123/',wait_until='domcontentloaded'); await q.wait_for_selector('#mapmsg',state='hidden',timeout=40000); await q.wait_for_timeout(3500); return q
        async def desk():
            q=await mk(1280,800); await q.screenshot(path='d1.png')
            print('count',await q.inner_text('#count'))
            await q.select_option('#f-area','Quận 3'); await q.click('[data-kind=c]'); print('q3 cafe',await q.inner_text('#count'))
            await q.click('#clear'); await q.click('#f-open'); print('open',await q.inner_text('#count')); await q.click('#clear')
            await q.click('[data-id="g-nha-tu"]'); await q.click('[data-act=been]'); await q.wait_for_timeout(300); await q.click('[data-rate="4"]'); await q.fill('#d-dishes','Lẩu hàu'); await q.fill('#d-mynote','Ngồi <b>lầu</b> 2'); await q.wait_for_timeout(1200)
            await q.screenshot(path='d2.png'); print('mine',await q.evaluate('sessionStorage.m')[:0] if 0 else (await q.evaluate('sessionStorage.m'))[-260:])
            await q.click('[data-act=back]'); await q.fill('#q','pizza 4p'); await q.wait_for_timeout(1500); print('more',(await q.inner_text('#more'))[:300])
            await q.fill('#q',''); await q.click('#add'); await q.fill('#x-link','https://www.google.com/maps/place/Qu%C3%A1n+Th%E1%BB%AD/@10.7769,106.7009,17z'); print('pos',await q.inner_text('#x-pos'),await q.input_value('#x-name'))
            await q.click('[data-f=point]'); await q.mouse.click(900,400); await q.wait_for_timeout(200); print('pos2',await q.inner_text('#x-pos'))
            await q.fill('#x-hours','abc'); await q.click('[type=submit]'); print('err',await q.inner_text('#x-err')); await q.fill('#x-hours','08:00-22:00'); await q.screenshot(path='d3.png'); await q.click('[type=submit]'); await q.wait_for_timeout(900)
            print('detail',(await q.inner_text('#detail'))[:120]); await q.click('[data-act=back]'); await q.wait_for_timeout(300); await q.screenshot(path='d4.png')
            print('nmine',await q.inner_text('#nmine')); await q.click('#list [data-id^="m-"]'); await q.click('[data-act=drop]'); await q.wait_for_timeout(200); print('after',await q.inner_text('#nmine')); await q.click('#toast button'); await q.wait_for_timeout(200); print('undo',await q.inner_text('#nmine'))
            await q.reload(); await q.wait_for_timeout(1500); print('reload',await q.inner_text('#nmine'))
            print('plates',await q.evaluate("[...document.querySelectorAll('.it')].map(e=>e.querySelector('.plate').textContent).join(' ; ')"))
        async def mob():
            q=await mk(390,844); await q.screenshot(path='m1.png'); print('overflow',await q.evaluate('document.documentElement.scrollWidth')); await q.click('[data-id="g-the-workshop"]',timeout=5000); await q.wait_for_timeout(1500); await q.screenshot(path='m2.png'); await q.click('#big'); await q.wait_for_timeout(1500); await q.screenshot(path='m3.png')
        async def dk():
            q=await mk(1000,760,'dark'); await q.screenshot(path='k1.png'); 
        r=await asyncio.gather(desk(),mob(),dk(),return_exceptions=True); print([repr(x)[:500] for x in r if x])
        await b.close()
asyncio.run(main())
