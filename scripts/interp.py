import pyarrow.parquet as pq,struct,re,sys
sys.path.insert(0,'/root/work')
sys.argv=sys.argv[:1]
from match import n
Q={'dn':[(19,'le quang dao'),(59,'le hong phong'),(113,'nguyen chi thanh'),(83,'phan tu'),(36,'phan tu'),(253,'nguyen hoang'),(43,'tran van tru'),(140,'chau thi vinh te'),(77,'tran quoc toan'),(1,'le duan'),(529,'tran hung dao')],
'nt':[(227,'vo thi sau'),(156,'nguyen thi minh khai'),(133,'thap ba'),(10,'phan chu trinh'),(24,'hai ba trung'),(6,'han thuyen'),(105,'hoang hoa tham'),(46,'hoang hoa tham'),(59,'nguyen thi minh khai'),(27,'le quy don'),(79,'le dai hanh'),(30,'doan tran nghiep'),(72,'nguyen thi minh khai'),(186,'hung vuong'),(68,'to huu'),(14,'le thanh ton'),(52,'cu huan'),(112,'phong chau'),(77,'nguyen binh khiem')]}
for c,qs in Q.items():
    P=[]
    for x in pq.read_table(c+'/places.parquet',columns=['geometry','addresses','confidence']).to_pylist():
        a=n(((x['addresses'] or [{}])[0].get('freeform') or ''));m=re.match(r'(\d+)[a-z]?(?:[ /]\d+[a-z]?)* (?:d |duong )?(.*)',a)
        if m and x['confidence']>.7: P.append((int(m[1]),m[2],*struct.unpack('<dd',x['geometry'][5:21])[::-1]))
    for k,s in qs:
        h=sorted((abs(p[0]-k)+(0 if p[0]%2==k%2 else 3),p) for p in P if p[1].startswith(s))[:5]
        print(c,k,s,[(p[0],round(p[2],5),round(p[3],5)) for _,p in h])
