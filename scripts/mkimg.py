import json,os,re,sys,shutil
from PIL import Image,ImageDraw,ImageOps
from concurrent.futures import ThreadPoolExecutor
V=json.load(open('oi/vnl.json'));VM=json.load(open('oi/vn.json'));G=json.load(open('oi/groups.json'));GM=json.load(open('oi/meta.json'))
P=dict(
pho=('Phở','V38 V94 V40 V54 V99 V104 V142 V164 V260 V274 V287 V307 V326 V330 V298 V268'),
bunbo=('Bún bò','V319 V301 V19 V250 V327'),
banhxeo=('Bánh xèo','V138 V27'),
bun=('Bún, mì nước','V143 V328 V304 V132 V299 V316 V289 bunrieu:33 V226 V333'),
hutieu=('Hủ tiếu, mì','V261 V305 V297 V269'),
bokho=('Bò kho','V87'),
nuong=('Bún thịt nướng','V68 V137 V277 V223 V199 V235 V283'),
cuon=('Món cuốn','V6 V51 V82 V108 V113 V119 V170 V219 V265 V270 V293 V205'),
nem=('Nem nướng cuốn','V288 V271'),
banhcuon=('Bánh cuốn','V210 V314'),
banhmi=('Bánh mì','V154 V156 V285 V239'),
comga=('Cơm gà','chickenrice:30 chickenrice:33 chickenrice:18'),
comtam=('Cơm sườn','V80 V112'),
chao=('Cháo','congee:12 congee:28'),
haisan=('Hải sản','V115 lobster:32 V29 oyster:8 oyster:22 lobster:5 lobster:12 oyster:17 seafood:28 lobster:8 oyster:6 seafood:37'),
oc=('Ốc','V290 snail:30 snail:9'),
viet=('Món Việt','V246 V4 V189 V166 V245 V302 V112 V187 V20 V182'),
chay=('Món chay','V325 V52 V13 veg:35 veg:12 V226'),
steak=('Thịt nướng','steak:31 seafood:2 steak:14 V180 seafood:29 seafood:8'),
fine=('Món Âu','seafood:9 seafood:22 seafood:38 seafood:21 seafood:0 seafood:11 steak:31 seafood:2 oyster:25'),
pizza=('Pizza','pizza:23 pizza:7 pizza:17'),
an=('Món Ấn','indian:15 indian:39 indian:7'),
thai=('Món Thái','hotpot:2 V276'),
dimsum=('Dimsum','dimsum:21 dimsum:0 dimsum:26'),
latte=('Cà phê sữa','espresso:1 flatwhite:5 cafe:33 espresso:29 cafe:21 espresso:27 flatwhite:12 cafe:19 cafe:10 espresso:14 flatwhite:33 espresso:32 cafe:31 flatwhite:6 espresso:15 cappuccino:11 cappuccino:29 flatwhite:25 cappuccino:16 vncoffee:31 espresso:9 flatwhite:32'),
phin=('Cà phê phin','V32 V266 V35 V331 V320 V129'),
da=('Cà phê sữa đá','V131 V202 cappuccino:8 vncoffee:24'),
trung=('Cà phê trứng','V25'),
banh=('Cà phê và bánh','cafe:2 cafe:28 espresso:25 espresso:38 cafe:24'),
brunch=('Bữa sáng','flatwhite:9 V169 cappuccino:18'),
quan=('Không gian quán','cafe:0 cafe:22 V275 V16 V17 cafe:12'),
)
shutil.rmtree('site/img',ignore_errors=True);os.makedirs('site/img');ids={};cr=[];pools={}
def res(t):
    if t[0]=='V' and t[1:].isdigit(): i=V[int(t[1:])];return i,VM[i]
    g,k=t.split(':');i=G[g][int(k)];return i,GM[i]
jobs=[]
for p,(cap,ts) in P.items():
    pools[p]=[]
    for t in ts.split():
        i,m=res(t)
        if i not in ids:
            ids[i]=len(cr)+1;cr.append([re.sub(r'\s+',' ',m['t'])[:80],m['a'][:60],m['l'] or m['u'],cap]);jobs.append((i,ids[i],t))
        pools[p].append(ids[i])
def mk(j):
    im=ImageOps.fit(Image.open(f'oi/im/{j[0]}.jpg').convert('RGB'),(800,600),Image.LANCZOS);im.save(f'site/img/{j[1]}.webp',quality=70,method=4)
with ThreadPoolExecutor(4) as ex: list(ex.map(mk,jobs))
print({(VM.get(i) or GM.get(i))['lic'] for i in ids})
json.dump(cr,open('site/credits.json','w'),ensure_ascii=False,separators=(',',':'));json.dump(pools,open('pools.json','w'))
W=14;sh=Image.new('RGB',(W*140,(len(cr)+W-1)//W*105));d=ImageDraw.Draw(sh)
for i in range(1,len(cr)+1):
    x,y=(i-1)%W*140,(i-1)//W*105;sh.paste(Image.open(f'site/img/{i}.webp').resize((140,105)),(x,y));d.text((x+2,y),str(i)+' '+cr[i-1][3][:0],fill='yellow')
sh.save('oi/final.jpg',quality=85);print(len(cr),sum(os.path.getsize('site/img/'+f) for f in os.listdir('site/img'))/1e6)
