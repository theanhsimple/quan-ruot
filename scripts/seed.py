import json,re
from base import ward
SRC={'M':['Miss Saigon Tours','https://misssaigontours.com/michelin-guide-ho-chi-minh-city/'],'E':['The Viet Media','https://en.thevietmedia.net/vietnam-michelin-guide/'],'G':['Saigon Go Where','https://saigongowhere.com/en/what-to-eat-ho-chi-minh-city/'],'W':['VietnamTour','https://vietnamtour.in/coffee-shops-in-ho-chi-minh-city/'],'T':['Thông Tin Địa Điểm','https://thongtindiadiem.com/top-10-quan-ca-phe-dep-nhat-tp-hcm-de-song-ao-cuoi-tuan/'],'N':['Nhân Víp Coffee','https://nhanvipcoffee.com.vn/quan-ca-phe-lam-viec/'],'P':['MyPL','https://hochiminh-vi.mypl.net/article/saigon-food-guide-vi/111527'],'F':['Saucefish','https://saucefish.com/7-best-specialty-cafe-ho-chi-minh-saigon-coffee/'],'B':['Brew Atlas','https://brewatlas.co/ho-chi-minh-city/district-3'],'V':['Vietnam Gift','https://vietnam-gift.com/en/travel-guide/hcm-vietnamese-restaurants/'],'v':['Vietnam Gift','https://vietnam-gift.com/en/travel-guide/hcm-michelin-restaurants/']}
VN={'Ănăn Saigon','Bếp Mẹ Ỉn','Cục Gạch Quán','Nhà Tú','Bò Kho Gánh','Rice Field','Vietnam House','Hoa Túc','Hoi An Sense','Madame Lam','Bếp Cuốn Sài Gòn','Hủ Tiếu Hồng Phát Thảo Điền','A Taste of Saigon Old Market'}
o=[]
from match import n
for l in open('seed.txt'):
    f=l.rstrip('\n').split('|');assert len(f)==13,(len(f),l)
    la,ln=map(float,f[4].split(','));w,q=ward(ln,la)
    s=[SRC['v' if c=='V' and f[0] not in VN else c] for c in f[12]]
    o.append(dict(id='g-'+re.sub('[^a-z0-9]+','-',n(f[0])).strip('-'),name=f[0],kind=f[1],cuisine=f[2],addr=f[3],ward=w,area=q,lat=la,lng=ln,price=int(f[5]),priceText=f[6],hours=f[7],use=[x for x in f[8].split(',') if x],style=[x for x in f[9].split(',') if x],note=f[10],award=f[11],src=s))
assert len({x['id'] for x in o})==len(o)
r=[x for x in o if x['kind']=='r'];c=[x for x in o if x['kind']=='c'];r=r[6:]+r[:6];o=[]
while r or c:
    if c:o.append(c.pop(0))
    if r:o.append(r.pop(0))
json.dump(o,open('site/picks.json','w'),ensure_ascii=False,indent=0)
from collections import Counter
print(len(o),Counter(x['kind'] for x in o),Counter(x['area'] for x in o));print([(x['name'],x['ward']) for x in o])
