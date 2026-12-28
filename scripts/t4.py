import asyncio
from playwright.async_api import async_playwright as P
MOCK='''(()=>{const Q=new URLSearchParams(location.search),role=Q.get('r')||'o',L=()=>new Map(JSON.parse(localStorage.m||'[]')),W=m=>{localStorage.m=JSON.stringify([...m]);fire()};let cb;
const fire=()=>cb&&cb({docs:[...L()].map(([id,b])=>({id,exists:true,data:()=>Object.freeze(b)})),metadata:{fromCache:false}});addEventListener('storage',fire);
const mg=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]=='object'&&!Array.isArray(b[k])?mg(a?.[k]||{},b[k]):b[k];return o};const wait=()=>new Promise(r=>setTimeout(r,+Q.get('d')||20));
if(role=='x')return;
window.claude={use:async n=>n=='user'?{isOwner:async()=>role=='o',canEdit:async()=>role!='v'}:n!='db'?null:{collection:()=>({onSnapshot:f=>{cb=f;setTimeout(fire,50)}}),doc:p=>{const id=p.split('/')[1];return{
set:async d=>{await wait();if(window.FAIL)throw{code:'unavailable'};W(L().set(id,JSON.parse(JSON.stringify(d))))},
update:async d=>{await wait();const m=L();if(window.FAIL||!m.has(id))throw{code:'invalid_argument'};W(m.set(id,mg(m.get(id),JSON.parse(JSON.stringify(d)))))},
delete:async()=>{await wait();const m=L();m.delete(id);W(m)}}}}}})()'''
OK=[0,0]
def ck(n,a,b=True):
    g=a==b if not callable(b) else b(a); OK[0 if g else 1]+=1
    if not g: print('SAI',n,repr(a)[:300],'mong',b)
async def main():
    async with P() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        async def ctx(w=1280,hh=800,**k): c=await b.new_context(viewport={'width':w,'height':hh},**k); await c.add_init_script(MOCK); return c
        async def pg(c,q=''):
            x=await c.new_page(); x.set_default_timeout(8000); x.on('pageerror',lambda e:(print('PAGEERR',e),OK.__setitem__(1,OK[1]+1)))
            await x.goto('http://localhost:8123/'+q); await x.wait_for_selector('.card'); await x.wait_for_timeout(400); return x
        db=lambda x:x.evaluate("Object.fromEntries(JSON.parse(localStorage.m||'[]'))")
        async def duo():
            c=await ctx(); a=await pg(c,'?r=o'); g=await pg(c,'?r=g'); w=lambda:a.wait_for_timeout(350)
            await a.click('.bm >> nth=0'); await w(); ck('g không bị đếm',await g.inner_text('.nmine'),'')
            await g.click('.links [data-nav=mine]'); ck('g trống',await g.inner_text('#list'),lambda t:'Chưa lưu quán nào' in t); await g.click('[data-who=them]'); ck('nhãn',await g.inner_text('#list'),lambda t:'Bạn mình muốn thử' in t); ck('whos',await g.is_visible('#whos')); ck('whos o ẩn',await a.is_hidden('#whos')); ck('send ẩn trên Claude',await g.is_hidden('#send'))
            await g.click('#list .go'); await g.click('[data-act=been]'); await w(); await g.click('[data-rate="5"]'); await w(); await g.fill('#d-mynote','ngon <i>'); await g.wait_for_timeout(1300)
            ck('g có playlist',await g.inner_text('.nmine'),'1'); await a.click('.links [data-nav=mine]'); await a.click('#list .go'); ck('o vẫn muốn thử',await a.get_attribute('[data-act=want]','aria-pressed'),'true'); await a.click('[data-act=been]'); await w(); ck('o đọc ghi chú',await a.inner_text('.theirs'),lambda t:'ngon <i>' in t); ck('o điểm bạn',await a.inner_text('.theirs b'),'Bạn mình chấm 5/5')
            await a.click('[data-rate="4"]'); await w(); ck('tb',await a.inner_text('.chips'),lambda t:'4.5/5' in t); await g.evaluate('document.activeElement.blur()'); await g.wait_for_timeout(500); ck('g tb',await g.inner_text('.chips'),lambda t:'4.5/5' in t)
            # sửa cùng lúc
            await a.fill('#d-dishes','phở'); await g.fill('#d-mynote','ngon lắm'); await a.wait_for_timeout(1500); d=list((await db(a)).values())[0]; ck('không đè',(d['dishes'],d['notes'],d['ratings'],d['by']),('phở',{'g':'ngon lắm'},{'g':5,'o':4},'o'))
            ck('đang gõ giữ',await g.input_value('#d-mynote'),'ngon lắm'); await g.screenshot(path='q1.png',full_page=True)
            await g.click('[data-act=edit]'); await a.fill('#d-mynote','của o'); await a.wait_for_timeout(1200); await g.fill('#x-cuisine','Phở bò'); await g.select_option('#x-price','4'); await g.click('[type=submit]'); await g.wait_for_timeout(500); d=list((await db(a)).values())[0]; ck('sửa form giữ note o',(d['cuisine'],d['price'],d.get('priceText'),d['notes'],d['ratings']),('Phở bò',4,'',{'g':'ngon lắm','o':'của o'},{'g':5,'o':4}))
            await a.click('.links [data-nav=home]'); await a.click('.links [data-nav=mine]'); await g.click('.links [data-nav=home]'); await g.click('.bm >> nth=3'); await w(); await a.click('[data-who=them]'); ck('lọc bạn',await a.inner_text('#count'),'2 quán'); await a.click('[data-who=both]'); ck('cùng lưu',await a.inner_text('#count'),'1 quán'); await a.click('[data-who=""]'); ck('của mình',await a.inner_text('#count'),'1 quán'); await a.click('[data-who=them]'); await a.screenshot(path='q2.png')
            await a.click('[data-who=""]'); await a.click('#list .go'); await a.click('[data-act=drop]'); await w(); ck('xóa của o',(await a.inner_text('.nmine'),await g.inner_text('.nmine')),('','2')); d=[x for x in (await db(a)).values() if x['saved'].get('o')=='']; ck('giữ của g',(len(d),d[0]['notes']['g'],d[0]['ratings']),(1,'ngon lắm',{'g':5,'o':0})); await a.click('#toast button'); await w(); ck('hoàn tác',(await a.inner_text('.nmine'),sorted((x['ratings']['o'],x['notes']['o'],x['saved']['o']) for x in (await db(a)).values() if 'ratings' in x and x['ratings'].get('o'))),('1',[(4,'của o','been')]))
            await a.click('.links [data-nav=home]'); await a.click('.links [data-nav=mine]'); await a.click('[data-who=them]'); await a.click('#list .bm[aria-pressed=false]'); await w(); ck('lưu lại của bạn',(await a.inner_text('.nmine'),await g.inner_text('.nmine')),('2','2'))
        async def edge():
            c=await ctx(); a=await pg(c,'?d=300'); w=a.wait_for_timeout
            await a.fill('#q','pizza'); await w(1500); n=await a.locator('#more .row').count(); nm=await a.inner_text('#more .row b >> nth=0'); await a.click('#more .row >> nth=0'); await a.evaluate("()=>{const b=document.querySelector('[data-act=want]');b.click();b.click()}"); await w(1000); ck('bấm đôi',len(await db(a)),1); ck('sáng nút',await a.get_attribute('[data-act=want]','aria-pressed'),'true')
            await a.click('[data-act=back]'); await a.fill('#q','pizza'); await w(500); ck('không lặp',await a.locator('#more .row').count()<=n)
            # xóa ngay khi đang lưu
            await a.fill('#q',''); await w(300); await a.click('.bm >> nth=1'); await a.click('.bm >> nth=1'); await w(1200); ck('lưu rồi xóa',len(await db(a)),1)
            await a.evaluate('window.FAIL=1'); await a.click('.bm >> nth=2'); await w(700); ck('lỗi mạng',(await a.inner_text('#toast span'),await a.inner_text('.nmine')),lambda t:'Chưa lưu' in t[0] and t[1]=='1'); await a.evaluate('window.FAIL=0')
            await a.click('.inner [data-nav=add]'); await a.fill('#x-name','Quán xa'); await a.select_option('#x-city',''); await a.fill('#x-hours','25:00-26:00'); await a.click('[type=submit]'); ck('giờ sai',await a.inner_text('#x-err'),lambda t:'Giờ mở' in t); await a.fill('#x-hours','t2-cn 8:00–22:00'); await a.click('[type=submit]'); await w(900); ck('nơi khác',await a.inner_text('.addr'),lambda t:'TP.HCM' not in t); await a.click('.links [data-nav=mine]'); ck('thẻ nơi khác',await a.inner_text('#list .card >> nth=0'),lambda t:'TP.HCM' not in t and 'Quán xa' in t)
            await a.reload(); await w(900); ck('còn sau tải lại',await a.inner_text('.nmine'),'2')
            # link + đổi thành phố khi bản đồ đang tải
            await a.click('#mode'); await a.select_option('#city','hn'); await a.select_option('#city','nt'); await a.select_option('#area',index=2); await a.wait_for_selector('#mapmsg',state='hidden',timeout=30000); await w(1500); ck('đúng thành phố',await a.input_value('#city'),'nt'); await a.screenshot(path='q3.png')
            await a.click('#theme'); await w(1500); await a.screenshot(path='q4.png'); await a.click('.links [data-nav=pick]'); ck('chọn giúp',await a.is_visible('#detail h1')); await a.click('[data-act=onmap]'); await w(1500); ck('peek',await a.is_visible('#peek'))
        async def roles():
            for r,t in(('v','chỉ xem'),):
                c=await ctx(390,844); a=await pg(c,'?r='+r); await a.wait_for_timeout(200); ck('cảnh báo '+r,await a.inner_text('#warn'),lambda s:t in s); await a.click('.bm >> nth=0'); await a.wait_for_timeout(200); ck('không lưu '+r,(await a.inner_text('.bar'),await a.get_attribute('.bm >> nth=0','aria-pressed'))[1],'false'); ck('ovf',await a.evaluate('document.documentElement.scrollWidth'),390)
            c=await ctx(390,844,has_touch=True); await c.add_init_script("localStorage.m||=JSON.stringify([['g-nha-tu',{name:'Nhà Tú',kind:'r',status:'been',rating:4,myNote:'cũ',savedAt:1}],['m-1',{name:'B',kind:'c',status:'want',by:'g',savedAt:2,lat:16.06,lng:108.22}]])"); a=await pg(c); await a.click('#tabs [data-nav=mine]'); await a.wait_for_timeout(200); await a.screenshot(path='q5.png'); ck('dữ liệu cũ',(await a.inner_text('.nmine >> nth=0') or await a.evaluate("document.querySelector('.nmine').textContent"),await a.inner_text('#list')),lambda t:t[0]=='1' and '4/5' in t[1] and 'Nhà Tú' in t[1]) 
        def await_none(t): return t+'cũ'
        async def web():
            c=await ctx(); await c.grant_permissions(['clipboard-read','clipboard-write'],origin='http://localhost:8123'); a=await pg(c,'?r=x'); w=a.wait_for_timeout; ck('không cảnh báo',await a.is_hidden('#warn')); await a.click('.bm >> nth=0'); await a.click('.bm >> nth=1'); await w(200)
            await a.click('.go >> nth=0'); await a.click('[data-act=been]'); await w(200); await a.click('[data-rate="5"]'); await a.fill('#d-mynote','ngon "<b>'); await w(1300)
            await a.click('.inner [data-nav=add]'); await a.fill('#x-name','Quán nhà <i>'); await a.click('[type=submit]'); await w(400); await a.reload(); await w(700); ck('web còn',await a.inner_text('.nmine'),'3')
            await a.click('.links [data-nav=mine]'); await a.click('#send'); await w(300); u=await a.evaluate('navigator.clipboard.readText()'); ck('link',u,lambda t:'#p=' in t); await a.screenshot(path='w1.png')
            c2=await ctx(390,844,has_touch=True); g=await pg(c2,'?r=x'); await g.click('.bm >> nth=0'); await g.wait_for_timeout(200); await g.goto(u); await g.wait_for_timeout(800); ck('nhận',(await g.inner_text('#count'),await g.inner_text('h1')),('3 quán','Playlist của bạn mình')); ck('nhận chữ',await g.inner_text('#list'),lambda t:'Quán nhà <i>' in t); ck('ovf web',await g.evaluate('document.documentElement.scrollWidth'),390); await g.screenshot(path='w2.png')
            await g.click('[data-who=both]'); ck('web cùng',await g.inner_text('#count'),'1 quán'); await g.click('#list .go'); ck('web ghi chú',await g.inner_text('.theirs'),lambda t:'ngon "<b>' in t); await g.click('#tabs [data-nav=mine]'); ck('web mình',await g.inner_text('#count'),'1 quán'); await g.screenshot(path='w3.png')
            await a.click('.bm[aria-pressed=true] >> nth=0'); await w(300); await a.click('#send'); await w(200); u=await a.evaluate('navigator.clipboard.readText()'); await g.goto(u); await g.wait_for_timeout(600); ck('gửi lại',await g.inner_text('#count'),'2 quán'); await g.goto('http://localhost:8123/?r=x#p=hong'); await g.wait_for_timeout(500); ck('link hỏng',await g.inner_text('#toast span'),lambda t:'hỏng' in t)
        async def hanoi():
            c=await ctx(); a=await pg(c); w=a.wait_for_timeout; await a.select_option('#city','hn'); await w(700); ck('hn số quán',await a.inner_text('#count'),lambda t:'83' in t); ck('hn quận',await a.locator('#area option').all_inner_texts(),lambda l:l[0]=='Tất cả quận' and 'Hoàn Kiếm' in l and 'Hải Châu' not in l); await a.screenshot(path='h1.png')
            await a.select_option('#area','Tây Hồ'); ck('hn lọc',await a.inner_text('#count'),lambda t:'3' in t); await a.select_option('#area',''); await a.fill('#q','bun cha'); await w(1500); ck('hn tìm',await a.inner_text('#list'),lambda t:'Hương Liên' in t); ck('hn quán mở',await a.locator('#more .row').count(),lambda n:n>0)
            await a.fill('#q','gia'); await a.fill('#q',''); await w(300); await a.click('#list .go >> nth=1'); await w(300); await a.screenshot(path='h2.png'); await a.click('[data-act=back]')
            await a.click('#mode'); await a.wait_for_selector('#mapmsg',state='hidden',timeout=40000); await w(2500); await a.screenshot(path='h3.png')
            d=await ctx(390,844,has_touch=True); m=await pg(d); await m.select_option('#city','hn'); await w(500); await m.screenshot(path='h4.png'); ck('hn ovf',await m.evaluate('document.documentElement.scrollWidth'),390)
        r=await asyncio.gather(duo(),edge(),roles(),web(),hanoi(),return_exceptions=True); print([repr(x)[:500] for x in r if x],'đạt/sai',OK); await b.close()
asyncio.run(main())
