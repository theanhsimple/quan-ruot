import pyarrow.parquet as pq,unicodedata,re,struct,sys,json
def n(s):
    s=unicodedata.normalize('NFD',(s or '').lower().replace('đ','d'));s=''.join(c for c in s if not unicodedata.combining(c));return re.sub(r'[^a-z0-9/]+',' ',s).strip()
P=[]
for x in pq.read_table('places.parquet').to_pylist():
    h=(x.get('taxonomy') or {}).get('hierarchy') or []
    if 'food_and_drink' not in h and 'lodging' not in h: continue
    lon,lat=struct.unpack('<dd',x['geometry'][5:21]) if x['geometry'][0]==1 else struct.unpack('>dd',x['geometry'][5:21])
    a=((x['addresses'] or [{}])[0].get('freeform') or '')
    P.append((n(x['names']['primary']),n(a),x['names']['primary'],a,x['confidence'],round(lat,6),round(lon,6),x['id']))
if __name__=='__main__':
    for l in open(sys.argv[1]):
        l=l.strip()
        if not l: continue
        nm,ad=(l.split('|')+[''])[:2];nn=n(nm);na=n(ad)
        T=[t for t in nn.split()]
        c=[]
        for p in P:
            hit=sum(t in p[0].split() for t in T)/len(T)
            s=hit*2+(1.6 if na and re.search(r'(^| )'+re.escape(na)+r'( |$)',p[1]) else 0)+p[4]*.5-(abs(len(p[0])-len(nn))*.01)
            if hit>=.6 or (hit>=.3 and s>2): c.append((s,p))
        c.sort(reverse=True,key=lambda z:z[0])
        print('##',l)
        for s,p in c[:3]: print(f'   {s:.2f} {p[2]} | {p[3]} | {p[4]:.2f} {p[5]},{p[6]}')
