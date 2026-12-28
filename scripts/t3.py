import asyncio
from playwright.async_api import async_playwright as P
exec(open('/root/work/t.py').read().split('async def main')[0])
OLD='''sessionStorage.m||=JSON.stringify([["g-nha-tu",{id:"g-nha-tu",name:"Nhà Tú",kind:"r",status:"been",rating:4,visited:"2026-12-20",dishes:"Lẩu",myNote:"ok",savedAt:1}]]);'''
async def main():
    async with P() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        async def mk(w,hh,theme='light',old=False,s=1):
            c=await b.new_context(viewport={'width':w,'height':hh},color_scheme=theme,device_scale_factor=s); await c.add_init_script((OLD if old else '')+MOCK); q=await c.new_page(); q.set_default_timeout(8000)
            q.on('pageerror',lambda e:print('PAGEERR',e)); q.on('console',lambda m:m.type in('error','warning') and 'GPU' not in m.text and 'could not be loaded' not in m.text and '404' not in m.text and print('CON',m.text[:200]))
            await q.goto('http://localhost:8123/'); await q.wait_for_selector('.card'); await q.wait_for_timeout(600); return q
        ready=lambda q:q.wait_for_selector('#mapmsg',state='hidden',timeout=40000)
        async def A():
            q=await mk(1280,800,old=True); cnt=lambda:q.inner_text('#count'); T=q.inner_text
            print('nmine',await T('.nmine')); await q.click('.links [data-nav=mine]'); print('old card',(await T('#list')).replace('\n','|')); await q.click('#list .go'); await q.wait_for_timeout(200)
            print('old',await q.input_value('#d-dishes'),(await T('.info'))[:120].replace('\n','|')); await q.fill('#d-mynote','Ngồi <b>lầu</b> 2'); await q.wait_for_timeout(1200); await q.click('[data-rate="5"]'); await q.wait_for_timeout(200); await q.screenshot(path='n-e1.png')
            print('saved',(await q.evaluate('sessionStorage.m'))[-300:]); await q.click('.links [data-nav=home]')
            await q.select_option('#area','Quận 3'); await q.click('[data-kind=c]'); print('q3 cafe',await cnt()); await q.click('#fold'); await q.click('.pf [data-clear]'); await q.click('#panel [data-v=hen]'); await q.click('#panel [data-v="3"]'); print('hen+3',await cnt(),await T('#pn')); await q.click('#panel [data-v=late]'); print('late',await cnt(),await T('#hint')); await q.click('.pf [data-clear]'); await q.keyboard.press('Escape'); print('panel hidden',await q.is_hidden('#panel'))
            await q.click('#next'); print('cards',await q.locator('.card').count())
            for c in('dn','nt'):
                await q.select_option('#city',c); await q.fill('#q','hải sản'); await q.wait_for_timeout(1200); print(c,await cnt(),(await T('#more'))[:130].replace('\n','|')); await q.fill('#q',''); await q.wait_for_timeout(200)
            await q.click('.card >> nth=0 >> .bm'); await q.wait_for_timeout(200); print('bm',await T('.nmine'),await q.get_attribute('.bm >> nth=0','aria-pressed')); await q.click('.bm >> nth=0'); await q.wait_for_timeout(200); print('unbm',await T('.nmine')); await q.click('#toast button'); await q.wait_for_timeout(200); print('undo',await T('.nmine'))
            await q.fill('#q','pizza'); await q.wait_for_timeout(500); await q.click('#more .row >> nth=0'); await q.wait_for_timeout(200); print('open',(await T('.info'))[:90].replace('\n','|')); await q.click('[data-act=want]'); await q.wait_for_timeout(300); print('n',await T('.nmine')); await q.screenshot(path='n-e2.png',full_page=True); await q.click('[data-act=back]'); await q.fill('#q',''); await q.wait_for_timeout(200)
            print('ov',await q.evaluate('document.documentElement.scrollWidth'))
        async def B():
            q=await mk(1280,800); T=q.inner_text
            await q.click('.inner [data-nav=add]'); await q.fill('#x-link','https://www.google.com/maps/place/Qu%C3%A1n+Th%E1%BB%AD/@16.0610,108.2290,17z'); await q.wait_for_timeout(1000); print('pos',await T('#x-pos'),await q.input_value('#x-name'),await q.input_value('#x-city'))
            await q.click('[data-f=point]'); await ready(q); await q.wait_for_timeout(1500); await q.screenshot(path='n-e3.png'); await q.mouse.click(600,500); await q.wait_for_timeout(300); print('pos2',await T('#x-pos'))
            await q.fill('#x-hours','abc'); await q.click('[type=submit]'); print('err',await T('#x-err')); await q.fill('#x-hours','08:00-22:00'); await q.screenshot(path='n-e4.png',full_page=True); await q.click('[type=submit]'); await q.wait_for_timeout(900); print('detail',(await T('#detail'))[:140].replace('\n','|'))
            await q.click('[data-act=edit]'); await q.fill('#x-name','Quán Đổi'); await q.click('[type=submit]'); await q.wait_for_timeout(800); print('edit',(await T('#detail h1')))
            await q.click('[data-act=onmap]'); await q.wait_for_timeout(2500); await q.screenshot(path='n-e5.png'); await q.click('#peek .go'); print('peek',await T('#detail h1')); await q.click('.links [data-nav=mine]'); print('mine',(await T('#list')).replace('\n','|')); await q.reload(); await q.wait_for_selector('.card'); await q.wait_for_timeout(600); print('reload',await T('.nmine'),await q.input_value('#city'))
        async def C():
            q=await mk(390,844,'dark',s=2); await q.screenshot(path='n-k1.png'); await q.click('#fold'); await q.wait_for_timeout(200); await q.screenshot(path='n-k2.png'); await q.click('.pf [data-close]'); await q.select_option('#city','dn'); await q.click('#tabs [data-nav=map]'); await ready(q); await q.wait_for_timeout(2500); await q.screenshot(path='n-k3.png'); await q.click('#mode'); await q.click('.go >> nth=1'); await q.wait_for_timeout(400); await q.evaluate('scrollTo(0,480)'); await q.wait_for_timeout(200); await q.screenshot(path='n-k4.png')
            print('ov',await q.evaluate('document.documentElement.scrollWidth'))
            q=await mk(390,844,s=2); await q.click('#fold'); await q.wait_for_timeout(300); await q.screenshot(path='n-l1.png'); await q.click('.pf [data-close]'); await q.click('#tabs [data-nav=mine]'); await q.wait_for_timeout(200); await q.screenshot(path='n-l2.png'); await q.click('#tabs [data-nav=add]'); await q.wait_for_timeout(300); await q.screenshot(path='n-l3.png'); await q.click('#tabs [data-nav=home]'); await q.select_option('#city','nt'); await q.wait_for_timeout(500); await q.screenshot(path='n-l4.png')
            for w in(360,768,1024): await q.set_viewport_size({'width':w,'height':800}); await q.wait_for_timeout(200); print(w,await q.evaluate('document.documentElement.scrollWidth'))
        r=await asyncio.gather(A(),B(),C(),return_exceptions=True); print([repr(x)[:500] for x in r if x]); await b.close()
asyncio.run(main())
