import json,re,sys,importlib.util
def load(p):
    s=importlib.util.spec_from_file_location(p,f'/root/work/{p}.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
sys.path.insert(0,'/root/work')
SRC={'dn':{'1':['Michelin Guide','https://guide.michelin.com/kr/ko/da-nang-region/da-nang_2984390/restaurant/quan-nhan'],'2':['Michelin Guide','https://guide.michelin.com/kr/ko/da-nang-region/da-nang_2984390/restaurant/le-gia-khang-ngu-hanh-son'],'A':['Cổng du lịch Đà Nẵng','https://danangfantasticity.com/en/news/complete-guide-to-michelin-recognized-restaurants-in-da-nang-2026'],'D':['Visit Da Nang','https://visitdanang.org/michelin-star-restaurants-in-da-nang/'],'C':['VinWonders','https://vinwonders.com/vi/bai-viet-du-lich/quan-cafe-dep-o-da-nang/'],'O':['Nomado','https://www.nomadotravel.app/vi/guides/da-nang-coffee-guide'],'H':['Da Nang Hotel Guide','https://www.dananghotelguide.com/best-cafes-da-nang.html'],'R':['Roavara','https://roavara.com/best-cafes-in-da-nang/']},
'nt':{'S':['Sen Spa Nha Trang','https://senspanhatrang.com/en/dinner-in-nha-trang/'],'B':['BestPrice Travel','https://www.bestpricetravel.com/travel-guide/best-restaurants-in-nha-trang-113.html'],'Y':['Seayou Travel','https://seayoutravel.vn/en/nha-trang-restaurant-vietnam/'],'L':['Alma Resort','https://www.alma-resort.com/best-restaurants-in-nha-trang/'],'W':['VinWonders','https://vinwonders.com/vi/wonderpedia/news/top-21-dia-diem-an-uong-nha-trang-ngon-nuc-tieng-gan-xa/'],'K':['VietnamSpot','https://vietnamspot.ru/en/blog/nha-trang-cafes'],'P':['Vinpearl','https://vinpearl.com/vi/diem-danh-14-quan-cafe-dep-o-nha-trang-hut-khach-nhat'],'Q':['Toplist','https://toplist.vn/top-list/cafe-yen-tinh-dep-nhat-nha-trang-32074.htm']},
'hn':{'M':['Michelin Guide 2026','https://guide.michelin.com/en/article/michelin-guide-ceremony/michelin-guide-vietnam-2026'],'G':['CityGuide','https://cityguide.vn/en/hanoi/article/michelin-starred-restaurants-in-hanoi-the-complete-2026-guide-1a680ba2-2bc7-4d67-96db-c75f35bf6e6a'],'T':['Vietnam Trip Notes','https://vietnamtripnotes.com/blog/hanoi-michelin-starred/'],'N':['VietNamNet','https://vietnamnet.vn/5-quan-pho-ga-michelin-o-ha-noi-co-noi-bi-che-dat-van-dong-kin-khach-2528394.html'],'E':['VnExpress','https://e.vnexpress.net/news/travel/food-recipes/weekend-guide-to-hanoi-s-michelin-pho-eateries-5084977.html'],'W':['VinWonders','https://vinwonders.com/vi/bai-viet-du-lich/quan-an-ngon-ha-noi/'],'P':['Vinpearl','https://vinpearl.com/vi/quan-an-ngon-ha-noi'],'B':['BUTL','https://butl.vn/nha-hang-michelin-o-ha-noi/'],'O':['Michelin Guide Hà Nội','https://guide.michelin.com/kr/ko/ha-noi/restaurants'],'F':['Flavors of Hanoi','https://flavorsofhanoi.com/?p=9041'],'I':['Michelin Guide','https://guide.michelin.com/en/ha-noi/ha-noi_2974158/restaurant/1946-cua-bac'],'R':['VinWonders','https://vinwonders.com/vi/wonderpedia/news/cafe-trung-ha-noi/'],'V':['VinWonders','https://vinwonders.com/vi/bai-viet-du-lich/quan-cafe-view-dep-ha-noi/'],'Y':['VinWonders','https://vinwonders.com/vi/bai-viet-du-lich/quan-cafe-yen-tinh-o-ha-noi/'],'L':['Vinpearl','https://vinpearl.com/vi/quan-cafe-lam-viec-o-ha-noi'],'S':['VietnamSpot','https://vietnamspot.ru/en/blog/hanoi-cafes'],'X':['VnExpress','https://e.vnexpress.net/photo/places/from-filter-to-pour-over-7-of-hanois-best-cafes-5063845.html'],'K':['Vietcetera','https://vietcetera.com/vn/5-quan-cafe-o-ha-noi-de-deep-work-mua-he-nay']}}
A=json.load(open('picks-hcm.json'))
A=[x for x in A if x.get('city','hcm')=='hcm' and x['id']!='g-the-running-bean']
for x in A: x['city']='hcm'
for c,sf in(('dn','dn'),('nt','nt'),('hn','hn'),('dn','dn2')):
    b=load('base_'+c);o=[]
    for l in open(f'seed-{sf}.txt'):
        f=l.rstrip('\n').split('|');la,ln=map(float,f[4].split(','));w,q=b.ward(ln,la)
        o.append(dict(id=f'g-{c}-'+re.sub('[^a-z0-9]+','-',b.n(f[0])).strip('-'),city=c,name=f[0],kind=f[1],cuisine=f[2],addr=f[3],ward=w,area=q,lat=la,lng=ln,price=int(f[5]),priceText=f[6],hours=f[7],use=[x for x in f[8].split(',') if x],style=[x for x in f[9].split(',') if x],note=f[10],award=f[11],src=[SRC[c][k] for k in f[12]]))
    r=[x for x in o if x['kind']=='r'];k=[x for x in o if x['kind']=='c']
    while r or k:
        if k:A.append(k.pop(0))
        if r:A.append(r.pop(0))
        if len(r)>2*len(k) and r:A.append(r.pop(0))
P=json.load(open('pools.json'))
R=[('Bún chả$','nem'),('teppan|Hàn và','fine'),('Chả cá','haisan'),('Bánh đúc','banhcuon'),('Bánh tôm','banhxeo'),('Miến','bun'),('Bánh mì','banhmi'),('Bánh cuốn|Bánh bèo|Bánh miền|Bánh tráng','banhcuon'),('Bánh xèo|Bánh căn','banhxeo'),('Bún bò','bunbo'),('thịt nướng','nuong'),('Nem|lá lốt','nem'),('cuốn','cuon'),('miến gà|^Phở','pho'),('Bò kho','bokho'),('Hủ tiếu','hutieu'),('Cơm gà|gà$|Xôi','comga'),('Cơm tấm','comtam'),('Cháo','chao'),('^Ốc','oc'),('Hải sản','haisan'),('^Bún|Mì|Bánh canh','bun'),('chay|^Chay','chay'),('Pizza','pizza'),('Ấn','an'),('Thái','thai'),('Quảng Đông','dimsum'),('Bò nướng|Nướng củi|Bia|^Âu Mỹ','steak'),('Pháp|Sáng tạo|Địa Trung|Ý|Âu|Latin','fine'),('đương đại','fine'),('','viet')]
C=[('trứng','trung'),('truyền thống|Phin|vợt|Bạc xỉu|hoài cổ|đường tàu|bơ|ven hồ','phin'),('dừa|sân vườn|Trà|ngắm biển|rừng','da'),('brunch|Brunch|bữa sáng|nhà hàng','brunch'),('bánh|Bánh|Chocolate|sách|biệt thự','banh'),('nhạc|cocktail|sân thượng|trên đồi|piano','quan'),('','latte')]
n={}
for x in A:
    p=next(v for k,v in (C if x['kind']=='c' else R) if re.search(k,x['cuisine']))
    k=n[p]=n.get(p,-1)+1;L=P[p]
    if x['kind']=='c':
        extra=P['latte'] if p!='latte' else P['phin']+P['da']; x['img']=[L[k%len(L)],extra[(k*3+1)%len(extra)],P['quan'][k%len(P['quan'])]]
    else: x['img']=[L[(k+j)%len(L)] for j in range(min(3,len(L)))]
    if x['city']=='hn' and k>=len(L)>0 and len(L)<6 and len(x['img'])>1: x['img']=x['img'][k//len(L)%len(x['img']):]+x['img'][:k//len(L)%len(x['img'])]
    x['img']=list(dict.fromkeys(x['img']))
assert len({x['id'] for x in A})==len(A)
import fixes;fixes.apply(A)
for x in fixes.EXTRA:
    if not x['ward']: x['ward'],x['area']=load('base_'+x['city']).ward(x['lng'],x['lat'])
    A.append(x)
fixes.feedback(A)
json.dump(A,open('site/picks.json','w'),ensure_ascii=False,indent=0)
from collections import Counter
print(len(A),Counter((x['city'],x['kind']) for x in A),Counter((x['city'],x['area']) for x in A if x['city']!='hcm'),n)
for x in A:
    if x['city']=='': print(x['name'],x['ward'],sep=':',end='; ')
