import pyarrow.parquet as pq,json,struct,collections as C,re
from shapely import wkb,box,Point
from shapely.ops import linemerge,unary_union
from shapely.strtree import STRtree
import unicodedata
def n(s):
    s=unicodedata.normalize('NFD',(s or '').lower().replace('đ','d'));s=''.join(c for c in s if not unicodedata.combining(c));return re.sub(r'[^a-z0-9/]+',' ',s).strip()
W,S,E,N=105.77,20.965,105.90,21.085
bb=box(W,S,E,N)
def enc(cs):
    o=[];px=py=0
    for x,y in cs:
        a,b=round((x-106)*1e5),round((y-10)*1e5)
        if o and a==px and b==py: continue
        o+=[a-px,b-py];px,py=a,b
    return o
nm=lambda x:(x['names'] or {}).get('primary') or ''
# roads
G=C.defaultdict(list)
K={'motorway':0,'trunk':0,'primary':1,'secondary':2,'tertiary':3,'residential':4,'unclassified':4,'living_street':4,'pedestrian':4}
for x in pq.read_table('/root/work/hn/roads.parquet').to_pylist():
    if x['class'] in K: G[K[x['class']],nm(x)].append(wkb.loads(x['geometry']))
R=[]
for (k,name),gs in G.items():
    g=unary_union(gs).intersection(bb); g=linemerge(g) if g.geom_type=='MultiLineString' else g
    g=g.simplify(0.00004 if k<4 else .00006)
    ls=[enc(l.coords) for l in getattr(g,'geoms',[g]) if l.geom_type=='LineString' and not l.is_empty and (name or k<4 or l.length>.0006)]
    ls=[l for l in ls if len(l)>=4]
    if ls:
        if not name:
            for i in range(0,len(ls),400): R.append([k,'',ls[i:i+400]])
        else: R.append([k,name,ls])
def polys(f,pred,tol,amin):
    o=[]
    for x in pq.read_table(f).to_pylist():
        if not pred(x): continue
        g=wkb.loads(x['geometry'])
        if 'olygon' not in g.geom_type: continue
        g=g.buffer(0).intersection(bb).simplify(tol)
        for p in getattr(g,'geoms',[g]):
            if p.geom_type=='Polygon' and p.area>amin: o.append([nm(x),[enc(r.coords) for r in [p.exterior,*p.interiors]]])
    return o
wa=polys('/root/work/hn/water.parquet',lambda x:True,.00004,4e-8)
pk=polys('/root/work/hn/land.parquet',lambda x:x['class'] in('park','garden','zoo','golf_course'),.00004,1e-7)
D=[];seen=set()
for x in pq.read_table('/root/work/hn/div.parquet').to_pylist():
    m=nm(x)
    if x['subtype']=='locality' and re.match('Phường|Xã',m) and m not in seen:
        seen.add(m);D.append((m,wkb.loads(x['geometry'])))
old={'Hoàn Kiếm': 'Hoàn Kiếm,Cửa Nam,Hồng Hà', 'Ba Đình': 'Ba Đình,Ngọc Hà,Giảng Võ', 'Tây Hồ': 'Tây Hồ,Phú Thượng', 'Hai Bà Trưng': 'Hai Bà Trưng,Vĩnh Tuy,Bạch Mai', 'Đống Đa': 'Đống Đa,Kim Liên,Văn Miếu - Quốc Tử Giám,Láng,Ô Chợ Dừa', 'Cầu Giấy': 'Cầu Giấy,Nghĩa Đô,Yên Hòa', 'Thanh Xuân': 'Thanh Xuân,Khương Đình,Phương Liệt', 'Long Biên': 'Long Biên,Bồ Đề,Việt Hưng,Phúc Lợi', 'Hoàng Mai': 'Lĩnh Nam,Hoàng Mai,Vĩnh Hưng,Tương Mai,Định Công,Hoàng Liệt,Yên Sở', 'Từ Liêm': 'Từ Liêm,Tây Mỗ,Đại Mỗ,Phú Diễn,Xuân Đỉnh,Đông Ngạc,Xuân Phương,Tây Tựu,Thượng Cát', 'Hà Đông': 'Hà Đông,Dương Nội,Kiến Hưng,Phú Lương,Yên Nghĩa'}
O={w:q for q,ws in old.items() for w in ws.split(',')}
short=lambda m:re.sub('^(Phường|Xã) ','',m)
tree=STRtree([g for _,g in D])
def ward(lng,lat):
    p=Point(lng,lat)
    for i in tree.query(p):
        if D[i][1].contains(p): w=short(D[i][0]); return w,O.get(w,'Khu vực khác')
    return '','Khu vực khác'
bd=[]
for m,g in D:
    h=g.intersection(bb)
    if h.is_empty: continue
    c=g.representative_point()
    bd.append([short(m),[enc(p.exterior.coords) for p in getattr(h.simplify(.0001),'geoms',[h.simplify(.0001)]) if p.geom_type=='Polygon'],[round(c.x,5),round(c.y,5)],O.get(short(m),'')])
if __name__=='__main__':
    print({m for m,_ in D if short(m) in O}.__len__(),set(O)-{short(m) for m,_ in D})
    json.dump({'roads':R,'water':wa,'parks':pk,'wards':bd},open('/root/work/site/map-hn.json','w'),ensure_ascii=False,separators=(',',':'))
    from collections import Counter
    A=[];seen=set()
    rows=[x for x in pq.read_table('/root/work/hn/places.parquet').to_pylist() if 'food_and_drink' in ((x.get('taxonomy')or{}).get('hierarchy')or[]) and x['confidence']>=.8]
    rows.sort(key=lambda x:-x['confidence'])
    for x in rows:
        lon,lat=struct.unpack('<dd',x['geometry'][5:21]); m=x['names']['primary'].strip()
        if not(W<lon<E and S<lat<N) or len(m)<3 or len(m)>70: continue
        k=(n(m),round(lon,3),round(lat,3))
        if k in seen: continue
        seen.add(k)
        b=x['basic_category'];t='c' if b in('coffee_shop','cafe','non_alcoholic_beverage_venue','smoothie_juice_bar') else 'b' if b in('bar','lounge','brewery','winery','alcoholic_beverage_venue') else 'r'
        w,q=ward(lon,lat)
        a=((x['addresses']or[{}])[0].get('freeform')or'').strip()[:70]
        A.append([m,a,w,q,round(lat,5),round(lon,5),t])
    ws=sorted({(a[2],a[3]) for a in A});ix={w:i for i,w in enumerate(ws)}
    json.dump({'w':ws,'p':[[a[0],a[1],ix[a[2],a[3]],a[4],a[5],a[6]] for a in A]},open('/root/work/site/places-hn.json','w'),ensure_ascii=False,separators=(',',':'))
    print(len(A),Counter(a[6] for a in A),len(R),len(wa),len(pk),len(bd))
