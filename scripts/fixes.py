import re
# Bổ sung sau khi rà lại từng quán (28/12/2026). id: (giờ, nguồn, thêm)
MH='https://guide.michelin.com/kr/ko/ho-chi-minh/ho-chi-minh_2978179/restaurant/'
MN='https://guide.michelin.com/kr/ko/ha-noi/ha-noi_2974158/restaurant/'
MD='https://guide.michelin.com/kr/ko/da-nang-region/da-nang_2984390/restaurant/'
W='https://wanderlog.com/place/details/';V='https://mia.vn/cam-nang-du-lich/'
FU=['Funliday','https://www.funliday.com/posts/danang-michelin/']
def s(u): return ['Michelin Guide' if 'michelin' in u else 'Wanderlog' if 'wanderlog' in u else 'MIA.vn' if 'mia.vn' in u else 'Laptop Friendly Cafe' if 'laptopf' in u else 'Saigon Hot Takes' if 'hottakes' in u else 'Foodle' if 'foodle' in u else '?',u]
H={}
def a(id,h,*u,**k): H[id]=dict(hours=h,src=[x if isinstance(x,list) else s(x) for x in u],**k)
g='g-'
a(g+'pho-minh','06:30-10:30',MH+'pho-minh')
a(g+'pho-phuong','T2 05:30-14:00,T3-CN 05:30-20:30',MH+'pho-phuong')
a(g+'the-vintage-emporium-da-kao','CN 07:00-21:00,T2 07:00-18:00,T3-T6 07:00-21:00,T7 07:00-18:00',W+'410079/the-vintage-emporium-a-kao')
a(g+'la-lola','10:30-23:00','https://foodle.pro/restaurants/ho-chi-minh-city/la-lola-saigon',MH+'la-lola')
a(g+'little-hanoi-egg-coffee','07:00-21:30',W+'1082374/little-hanoi-egg-coffee-yersin')
a(g+'pho-huong-binh','06:30-21:00',MH+'pho-huong-binh')
a(g+'pho-mien-ga-ky-dong','05:30-22:30',MH+'pho-mien-ga-ky-%C4%91ong',addr='14/5 Bis Kỳ Đồng')
a(g+'dabao-concept-co-do','',V+'da-bao-concept-co-gi-19884',priceText='40.000-105.000đ')
a(g+'bonjour-cafe-the-art','T2-T6 07:00-22:00,T7-CN 07:00-22:30',W+'4118325/bonjour-cafe-the-art',V+'bonjour-cafe-the-art-21645',priceText='30.000-50.000đ')
a(g+'the-deck-saigon','08:00-24:00',W+'1082289/the-deck-saigon')
a(g+'noong-oi','',V+'tiem-ca-phe-noong-oi-sai-gon-21325',priceText='40.000-80.000đ')
a(g+'pho-chao','06:30-21:00',MH+'pho-chao')
a(g+'vi-que-kitchen','09:00-22:30',V+'vi-que-kitchen-tphcm-16064',award='')
a(g+'xoi-ga-number-one','06:30-20:30',MH+'xoi-ga-number-one')
a(g+'pho-hung','06:00-01:00',MH+'pho-hung')
a(g+'la-viet-coffee-hai-ba-trung','07:00-22:00','https://laptopfriendlycafe.com/cafes/ho-chi-minh-city/la-viet-coffee-saigon-hai-ba-trung')
a(g+'oc-dao','11:00-22:15',MH+'oc-%C4%91ao')
a(g+'cafe-slow','T3-CN 07:00-19:00',V+'ghe-cafe-slow-sai-gon-13171',priceText='50.000-80.000đ')
a(g+'co-lieng','09:30-21:30',MH+'co-lieng')
a(g+'the-hummingbird','08:00-19:00',W+'2335412/the-hummingbird-caf--roastery',V+'hummingbird-cafe-saigon-17312')
a(g+'bep-nguoi-hoi-an','09:00-15:00,16:00-21:00',MH+'bep-nguoi-hoi-an',addr='22 Trần Quốc Toản')
a(g+'pho-bo-phu-gia','06:00-11:00,17:00-21:00',MH+'pho-bo-phu-gia')
a(g+'quan-an-ngu-binh','15:00-20:00',MH+'quan-an-ngu-binh')
a(g+'mew-in-saigon','08:00-17:00','https://saigonhottakes.substack.com/p/cafes-for-coffee-nerds')
a(g+'small-espresso-bar','08:00-16:00','https://saigonhottakes.substack.com/p/cafes-for-coffee-nerds')
a(g+'bun-thit-nuong-hoang-van','07:00-20:30',MH+'bun-thit-nuong-hoang-van')
a(g+'tales-by-chapter','T4-T2 19:00-23:00',MH+'tales-by-chapter')
a(g+'grandmum-cafe','T2 10:00-17:00,T3 10:00-16:00,T4-T6 10:00-17:00,T7-CN 08:30-17:00',W+'4783915/grandmum-cafe')
a(g+'the-monkey-gallery-dining','T5-T3 17:30-20:45,T7-CN 11:30-13:30',MH+'the-monkey-gallery-dining')
a(g+'sono','T3-CN 17:00-23:00',MH+'sono')
a(g+'la-villa','T3-CN 18:00-21:00,T5-CN 11:45-13:00',MH+'la-villa-1201811')
a(g+'banh-mi-huynh-hoa','06:00-22:00',V+'banh-mi-huynh-hoa-20296',priceText='38.000-78.000đ')
a(g+'upstairs','T6-T3 18:00-23:00,CN-T2 12:00-15:00',MH+'upstairs')
h=g+'hn-'
a(h+'gia','T3-T7 18:00-21:00,T6-T7 11:30-13:30',MN+'gia-1202148')
a(h+'hibana-by-koki','T3-T7 11:30-13:30,18:00-22:00',MN+'hibana-by-koki')
a(h+'tam-vi','11:00-14:30',MN+'tam-vi')
a(h+'onvit','T2-T7 11:45-12:30,18:00-20:30',MN+'onvit')
a(h+'pho-tien','06:00-13:00',MN+'pho-tien')
a(h+'la-badiane','T2-T7 11:30-13:30,18:00-21:30',MN+'la-badiane-1202147')
d=g+'dn-'
for i,t,u in [('nen-danang','17:30-20:45,T2 10:30-14:00,T4 10:30-14:00,T6 10:30-14:00','nen-danang'),('bun-mam-ba-dong','06:00-19:00','ba-%C4%91ong'),('ba-vui','04:00-21:00','ba-vui'),
('banh-beo-banh-dap','16:00-20:00','banh-beo-banh-%C4%91ap'),('banh-xeo-76','T5-T2 10:00-21:00','banh-xeo-76'),('banh-xeo-tom-nhay-co-ba','09:00-21:00','banh-xeo-tom-nhay-co-ba'),
('bun-bo-hue-ba-thuong','06:00-10:00','bun-bo-hue-ba-thuong'),('bun-cha-ca-109','06:00-22:00','bun-cha-ca-109'),('bun-cha-ca-hon','06:00-21:00','bun-cha-ca-hon'),('co-chu-nho','10:00-23:00','co-chu-nho'),
('indian-aroma','T5-T3 11:30-23:30,T4 11:30-21:30','indian-aroma-restaurant'),('nam-hien','09:30-22:15','nam-hien-phan-thanh-street'),('quan-chay-ngoc-chi','09:00-21:00','ngoc-chi'),
('phu-hong','T3-CN 10:30-14:00,16:00-21:30','phu-hong'),('que-xua','06:00-22:30','que-xua'),('rang','11:30-15:00,17:30-22:30','rang'),('shamballa','10:00-22:00','shamballa'),('thia-go','10:00-22:00','thia-go%C2%A0'),
('an-thoi','10:30-21:30','an-thoi'),('banh-canh-yen','06:00-22:00','banh-canh-yen'),('banh-xeo-ba-duong','09:30-21:30','banh-xeo-ba-duong'),('be-man','09:00-24:00','be-man'),('bep-cuon','10:30-21:00','bep-cuon'),
('bep-hen','10:00-15:00','bep-hen'),('bun-bo-ba-dieu','13:00-20:00','ba-dieu-tran-tong-street'),('com-ga-lan','09:00-20:30','com-ga-lan'),('banh-trang-kep-di-hoa','T2-T7 14:00-21:30','di-hoa-hoa-cuong'),
('madame-lan','06:30-21:30','madame-lan'),('mi-quang-1a','06:00-21:00','mi-quang-1a'),('my-quang-co-sau','06:30-22:00','my-quang-co-sau'),('moc-quan-seafood','10:30-22:30','moc'),('my-hanh-seafood','09:00-23:00','my-hanh-seafood'),
('hai-san-nam-danh','10:00-22:30','nam-%C4%91anh'),('nu-do-kitchen','T2-T7 09:00-16:00','nu-%C4%91o-kitchen'),('olivia-s-prime','11:00-22:00','olivia-s-prime'),('si-dining','17:30-21:30','si-dining'),('the-temptation','T3-CN 11:00-14:00,18:00-22:00','the-temptation')]: a(d+i,t,MD+u)
H[d+'bun-mam-ba-dong']['addr']='145 Huỳnh Thúc Kháng'
a(d+'bun-bo-ba-roi','06:00-21:00',FU); a(d+'le-comptoir','17:00-21:00',FU); a(d+'luk-lak','07:00-22:30',FU)
a(d+'gozar-coffee-kitchen','06:30-22:00',W+'3254558/gozar-coffee',addr='107 Hoàng Kế Viêm')
a(h+'xofa-cafe-bistro','00:00-24:00',V+'xofa-cafe-noi-tru-chan-am-ap-moi-khi-dem-ve-12170',priceText='49.000-79.000đ')
Q=V+'quan-cafe-dep-o-da-nang-12784'
a(d+'trinh-ca-phe','',Q,priceText='35.000-47.000đ');a(d+'wonderlust','',Q,priceText='35.000-65.000đ')
T5=g+'nt-'
a(g+'nom-dining','T3-CN 17:00-23:00',['Trvlogue','https://www.trvlogue.com/en/nom-dining-ho-chi-minh-review'],priceText='3.280.000đ/người, chưa thuế phí')
a(h+'blackbird-coffee','07:00-21:00',V+'blackbird-coffee-ha-noi-21454',priceText='35.000-85.000đ')
a(h+'lamai-garden','T2-T6 18:30-23:00',['TableCheck','https://www.tablecheck.com/lamai-garden-vietnam/reserve'])
a(h+'press-club','07:00-23:00',W+'1077471')
a(d+'cong-ca-phe-bach-dang','07:00-23:30',V+'cung-cong-cafe-cn-da-nang-tim-hieu-ve-mot-ha-noi-xua-cu-1841',priceText='20.000-60.000đ')
a(d+'trinh-ca-phe','06:30-01:30',Q,['Danang Fantasticity','https://danangfantasticity.com/coffee-shop/trinh-cafe-25-pham-hong-thai-street'],priceText='35.000-47.000đ')
a(T5+'banh-beo-be-tu','12:00-21:00',['VinWonders','https://vinwonders.com/vi/wonderpedia/news/banh-beo-nha-trang/'],priceText='10.000-22.000đ')
a(T5+'bo-de-sao','06:30-20:00',['Spinach','https://spinach.guide/venues/am-thuc-chay-bo-e-sao-190759/'])
a(g+'every-half-tu-xuong','T2 07:00-21:00,T3-CN 07:00-21:30',W+'4916541/every-half-coffee-roasters-tu-xuong')
a(d+'bun-cha-ca-ba-hoa','06:00-21:00',W+'1279384/b%C3%BAn-ch%E1%BA%A3-c%C3%A1-b%C3%A0-hoa')
a(d+'son-tra-marina','07:30-21:00',W+'4309605/s%C6%A1n-tr%C3%A0-marina')
a(h+'refined','09:00-19:00',W+'6704599/refined-specialty-coffee-no-concept')
a(T5+'sam-lor-thai','11:00-21:30',W+'1392206/sam-lor-thai-restaurant-nha-trang')
a(T5+'nguyen-loan','05:00-22:00',W+'4386825/fish-noodle-soup-nguyen-loan')
def apply(A):
    B={x['id']:x for x in A}
    for i,f in H.items():
        x=B[i]
        for k in ('hours','priceText','addr','award','lat','lng','ward','area'):
            if k in f and (f[k] or k=='award'): x[k]=f[k]
        x['src']=x['src']+[q for q in f['src'] if q[1] not in {z[1] for z in x['src']}]
# Quán người dùng nhắc tới, thêm sau cùng để ảnh của quán cũ không đổi
EXTRA=[
dict(id='g-the-running-bean',name='The Running Bean',kind='c',cuisine='Cafe và brunch',addr='115 Hồ Tùng Mậu',ward='Sài Gòn',area='Quận 1',lat=10.772886,lng=106.703302,price=2,priceText='',hours='07:30-22:00',use=['banbe','khach'],style=['hiendai'],note='Cà phê và brunch ở trung tâm. Có thêm chi nhánh ở Mạc Thị Bưởi.',award='',src=[['Funliday','https://www.funliday.com/pois/27772937'],['Toplist','https://toplist.vn/top-list/quan-ca-phe-co-menu-brunch-sang-chanh-tai-sai-gon-40656.htm']],city='hcm',img=[164,127,167]),
dict(id='g-hn-the-running-bean',city='hn',name='The Running Bean',kind='c',cuisine='Cafe và brunch',addr='13 Ngô Thì Nhậm',ward='',area='',lat=21.017641,lng=105.853053,price=2,priceText='',hours='08:00-22:00',use=['banbe','khach'],style=['hoaico'],note='Brunch và cà phê trong nhà kiểu biệt thự Pháp.',award='',src=[['Trvlogue','https://www.trvlogue.com/en/hanoi-the-running-bean-brunch']],img=[164,127,167])]
# Google ghi đã đóng cửa hẳn (xem qua Wanderlog, bản lưu 11-12/2026)
CLOSED={'g-okkio-caffe-le-loi','g-dn-ikigai-garden-cafe','g-nt-lanterns','g-nt-rainforest'}
def feedback(A):
    B={x['id']:x for x in A};u=''
    for l in open('/root/work/feedback.txt',encoding='utf8'):
        l=l.strip()
        if l.startswith('@'): u=l[1:]
        elif l:
            i,r,n,t=l.split('|')
            if i in B: a=re.split(r'(?<=\.) ',t,maxsplit=1);B[i]['fb']=[float(r),int(n),a[0],a[1] if len(a)>1 else '',u]
    if 'g-nt-costa-seafood' in B: B['g-nt-costa-seafood']['note']+=' Google đang ghi tạm đóng cửa, nên gọi trước.'
    if 'g-nt-yen-s-restaurant' in B: B['g-nt-yen-s-restaurant']['note']+=' Google đang ghi tạm đóng cửa, nên gọi trước.'
    for i in ('g-hn-hanoi-roastery','g-nt-gu-coffee-more'):
        if i in B: B[i]['note']+=' Google đang ghi tạm đóng cửa, nên gọi trước.'
    if 'g-nt-banh-xeo-chao' in B: B['g-nt-banh-xeo-chao']['note']+=' Google đang ghi địa chỉ 101 Trần Nhật Duật, nên xem bản đồ trước khi đi.'
    for i,t in {'g-nt-nem-nuong-ngoc-tien':' Có một trang ít đánh giá trên Google ghi đã đóng cửa, nên gọi trước.','g-nt-banh-can-51':' Google đang ghi địa chỉ mới ở 9 Thái Nguyên, nên xem bản đồ trước khi đi.','g-hn-bun-dau-hang-khay':' Có nhận xét trên Google nói quán đã dời đi, nên hỏi trước.'}.items():
        if i in B: B[i]['note']+=t
    A[:]=[x for x in A if x['id'] not in CLOSED]
