import pyarrow.parquet as pq,struct,sys,re
sys.argv,av=sys.argv[:1],sys.argv
sys.path.insert(0,'/root/work')
import match
from match import n
city=av[1];P=[]
for x in pq.read_table(city+'/places.parquet',columns=['taxonomy','geometry','addresses','names','confidence','operating_status']).to_pylist():
    h=(x['taxonomy'] or {}).get('hierarchy') or []
    lon,lat=struct.unpack('<dd',x['geometry'][5:21]);a=((x['addresses'] or [{}])[0].get('freeform') or '')
    P.append((n(x['names']['primary']).split(),n(a),x['names']['primary'],a,x['confidence'],lat,lon,'food_and_drink' in h,x['operating_status']))
for l in open(av[2]):
    nm,ad=(l.strip().split('|')+[''])[:2]
    if not nm: continue
    T=n(nm).split();na=n(ad);c=[]
    for p in P:
        hit=sum(t in p[0] for t in T)/len(T);am=bool(na and (' '+na+' ') in (' '+p[1]+' '))
        s=hit*2+1.6*am+p[4]*.5-abs(len(p[0])-len(T))*.06+.3*p[7]
        if hit>=.5 or am: c.append((s,p))
    c.sort(key=lambda z:-z[0]);print('##',nm,'|',ad)
    for s,p in c[:2]: print(f'  {s:.1f} {p[2][:45]} | {p[3][:50]} | {p[4]:.2f} {p[5]:.6f},{p[6]:.6f}{"" if p[7] else " nf"}{"" if p[8] in(None,"open") else p[8]}')
