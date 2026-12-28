import re,sys
c=sys.argv[1];src=open('/root/work/base.py').read()
B=dict(nt='109.12,12.15,109.30,12.33',dn='108.13,15.96,108.34,16.15')[c]
O=dict(nt="{'Trung tâm Nha Trang':'Nha Trang','Bắc Nha Trang':'Bắc Nha Trang','Tây Nha Trang':'Tây Nha Trang','Nam Nha Trang':'Nam Nha Trang'}",dn="{'Hải Châu':'Hải Châu,Hòa Cường','Thanh Khê':'Thanh Khê,An Khê','Sơn Trà':'An Hải,Sơn Trà','Ngũ Hành Sơn':'Ngũ Hành Sơn','Cẩm Lệ':'Cẩm Lệ,Hòa Xuân','Liên Chiểu':'Hòa Khánh,Liên Chiểu,Hải Vân'}")[c]
src=re.sub(r"W,S,E,N=.*","W,S,E,N="+B,src);src=re.sub(r"(?m)^old=.*","old="+O,src)
for f in('roads','water','land','div','places'): src=src.replace(f"'{f}.parquet'",f"'/root/work/{c}/{f}.parquet'")
src=src.replace("'site/map.json'",f"'/root/work/site/map-{c}.json'").replace("'site/places.json'",f"'/root/work/site/places-{c}.json'").replace("from match import n","import unicodedata\ndef n(s):\n    s=unicodedata.normalize('NFD',(s or '').lower().replace('đ','d'));s=''.join(c for c in s if not unicodedata.combining(c));return re.sub(r'[^a-z0-9/]+',' ',s).strip()")
open(f'/root/work/base_{c}.py','w').write(src)
