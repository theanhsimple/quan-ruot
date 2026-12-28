import os,time,sys
import pyarrow.fs as fs, pyarrow.dataset as ds, pyarrow.parquet as pq, pyarrow.compute as pc
kw={}
p=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
if p: kw['proxy_options']=p
try: s=fs.S3FileSystem(anonymous=True,region='us-west-2',tls_ca_file_path=os.path.expanduser('~/.ccr/ca-bundle.crt'),**kw)
except TypeError: s=fs.S3FileSystem(anonymous=True,region='us-west-2',**kw)
R="overturemaps-us-west-2/release/2026-12-16.0/"
f=pc.field
B=dict(hn=(105.74,105.92,20.94,21.12),nt=(109.10,109.32,12.14,12.36),dn=(108.10,108.36,15.94,16.16))[sys.argv[1]]
I=(f("bbox","xmax")>B[0])&(f("bbox","xmin")<B[1])&(f("bbox","ymax")>B[2])&(f("bbox","ymin")<B[3])
def q(n,path,cols,extra=None):
    t=time.time()
    try:
        d=ds.dataset(R+path,filesystem=s,format='parquet')
        if n=='places': print(d.schema.to_string()[:3000])
        cols=[c for c in cols if c in d.schema.names]
        tb=d.to_table(columns=cols,filter=I if extra is None else I&extra)
        pq.write_table(tb,sys.argv[1]+'/'+n+'.parquet');print(n,tb.num_rows,tb.nbytes,round(time.time()-t),flush=True)
    except Exception as e: print(n,'ERR',str(e)[:500],flush=True)
q('places','theme=places/type=place/',['id','names','categories','basic_category','taxonomy','confidence','addresses','phones','websites','socials','operating_status','geometry','brand'])
q('water','theme=base/type=water/',['id','class','subtype','names','geometry'])
q('sea','theme=base/type=water/',['id'],f('subtype')=='ocean')
q('land','theme=base/type=land_use/',['id','class','subtype','names','geometry'],f('class').isin(['park','garden','zoo','golf_course','cemetery','recreation_ground']))
q('roads','theme=transportation/type=segment/',['id','class','names','geometry'],f('subtype')=='road')
