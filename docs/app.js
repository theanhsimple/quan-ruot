{
const $ = id => document.getElementById(id);
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fold = s => String(s ?? '').toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const USE = {lam:'Làm việc', hen:'Hẹn hò', banbe:'Gặp bạn bè', giadinh:'Đi gia đình', khach:'Tiếp khách', nhanh:'Ăn nhanh', chup:'Chụp hình'};
const STYLE = {yen:'Yên tĩnh', hoaico:'Hoài cổ', cay:'Nhiều cây', hiendai:'Hiện đại', view:'Có view đẹp'};
const PRICE = {1:'Bình dân', 2:'Vừa phải', 3:'Khá cao', 4:'Cao cấp'};
const TIME = {early:'Mở trước 7h', late:'Mở sau 22h'};
const KIND = {r:'Nhà hàng, quán ăn', c:'Cafe', b:'Bar'};
const TINT = {lam:2, hen:3, banbe:4, giadinh:5, khach:1, nhanh:4, chup:3, yen:2, hoaico:3, cay:5, hiendai:5, view:2};
const CITY = {
  hcm:{name:'TP.HCM', full:'TP.HCM', f:'', at:[106.6985, 10.7805], z:13.2, box:[[106.5, 10.6], [106.94, 10.98]], in:[106.4, 10.4, 107, 11.1]},
  hn:{name:'Hà Nội', full:'Hà Nội', f:'-hn', at:[105.8480, 21.0300], z:13.6, box:[[105.70, 20.90], [105.97, 21.15]], in:[105.5, 20.7, 106.1, 21.4]},
  dn:{name:'Đà Nẵng', full:'Đà Nẵng', f:'-dn', at:[108.229, 16.0610], z:13, box:[[108.05, 15.9], [108.42, 16.21]], in:[107.9, 15.8, 108.5, 16.3]},
  nt:{name:'Nha Trang', full:'Nha Trang, Khánh Hòa', f:'-nt', at:[109.1905, 12.2430], z:13.8, box:[[109.06, 12.1], [109.36, 12.38]], in:[109, 12, 109.5, 12.5]}};
const I = {pic:'<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.500"/><path d="m5 18 5-5 3 3 2-2 5 4"/>', compass:'<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>', mark:'<path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/>', spark:'<path d="M11 4l1.800 5.200L18 11l-5.200 1.800L11 18l-1.800-5.200L4 11l5.200-1.800zM18.500 4v4M16.500 6h4M19 17v3M17.500 18.500h3"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>', plus:'<path d="M12 5v14M5 12h14"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', pin:'<path d="M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>', down:'<path d="m7 10 5 5 5-5"/>', sliders:'<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3M15 5v4M9 10v4M15 15v4"/>', map:'<path d="m9 4-6 2.500V20l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/>', list:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>', pen:'<path d="M4 20l1-4L16.500 4.500a2 2 0 0 1 3 3L8 19zM13 20h7"/>', check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>', left:'<path d="m14 6-6 6 6 6"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>', nav:'<path d="M20 4 4 11l7 2 2 7z"/>', bowl:'<path d="M3 12h18c-.5 5-4 8-9 8s-8.500-3-9-8zM9 8c-1.500-1.500 1.500-2.500 0-4.500M14 8c-1.500-1.500 1.500-2.500 0-4.500"/>', cup:'<path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.500a2.500 2.500 0 0 1 0 5H16M8 6c-1-1 1-2 0-3M12 6c-1-1 1-2 0-3"/>', glass:'<path d="M5 5h14l-7 8zM12 13v7M8 20h8"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', coin:'<circle cx="12" cy="12" r="9"/><path d="M14.500 9.500c-1-1.500-5-1.500-5 .7 0 2.600 5 1.200 5 3.800 0 2.200-4 2.200-5 .5M12 7v10"/>', leaf:'<path d="M5 19C4 9 11 5 20 5c0 9-4 15-13 14M5 20c2-5 5-8 9-10"/>', quiet:'<path d="M11 5 6.500 9H3v6h3.500L11 19zM16 10l5 5M21 10l-5 5"/>', old:'<rect x="4" y="8" width="16" height="11" rx="2"/><circle cx="9" cy="13.500" r="2"/><path d="M14 12h3M14 15h3M8 8l8-4"/>', build:'<path d="M5 20V8l7-4v16M12 9h7v11M3 20h18M8 10v.01M8 14v.01M15.500 13v.01M15.500 16v.01"/>', eye:'<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.500"/>', award:'<circle cx="12" cy="9" r="5.500"/><path d="m8.500 13.500-1 7 4.500-2.500 4.500 2.500-1-7"/>', ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'};
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.500 2.900 6.200 6.600.8-4.900 4.600 1.300 6.700L12 17.500l-5.900 3.300 1.300-6.700L2.500 9.500l6.600-.8z"/></svg>';
const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`, ic = n => `<i>${svg(n)}</i>`;
document.querySelectorAll('i[data-i]').forEach(e => { e.innerHTML = svg(e.dataset.i); });
const STI = {yen:'quiet', hoaico:'old', cay:'leaf', hiendai:'build', view:'eye'};

let picks = [], credits = [], mine = new Map(), db = null, dbState = 'wait', opens = {};
let map = null, mapReady = false, picking = false, draft = null, toastT = 0, shown = [], limit = 24, screen = 'browse';
const S = {tab:'picks', city:'hcm', view:'list', q:'', kind:'', st:'', who:'', area:'', use:[], price:[], style:[], time:[], stars:[], open:false, award:false, sort:'', sel:null};
let me = 'o', canWrite = true; // 'o' là chủ trang, 'g' là người được mời
const other = () => me === 'o' ? 'g' : 'o';
let extra = null; // quán đang xem lấy từ dữ liệu mở

/* ---------- giờ mở cửa, theo giờ Việt Nam ---------- */
const DAY = {CN:0, T2:1, T3:2, T4:3, T5:4, T6:5, T7:6};
function slots(text) {
  let days = [0,1,2,3,4,5,6]; const out = [];
  for (const part of String(text || '').split(',')) {
    const m = part.trim().match(/^(?:(T[2-7]|CN)(?:\s*[-–]\s*(T[2-7]|CN))?\s+)?(\d{1,2}):([0-5]\d)\s*[-–]\s*(\d{1,2}):([0-5]\d)$/i);
    if (!m || +m[3] > 23 || +m[5] * 60 + +m[6] > 1440) return null; if (m[1]) { m[1] = m[1].toUpperCase(); m[2] = m[2]?.toUpperCase(); }
    if (m[1]) { days = []; let d = DAY[m[1]]; const e = DAY[m[2] || m[1]]; for (let i = 0; i < 7; i++) { days.push(d); if (d === e) break; d = (d + 1) % 7; } }
    const a = +m[3] * 60 + +m[4]; let b = +m[5] * 60 + +m[6]; if (b <= a) b += 1440;
    out.push({days, a, b});
  }
  return out;
}
function isOpen(p) {
  const s = slots(p.hours); if (!p.hours || !s) return null;
  const n = new Date(Date.now() + 7 * 3600e3), d = n.getUTCDay(), t = n.getUTCHours() * 60 + n.getUTCMinutes();
  return s.some(x => (x.days.includes(d) && t >= x.a && t < x.b) || (x.days.includes((d + 6) % 7) && t + 1440 < x.b));
}

/* ---------- dữ liệu ---------- */
const cityOf = p => p.city ?? ((p.lat != null && Object.keys(CITY).find(k => { const b = CITY[k].in; return p.lng > b[0] && p.lng < b[2] && p.lat > b[1] && p.lat < b[3]; })) || (p.lat == null ? 'hcm' : ''));
const all = () => S.tab === 'mine' ? [...mine.keys()].map(find).filter(p => inList(p) && (S.view === 'list' || cityOf(p) === S.city)) : picks.filter(p => p.city === S.city).map(p => mine.has(p.id) ? {...p, ...plain(mine.get(p.id))} : p);
const find = id => { const m = mine.get(id), p = picks.find(x => x.id === id); return m ? {...p, ...(p ? plain(m) : m)} : p || (extra && extra.id === id ? extra : null); };
const dist = p => { const c = map && mapReady ? map.getCenter() : {lng:CITY[S.city].at[0], lat:CITY[S.city].at[1]}; return p.lat == null ? 1e9 : Math.hypot((p.lng - c.lng) * 107, (p.lat - c.lat) * 110.6); };
// điểm và ghi chú tách theo từng người; bản cũ chỉ có một người nên tính là của chủ trang
const rateOf = (p, w) => p.ratings?.[w] ?? (w === 'o' ? p.rating : 0) ?? 0;
const noteOf = (p, w) => p.notes?.[w] ?? (w === 'o' ? p.myNote : '') ?? '';
const score = p => { const a = ['o', 'g'].map(w => rateOf(p, w)).filter(Boolean); return a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 10) / 10 : 0; };
const byOf = p => p.by || 'o';
// mỗi người có playlist riêng trên cùng một quán: saved, at, visits, ratings, notes đều tách theo o và g
const stOf = (p, w) => p.saved?.[w] ?? (w === byOf(p) ? p.status : '') ?? '';
const atOf = (p, w) => p.at?.[w] ?? (w === byOf(p) ? p.savedAt : 0) ?? 0;
const visitOf = (p, w) => p.visits?.[w] ?? (w === byOf(p) ? p.visited : '') ?? '';
const mySt = id => { const m = mine.get(id); return m ? stOf(m, me) : ''; };
const inList = p => S.who === 'them' ? stOf(p, other()) : S.who === 'both' ? stOf(p, me) && stOf(p, other()) : stOf(p, me);
const theirs = p => ({want:'Bạn mình muốn thử', been:'Bạn mình đã đến'})[stOf(p, other())] || '';
const duo = () => me === 'g' || [...mine.values()].some(p => stOf(p, other()));
const hay = p => fold([p.name, p.cuisine, p.addr, p.ward, p.area, p.note, noteOf(p, 'o'), noteOf(p, 'g'), p.dishes].join(' '));
const timeOk = (p, t) => (slots(p.hours) || []).some(x => p.hours && (t === 'early' ? x.a < 420 || x.b - x.a >= 1440 : x.b > 1320));
const some = (list, vals) => !list.length || list.some(v => vals.includes(v));
function filtered() {
  const q = fold(S.q).split(/\s+/).filter(Boolean);
  const a = all().filter(p => (!S.kind || p.kind === S.kind) && (!S.area || p.area === S.area || S.tab === 'mine' && S.view === 'list') && some(S.use, p.use || []) && some(S.price, [String(p.price)]) && some(S.style, p.style || [])
    && (!S.time.length || S.time.some(t => timeOk(p, t))) && (!S.stars.length || p.fb && p.fb[0] >= Math.min(...S.stars)) && (!S.open || isOpen(p)) && (!S.award || p.award) && (S.tab !== 'mine' || (!S.st || stOf(p, S.who === 'them' ? other() : me) === S.st)) && q.every(w => hay(p).includes(w)));
  if (S.sort === 'cheap') a.sort((x, y) => (x.price || 9) - (y.price || 9));
  if (S.sort === 'fb') a.sort((x, y) => (y.fb?.[0] || 0) - (x.fb?.[0] || 0) || (y.fb?.[1] || 0) - (x.fb?.[1] || 0));
  if (S.sort === 'name') a.sort((x, y) => x.name.localeCompare(y.name, 'vi'));
  if (S.sort === 'rate') a.sort((x, y) => score(y) - score(x));
  if (!S.sort && S.tab === 'mine') a.sort((x, y) => atOf(y, S.who === 'them' ? other() : me) - atOf(x, S.who === 'them' ? other() : me));
  return a;
}
const queue = new Map(); // ghi lần lượt cho từng quán
const merge = (a, b) => { const o = {...a}; for (const k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge(a?.[k] || {}, b[k]) : b[k]; return o; };
const blocked = () => dbState === 'wait' ? 'Đang mở danh sách đã lưu, thử lại sau vài giây.' : dbState === 'off' && canWrite ? 'Trang chưa lưu được lúc này. Tải lại trang rồi thử lại.' : !canWrite ? 'Bạn đang ở quyền chỉ xem. Nhờ chủ trang đổi quyền thành Editor để lưu.' : '';
const line = (id, f) => { const job = (queue.get(id) || Promise.resolve()).catch(() => {}).then(f); queue.set(id, job); return job; };
// quán đã có thì chỉ gửi phần thay đổi, để hai người sửa cùng lúc không đè nhau
async function save(id, patch, whole) {
  const {id: _i, _h, ...body} = patch, clean = JSON.parse(JSON.stringify(body)), old = mine.get(id), now = {...(old && !whole ? merge(old, clean) : clean), id};
  mine.set(id, now);
  try { await line(id, () => old && !whole ? db.doc('places/' + id).update(clean) : db.doc('places/' + id).set(clean)); }
  catch (e) { if (mine.get(id) === now) { if (old) mine.set(id, old); else mine.delete(id); } refresh(); toast(e?.code === 'quota_exceeded' ? 'Bộ nhớ đã đầy, chưa lưu được. Xóa bớt quán rồi thử lại.' : 'Chưa lưu được thay đổi. Kiểm tra mạng rồi thử lại.'); throw e; }
}
async function drop(id) {
  const no = blocked(); if (no) return toast(no);
  const old = mine.get(id); if (!old || !stOf(old, me)) return;
  const back = {saved:{[me]:stOf(old, me)}, at:{[me]:atOf(old, me)}, visits:{[me]:visitOf(old, me)}, ratings:{[me]:rateOf(old, me)}, notes:{[me]:noteOf(old, me)}};
  // người kia còn giữ thì chỉ gỡ phần của mình, không ai giữ nữa mới xóa hẳn
  if (stOf(old, other())) { try { await save(id, {saved:{[me]:''}, visits:{[me]:''}, ratings:{[me]:0}, notes:{[me]:''}}); } catch { return; } }
  else try { await line(id, () => db.doc('places/' + id).delete()); } catch { toast('Chưa xóa được. Kiểm tra mạng rồi thử lại.'); return; }
  toast('Đã bỏ ' + old.name + ' khỏi playlist của mình', () => { if (!mySt(id)) save(id, mine.has(id) ? back : old, !mine.has(id)).then(refresh).catch(() => {}); });
}
function toast(t, undo) {
  const e = $('toast'), b = e.querySelector('button'); e.querySelector('span').textContent = t; e.hidden = false; b.hidden = !undo;
  b.onclick = () => { e.hidden = true; undo && undo(); }; clearTimeout(toastT); toastT = setTimeout(() => e.hidden = true, undo ? 8000 : 4500);
}

/* ---------- hiển thị ---------- */
const where = p => [p.ward && 'phường ' + p.ward, p.area !== p.ward && p.area !== 'Trung tâm Nha Trang' && p.area].filter(Boolean).join(', ');
const imgs = p => (p.img || []).filter(n => Number.isInteger(n) && credits[n - 1]);
const none = p => `<span class="none">${ic(p.kind === 'c' ? 'cup' : p.kind === 'b' ? 'glass' : 'bowl')}</span>`;
const short = p => { const m = String(p.priceText || '').match(/(\d+)\.000\s*-\s*(\d+)\.000đ/); return m ? m[1] + 'k–' + m[2] + 'k' : PRICE[p.price] || ''; };
const medal = p => p.award ? p.award.startsWith('1 sao') ? '1 sao' : p.award.startsWith('Sao') ? 'Sao xanh' : p.award.startsWith('Bib') ? 'Bib' : 'Michelin' : '';
const near = a => String(a || '').replace('Trung tâm Nha Trang', 'Trung tâm').replace(/^(Bắc|Tây|Nam) Nha Trang$/, 'Phía $1');
const state = p => { const o = isOpen(p); return o == null ? '' : o ? '<span class="op"><span class="dot"></span>Đang mở</span>' : '<span class="cl">Đang đóng</span>'; };
const tags = p => [...(p.use || []).map(k => [k, USE[k]]), ...(p.style || []).map(k => [k, STYLE[k]])].filter(x => x[1]);
const tag = ([k, t]) => `<span class="t t${TINT[k]}">${h(t)}</span>`;
function card(p) {
  const m = mine.get(p.id), g = imgs(p)[0], o = isOpen(p), pr = short(p), md = medal(p), tg = tags(p), sc = m ? score(m) : 0, say = m && (S.who === 'them' && noteOf(m, other()) || noteOf(m, me) || noteOf(m, other())) || p.note, st = m ? stOf(m, me) : '';
  const mix = [tg.find(x => STYLE[x[0]]), ...tg.filter(x => USE[x[0]])].filter(Boolean).slice(0, 3), area = S.tab === 'mine' ? CITY[cityOf(p)]?.name || p.area : p.area;
  return `<li class="card"><button type="button" class="go" data-id="${h(p.id)}"><span class="pic">${g ? `<img src="img/${g}.webp" alt="" loading="lazy" decoding="async">` : none(p)}${pr ? `<span class="price">${h(pr)}</span>` : ''}${area ? `<span class="at">${ic('pin')}<span>${h(near(area))}</span></span>` : ''}${o ? '<span class="now"><span class="dot"></span>Đang mở</span>' : ''}${say ? `<span class="say">${h(say)}</span>` : ''}</span>
  <span class="body"><span class="l1"><span class="nm">${h(p.name)}</span>${sc ? `<span class="rate">${STAR}${sc}/5</span>` : md ? `<span class="rate">${STAR}${md}</span>` : ''}</span><span class="l2">${[h(p.cuisine), state(p), m ? theirs(m) : ''].filter(Boolean).join(' &nbsp; ')}</span><span class="l3">${mix.map(tag).join('') || `<span class="t">${h(p.cuisine || KIND[p.kind] || '')}</span>`}${area ? `<span class="t loc">${ic('pin')}${h(near(area))}</span>` : ''}</span></span></button>
  <button type="button" class="bm${st === 'been' ? ' been' : ''}" data-bm="${h(p.id)}" aria-pressed="${!!st}" aria-label="${st ? (st === 'been' ? 'Đã đến ' : 'Bỏ lưu ') : 'Lưu '}${h(p.name)}">${ic(st === 'been' ? 'check' : 'mark')}</button></li>`;
}
const row = p => `<li><button type="button" class="row" data-id="${h(p.id)}"><b>${h(p.name)}</b><span>${h([p.addr, p.area].filter(Boolean).join(', ') || KIND[p.kind])}</span></button></li>`;
const nFilter = () => S.use.length + S.price.length + S.style.length + S.time.length + S.stars.length + (S.award ? 1 : 0);
const press = (sel, k, v) => document.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', b.dataset[k] === v));
function refresh() {
  const mineTab = S.tab === 'mine', isMap = S.view === 'map';
  document.querySelectorAll('.nmine').forEach(e => { e.textContent = [...mine.values()].filter(p => stOf(p, me)).length || ''; });
  const cur = screen === 'form' ? 'add' : isMap ? 'map' : mineTab ? 'mine' : 'home';
  document.querySelectorAll('[data-nav]').forEach(b => { if (b.closest('nav')) b.setAttribute('aria-current', b.dataset.nav === cur || (cur === 'map' && b.closest('.links') && b.dataset.nav === (mineTab ? 'mine' : 'home'))); });
  if (S.who && !duo()) S.who = '';
  press('[data-kind]', 'kind', S.kind); press('[data-st]', 'st', S.st); press('[data-who]', 'who', S.who); $('whos').hidden = !mineTab || !duo(); $('states').hidden = !mineTab;
  $('send').hidden = !mineTab || !db?.all || S.who === 'them';
  $('h1').textContent = mineTab ? (S.who === 'them' ? 'Playlist của bạn mình' : S.who === 'both' ? 'Quán cả hai cùng lưu' : duo() ? 'Playlist của mình' : 'Quán đã lưu') : 'Tìm quán phù hợp hôm nay';
  $('sub').textContent = mineTab ? (db?.all ? (S.who === 'them' ? 'Bản bạn mình gửi gần nhất. Muốn cập nhật thì nhờ gửi lại link.' : 'Lưu trong trình duyệt này. Bấm Gửi playlist để bạn mình xem.') : duo() ? 'Mỗi người một playlist riêng, xem được của nhau.' : 'Những quán bạn đã lưu, đã đến và tự thêm.') : 'Lọc theo món, khu vực, mức giá và giờ mở cửa.';
  $('mode').innerHTML = isMap ? ic('list') + 'Danh sách' : ic('map') + 'Bản đồ';
  $('city').closest('label').hidden = mineTab && !isMap; $('area').disabled = mineTab && !isMap;
  $('f-open').setAttribute('aria-pressed', S.open); const n = nFilter(); $('foldt').textContent = n ? 'Bộ lọc (' + n + ')' : 'Bộ lọc';
  document.querySelectorAll('#quick [data-v],#panel [data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === 'award' ? S.award : S[b.dataset.g].includes(b.dataset.v)));
  shown = filtered(); $('count').innerHTML = `<b>${shown.length}</b> quán`; if ($('pn')) $('pn').textContent = shown.length;
  const miss = S.open || S.time.length ? all().filter(p => !p.hours || isOpen(p) == null).length : 0; $('hint').hidden = !miss; $('hint').textContent = miss + ' quán chưa rõ giờ mở cửa nên không hiện ở đây.';
  if (!miss && S.stars.length) { const k = all().filter(p => !p.fb).length; $('hint').hidden = !k; $('hint').textContent = k + ' quán chưa có điểm của khách nên không hiện ở đây.'; }
  const none = mineTab && ![...mine.values()].some(inList);
  $('list').innerHTML = shown.length ? shown.slice(0, limit).map(card).join('') : none
    ? (dbState === 'wait' ? '<li class="empty">Đang mở danh sách đã lưu</li>' : S.who === 'them' ? '<li class="empty"><h2>Bạn mình chưa lưu quán nào</h2>Khi bạn ấy lưu quán, quán sẽ hiện ở đây.</li>' : S.who === 'both' ? '<li class="empty"><h2>Chưa có quán nào cả hai cùng lưu</h2>Mở playlist của bạn mình và lưu quán bạn cũng thích.</li>' : '<li class="empty"><h2>Chưa lưu quán nào</h2>Bấm dấu lưu trên thẻ quán, hoặc tự thêm quán bạn hay ghé.<br><button type="button" class="btn" data-nav="home">Xem gợi ý</button><button type="button" class="btn pri" data-nav="add">Thêm quán</button></li>')
    : '<li class="empty"><h2>Không có quán khớp</h2>Bỏ bớt bộ lọc hoặc thử từ khóa khác.<br><button type="button" class="btn" data-clear>Xóa bộ lọc</button></li>';
  $('page').innerHTML = shown.length > limit ? `<p>Đang hiện ${limit} trong ${shown.length} quán</p><button type="button" class="pill" id="next">Xem thêm quán</button>` : '';
  moreResults(); pins(); setTimeout(size, 0);
}
function moreResults() {
  const box = $('more'); if (S.q.trim().length < 2 || S.tab === 'mine') { box.innerHTML = ''; return; }
  loadOpen(); if (!opens[S.city]?.list) { box.innerHTML = '<p>Đang tìm thêm trên bản đồ</p>'; return; }
  const r = searchOpen(S.q, 12, S.kind);
  box.innerHTML = r.length ? '<h2>Quán khác trên bản đồ</h2><p>Lấy từ dữ liệu mở, chưa kiểm chứng. Mở ra để lưu lại.</p><ul class="rows">' + r.map(row).join('') + '</ul>' : '';
}
const typing = () => /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName) && $('detail').contains(document.activeElement);
function refreshView() { refresh(); if (S.sel && screen === 'detail' && seen !== key(S.sel) && !typing()) showDetail(S.sel); }
function size() { const r = document.body.classList.contains('sub') ? $('top') : $('head'); document.documentElement.style.setProperty('--hh', Math.round(r.getBoundingClientRect().bottom) + 'px'); }

/* ---------- dữ liệu mở (tải sau) ---------- */
function loadOpen(c = S.city) {
  const o = opens[c] ||= {};
  return o.p ||= fetch('places' + CITY[c].f + '.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => {
    o.list = d.p.map((a, i) => ({id:'o-' + c + '-' + i, city:c, name:a[0], addr:a[1], ward:d.w[a[2]][0], area:d.w[a[2]][1], lat:a[3], lng:a[4], kind:a[5], _h:fold(a[0] + ' ' + a[1])}));
    if (c === S.city) { openPins(); moreResults(); if (screen === 'form') findForForm(); }
  }).catch(() => { o.p = null; if (c === S.city) $('more').innerHTML = '<p>Chưa tải được thêm quán trên bản đồ. Gõ lại để thử lần nữa.</p>'; });
}
const fromOpen = id => { const [, c, i] = id.split('-'), p = opens[c]?.list?.[+i]; if (!p) return null; const {_h, ...x} = p; return x; };
const same = (a, b) => Math.abs(a.lat - b.lat) < .0006 && Math.abs(a.lng - b.lng) < .0006 && (fold(a.name).includes(fold(b.name).slice(0, 8)) || fold(b.name).includes(fold(a.name).slice(0, 8)));
function searchOpen(q, n, kind) {
  const w = fold(q).split(/\s+/).filter(Boolean), out = [], known = [...picks, ...mine.values()].filter(p => p.lat != null), f = fold(q).trim();
  for (const p of opens[S.city]?.list || []) if ((!kind || p.kind === kind) && w.every(x => p._h.includes(x)) && !known.some(k => same(k, p))) { out.push(p); if (out.length > 300) break; }
  const rank = p => { const s = fold(p.name); return s === f ? 0 : s.startsWith(f) ? 1 : s.includes(f) ? 2 : 3; };
  return out.sort((a, b) => rank(a) - rank(b) || dist(a) - dist(b)).slice(0, n);
}
const newId = () => 'm-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------- chuyển màn hình ---------- */
let listTop = 0;
function go(name) {
  if (screen === 'browse' && S.view === 'list' && name !== 'browse') listTop = scrollY;
  screen = name; $('browse').hidden = name !== 'browse'; $('detail').hidden = name !== 'detail'; $('formbox').hidden = name !== 'form';
  const onMap = picking || (name === 'browse' && S.view === 'map');
  document.body.classList.toggle('sub', name !== 'browse'); document.body.classList.toggle('map', onMap); $('mapwrap').hidden = !onMap;
  size(); if (onMap) { startMap(); map && map.resize(); }
}
function setView(v) { S.view = v; panel(false); go('browse'); refresh(); if (v === 'list') scrollTo(0, 0); }
const known = id => { if (!id.startsWith('o-')) return id; const p = fromOpen(id); if (!p) return id; const m = [...mine.values()].find(x => x.lat != null && same(x, p)); if (m) return m.id; extra = p; return id; };
function openPlace(id) {
  id = known(id);
  if (!find(id)) return; S.sel = id; peek(null); go('detail'); showDetail(id); scrollTo(0, 0); refresh();
}
function back() { S.sel = null; const v = S.view; go('browse'); refresh(); if (v === 'list') scrollTo(0, listTop); }
let seen = '';
const friend = m => { const r = rateOf(m, other()), n = noteOf(m, other()); return r || n ? `<div class="theirs">${r ? `<b>Bạn mình chấm ${r}/5</b>` : '<b>Bạn mình ghi</b>'}${n ? `<p>${h(n)}</p>` : ''}</div>` : ''; };
const key = id => { const m = mine.get(id); return id + '|' + (m ? [stOf(m, 'o'), stOf(m, 'g'), rateOf(m, 'o'), rateOf(m, 'g'), noteOf(m, other()), m.dishes, visitOf(m, me), m.hours, m.addr, m.name].join('|') : ''); };
const picBig = n => `<img src="img/${n}.webp" alt="${h(credits[n - 1][3])}, ảnh minh họa"><small>Ảnh minh họa, không chụp tại quán. Ảnh: ${h(credits[n - 1][1])}</small>`;
const plain = m => { const o = {}; for (const k in m) if (!['src', 'award', 'fb', 'img'].includes(k) && !(['hours', 'priceText', 'note'].includes(k) && !m[k])) o[k] = m[k]; return o; };
function fbBox([r, n, good, bad, u]) {
  return `<div class="box fb"><h2>Khách nói gì</h2><p><span class="rate">${STAR}${h(r.toFixed(1).replace('.', ','))}/5</span> từ ${n.toLocaleString('vi-VN')} đánh giá trên Google</p>
  ${bad ? `<div class="seg" role="group" aria-label="Lọc phản hồi"><button type="button" data-fb="" aria-pressed="true">Tất cả</button><button type="button" data-fb="good" aria-pressed="false">Khen</button><button type="button" data-fb="bad" aria-pressed="false">Chê</button></div>` : ''}
  ${good ? `<div class="say2" data-say="good"><b>Khen</b><p>${h(good)}</p></div>` : ''}${bad ? `<div class="say2 bad" data-say="bad"><b>Chê</b><p>${h(bad)}</p></div>` : ''}
  <small>${good ? 'Tóm tắt từ nhận xét công khai, xem qua' : 'Chưa có nhận xét để tóm tắt. Điểm xem qua'} <a target="_blank" rel="noopener" href="${h(u)}">Wanderlog</a>.</small></div>`;
}
function showDetail(id) {
  const p = find(id); if (!p) { back(); return; } seen = key(id);
  const m = mine.get(id), st = m ? stOf(m, me) : '', o = isOpen(p), g = imgs(p), city = CITY[cityOf(p)], hoursT = p.hours ? p.hours.replace(/,/g, ', ').replace(/-(?=\d)/g, ' - ').replace('00:00 - 24:00', 'Cả ngày') : '';
  const gm = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([p.name, p.addr, city?.full].filter(Boolean).join(', '));
  const real = 'https://www.google.com/search?udm=2&q=' + encodeURIComponent([p.name, p.addr, city?.full].filter(Boolean).join(', '));
  const dir = p.lat != null && 'https://www.google.com/maps/dir/?api=1&destination=' + p.lat + ',' + p.lng;
  const t = (o, l) => (l || []).filter(k => o[k]).map(k => tag([k, o[k]])).join('');
  const vibe = [['Hợp cho', t(USE, p.use)], ['Không gian', t(STYLE, p.style)], ['Mức giá', h([PRICE[p.price], p.priceText].filter(Boolean).join('. '))]].filter(r => r[1]);
  $('detail').innerHTML = `<button type="button" class="pill back" data-act="back">${ic('left')}Quay lại</button>
  ${g.length ? `<div class="gal"><div class="big" id="big">${picBig(g[0])}</div>${g.length > 1 ? `<div class="th">${g.map((n, i) => `<button type="button" data-pic="${n}" aria-current="${!i}" aria-label="Ảnh ${i + 1}"><img src="img/${n}.webp" alt=""></button>`).join('')}</div>` : ''}</div>` : ''}
  <div class="info"><h1>${h(p.name)}</h1><div class="chips">${o != null ? `<span class="chip${o ? ' on' : ''}">${o ? '<span class="dot"></span>Đang mở' : 'Đang đóng'}, ${h(hoursT)}</span>` : `<span class="chip">${ic('clock')}${h(hoursT || 'Chưa rõ giờ mở cửa')}</span>`}${p.award ? `<span class="chip">${ic('award')}${h(p.award)}${p.award.includes('Michelin') ? ' 2026' : ', Michelin 2026'}</span>` : ''}${m && score(m) ? `<span class="rate">${STAR}${score(m)}/5</span>` : ''}${m && theirs(m) ? `<span class="chip">${theirs(m)}</span>` : ''}</div>
  <p class="addr">${ic('pin')}<span>${h([p.addr, where(p), city?.name].filter(Boolean).join(', ')) || 'Chưa có địa chỉ'}</span></p>
  <div class="acts">${dir ? `<a class="btn pri" target="_blank" rel="noopener" href="${h(dir)}">${ic('nav')}Chỉ đường</a>` : ''}<button type="button" class="btn" data-act="want" aria-pressed="${st === 'want'}">${ic('mark')}Muốn thử</button><button type="button" class="btn" data-act="been" aria-pressed="${st === 'been'}">${ic('check')}Đã đến</button><a class="btn" target="_blank" rel="noopener" href="${h(gm)}">${ic('ext')}Google Maps</a><a class="btn" target="_blank" rel="noopener" href="${h(real)}">${ic('pic')}Xem ảnh thật</a></div>
  ${vibe.length ? `<dl class="vibe">${vibe.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>` : ''}
  ${p.note ? `<div class="box"><h2>Đôi nét về quán</h2><p>${h(p.note)}</p></div>` : ''}
  ${p.fb ? fbBox(p.fb) : ''}
  ${p.cuisine ? `<div class="box sig">${ic(p.kind === 'c' ? 'cup' : 'bowl')}<div><small>${p.kind === 'c' ? 'Kiểu quán' : 'Món chính'}</small><b>${h(p.cuisine)}</b></div></div>` : ''}
  ${st ? `<div class="box"><h2>Ghi chép</h2><div class="f">
    ${st === 'been' ? `<div><b class="lb">Điểm của mình</b><div class="stars" role="group" aria-label="Điểm của mình, trên 5">${[1,2,3,4,5].map(i => `<button type="button" class="star" data-rate="${i}" aria-pressed="${rateOf(m, me) >= i}" aria-label="${i} điểm">${STAR}</button>`).join('')}</div></div>
    <label for="d-visited">Ngày ghé gần nhất<input type="date" id="d-visited" value="${h(visitOf(m, me))}"></label>` : ''}
    <label for="d-dishes">Món nên gọi${duo() ? ', chung cho hai bạn' : ''}<input id="d-dishes" value="${h(m.dishes)}"></label>
    <label for="d-mynote">Ghi chú của mình<textarea id="d-mynote">${h(noteOf(m, me))}</textarea></label>${friend(m)}</div>
    <div class="acts"><button type="button" class="btn" data-act="edit">${ic('pen')}Sửa thông tin</button><button type="button" class="btn del" data-act="drop">Bỏ khỏi playlist</button></div></div>` : m && friend(m) ? `<div class="box"><h2>Ghi chép của bạn mình</h2><div class="f">${friend(m)}${m.dishes ? `<p>Món nên gọi: ${h(m.dishes)}</p>` : ''}</div></div>` : ''}
  <div class="acts">${p.lat != null && city ? `<button type="button" class="btn" data-act="onmap">${ic('map')}Xem trên bản đồ</button>` : ''}</div>
  ${p.src ? `<p class="srcs">Tổng hợp tháng 12/2026 từ ${p.src.map(s => `<a target="_blank" rel="noopener" href="${h(/^https:\/\//.test(s[1]) ? s[1] : '#')}">${h(s[0])}</a>`).join(', ')}. Giờ và giá có thể đã đổi, nên xem lại trước khi đi.</p>` : String(id).startsWith('o-') ? '<p class="srcs">Quán từ dữ liệu mở Overture Maps, chưa kiểm chứng còn hoạt động hay không.</p>' : ''}</div>`;
}
let noteT = 0, pend = null;
function flush() {
  if (!pend) return; const {id, k, v} = pend; pend = null; clearTimeout(noteT); const m = mine.get(id); if (!m || !stOf(m, me)) return;
  if ((k === 'note' ? noteOf(m, me) : k === 'visited' ? visitOf(m, me) : m[k] || '') === v) return; const no = blocked(); if (no) return toast(no);
  save(id, k === 'note' ? {notes:{[me]:v}} : k === 'visited' ? {visits:{[me]:v}} : {[k]:v}).then(() => toast('Đã lưu')).catch(() => {}); if (S.sel === id) seen = key(id);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
$('detail').addEventListener('input', e => {
  const k = {'d-dishes':'dishes', 'd-mynote':'note', 'd-visited':'visited'}[e.target.id]; if (!k) return;
  if (pend && pend.k !== k) flush(); pend = {id:S.sel, k, v:e.target.value}; clearTimeout(noteT); noteT = setTimeout(flush, 900);
});
$('detail').addEventListener('focusout', () => { flush(); setTimeout(() => { if (screen === 'detail' && S.sel && !typing()) refreshView(); }, 250); });
let marking = false;
async function mark(id, act) {
  const no = blocked(); if (no) { toast(no); return null; } if (marking) return null;
  id = known(id); const p = find(id), m = mine.get(id); if (!p) return null; if (m && stOf(m, me) === act) return id;
  const d = new Date(), today = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  const seenOn = act === 'been' && !(m && visitOf(m, me)) ? {visits:{[me]:today}} : {}, put = {saved:{[me]:act}, ...(m && stOf(m, me) ? {} : {at:{[me]:Date.now()}}), ...seenOn}; marking = true;
  try { if (m) await save(id, put); else { if (id.startsWith('o-')) id = newId(); await save(id, {...p, by:me, ...put}); } } catch { return null; } finally { marking = false; }
  toast(act === 'been' ? 'Đã lưu vào Đã đến' : 'Đã lưu vào Muốn thử'); return id;
}
$('detail').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; flush(); const act = b.dataset.act, p = find(S.sel);
  if (act === 'back') return back();
  if (b.dataset.pic) { $('big').innerHTML = picBig(+b.dataset.pic); document.querySelectorAll('.th button').forEach(x => x.setAttribute('aria-current', x === b)); return; }
  if ('fb' in b.dataset) { const v = b.dataset.fb, x = b.closest('.fb'); x.querySelectorAll('[data-fb]').forEach(y => y.setAttribute('aria-pressed', y === b)); x.querySelectorAll('[data-say]').forEach(y => { y.hidden = !!v && y.dataset.say !== v; }); return; }
  if (b.dataset.rate) { const id = S.sel, m = mine.get(id), r = +b.dataset.rate, no = blocked(); if (no) return toast(no); if (!m || !stOf(m, me)) return; await save(id, {ratings:{[me]:rateOf(m, me) === r ? 0 : r}}).catch(() => {}); if (S.sel === id && screen === 'detail') showDetail(id); return; }
  if (act === 'want' || act === 'been') { const id = await mark(S.sel, act); if (id) { S.sel = id; setTimeout(() => { if (S.sel === id && screen === 'detail' && find(id)) { showDetail(id); refresh(); } }, 60); } }
  if (act === 'edit') showForm({...p, status:stOf(p, me) || 'want'});
  if (act === 'drop') { const id = S.sel; back(); drop(id); }
  if (act === 'onmap') { const c = cityOf(p); setCity(c); S.view = 'map'; S.sel = p.id; go('browse'); refresh(); peek(p); whenMap(() => map.jumpTo({center:[p.lng, p.lat], zoom:16})); }
});

/* ---------- thêm và sửa quán ---------- */
const opt = (o, v, none) => `<option value="">${none}</option>` + Object.entries(o).map(([k, t]) => `<option value="${h(k)}"${String(v ?? '') === k ? ' selected' : ''}>${h(t)}</option>`).join('');
function showForm(p) {
  draft = p || {kind:'r', status:'want', city:S.city, use:[], style:[]}; const isNew = !draft.id;
  const checks = (o, k) => Object.entries(o).map(([v, t]) => `<label for="x-${v}"><input type="checkbox" id="x-${v}" data-list="${k}" value="${v}"${(draft[k] || []).includes(v) ? ' checked' : ''}>${t}</label>`).join('');
  $('formbox').innerHTML = `<button type="button" class="pill back" data-f="cancel">${ic('left')}${isNew ? 'Quay lại' : 'Hủy sửa'}</button><form class="f info" id="form" novalidate><h2 class="lora">${isNew ? 'Thêm quán' : 'Sửa thông tin quán'}</h2>
  <label for="x-name">Tên quán<input id="x-name" autocomplete="off" value="${h(draft.name)}"></label>${isNew ? '<div id="found"></div>' : ''}
  <div class="two"><label for="x-kind">Loại<select id="x-kind">${Object.entries(KIND).map(([k, t]) => `<option value="${k}"${draft.kind === k ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
  <label for="x-status">Trạng thái<select id="x-status"><option value="want"${draft.status === 'want' ? ' selected' : ''}>Muốn thử</option><option value="been"${draft.status === 'been' ? ' selected' : ''}>Đã đến</option></select></label></div>
  <label for="x-city">Thành phố<select id="x-city">${Object.entries(CITY).map(([k, c]) => `<option value="${k}"${cityOf(draft) === k ? ' selected' : ''}>${c.name}</option>`).join('')}<option value=""${cityOf(draft) ? '' : ' selected'}>Nơi khác</option></select></label>
  <label for="x-cuisine">Món hoặc phong cách<input id="x-cuisine" value="${h(draft.cuisine)}" placeholder="Ví dụ: bún chả"></label>
  <label for="x-addr">Địa chỉ<input id="x-addr" value="${h(draft.addr)}" placeholder="Số nhà và tên đường"></label>
  <label for="x-link">Link Google Maps, nếu có<input id="x-link" inputmode="url" autocomplete="off" placeholder="Dán link dài có tọa độ"></label>
  <div><button type="button" class="btn" data-f="point">Chọn vị trí trên bản đồ</button><p class="hint" id="x-pos" role="status"></p></div>
  <div class="two"><label for="x-price">Giá<select id="x-price">${opt(PRICE, draft.price, 'Chưa rõ')}</select></label>
  <label for="x-hours">Giờ mở cửa<input id="x-hours" value="${h(draft.hours)}" placeholder="08:00-22:00"></label></div>
  <fieldset><legend>Hợp cho</legend><div class="chk">${checks(USE, 'use')}</div></fieldset>
  <fieldset><legend>Không gian</legend><div class="chk">${checks(STYLE, 'style')}</div></fieldset>
  <label for="x-mynote">Ghi chú<textarea id="x-mynote">${h(draft.noteMine ?? noteOf(draft, me))}</textarea></label>
  <p class="err" id="x-err" role="alert"></p><button class="btn pri" type="submit">${isNew ? 'Lưu quán' : 'Lưu thay đổi'}</button></form>`;
  go('form'); refresh(); posText(); scrollTo(0, 0); if (CITY[draft.city]) { setCity(draft.city, true); loadGeo(draft.city).catch(() => {}); if (isNew) loadOpen(); }
}
const posText = () => { const e = $('x-pos'); if (e) e.textContent = draft.lat != null ? 'Đã có vị trí' + (draft.area ? ': ' + where(draft) : '') + '.' : 'Chưa có vị trí. Quán vẫn lưu được nhưng chưa hiện trên bản đồ.'; };
function readForm() {
  if (!$('x-name') || !draft) return; for (const k of ['name', 'kind', 'status', 'city', 'cuisine', 'addr', 'hours']) draft[k] = $('x-' + k).value.trim();
  draft.noteMine = $('x-mynote').value; const pr = +$('x-price').value || null; if (pr !== (draft.price || null)) draft.priceText = ''; draft.price = pr;
  for (const k of ['use', 'style']) draft[k] = [...document.querySelectorAll(`[data-list=${k}]:checked`)].map(x => x.value);
}
function setPoint(lng, lat) {
  const d = draft; Object.assign(d, {lat:+lat.toFixed(6), lng:+lng.toFixed(6), ward:'', area:''}); d.city = cityOf({lat, lng}); if ($('x-city')) $('x-city').value = d.city; posText();
  if (d.city) loadGeo(d.city).then(g => { Object.assign(d, wardAt(g, lng, lat)); if (draft === d) posText(); }).catch(() => {});
}
function findForForm() {
  const box = $('found'), q = $('x-name')?.value || ''; if (!box) return; if (q.trim().length < 3 || !opens[S.city]?.list || draft.fromOpen) { box.innerHTML = ''; return; }
  const r = searchOpen(q, 4); box.innerHTML = r.length ? '<p class="hint">Có phải quán này không? Bấm để điền sẵn địa chỉ và vị trí.</p><ul class="rows">' + r.map(row).join('') + '</ul>' : '';
}
$('formbox').addEventListener('input', e => {
  $('x-err').textContent = '';
  readForm(); if (e.target.id === 'x-city') { if (draft.lat != null && cityOf({lat:draft.lat, lng:draft.lng}) !== draft.city) { draft.lat = draft.lng = null; draft.ward = draft.area = ''; posText(); } if (CITY[draft.city]) { setCity(draft.city, true); loadOpen(); } } if (e.target.id === 'x-name') { draft.fromOpen = false; findForForm(); }
  if (e.target.id === 'x-link') {
    const v = e.target.value, m = v.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || v.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || v.match(/(?:q|query|destination|ll)=(-?\d+\.\d+)(?:,|%2C)(-?\d+\.\d+)/i);
    if (m) { setPoint(+m[2], +m[1]); const nm = v.match(/\/place\/([^/@]+)/); if (nm && !$('x-name').value) { try { $('x-name').value = decodeURIComponent(nm[1].replace(/\+/g, ' ')); readForm(); } catch {} } }
    else if (v.trim()) $('x-pos').textContent = 'Link này không chứa tọa độ. Mở link trong trình duyệt rồi chép lại địa chỉ dài, hoặc chọn vị trí trên bản đồ.';
  }
});
$('formbox').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.id) { const p = fromOpen(b.dataset.id); if (!p) return; readForm(); const {id, ...x} = p; showForm({...draft, ...x, fromOpen:true}); return; }
  if (b.dataset.f === 'cancel') { const id = draft.id; draft = null; id ? openPlace(id) : back(); }
  if (b.dataset.f === 'point') { readForm(); picking = true; if (CITY[draft.city]) setCity(draft.city, true); peek(null); $('picking').hidden = false; go('form'); whenMap(() => { map.getCanvas().style.cursor = 'crosshair'; if (draft?.lat != null) map.jumpTo({center:[draft.lng, draft.lat], zoom:16}); pins(); }); }
});
$('formbox').addEventListener('submit', async e => {
  e.preventDefault(); readForm(); const err = $('x-err'); err.textContent = '';
  if (!draft.name) { err.textContent = 'Nhập tên quán để lưu.'; $('x-name').focus(); return; }
  if (draft.hours && !slots(draft.hours)) { err.textContent = 'Giờ mở cửa cần viết như 08:00-22:00 hoặc T2-T6 08:00-22:00.'; $('x-hours').focus(); return; }
  const no = blocked(); if (no) { err.textContent = no; return; }
  const {fromOpen:_f, noteMine, ...d} = draft, had = d.id && mine.has(d.id), p = {...d, id:d.id || newId(), notes:{...d.notes, [me]:noteMine || ''}}; p.by ||= me; p.saved = {...p.saved, [me]:p.status}; if (!had) p.at = {[me]:Date.now()};
  const st = p.saved[me]; delete p.status;
  const FORM = ['name', 'kind', 'city', 'cuisine', 'addr', 'hours', 'price', 'priceText', 'use', 'style', 'lat', 'lng', 'ward', 'area'];
  const part = had ? {...Object.fromEntries(FORM.filter(k => p[k] !== undefined).map(k => [k, p[k]])), saved:{[me]:st}, notes:{[me]:noteMine || ''}} : p; const b = e.submitter; if (b) b.disabled = true;
  try { await save(p.id, part); if (screen !== 'form') { draft = null; toast('Đã lưu ' + p.name); refresh(); return; } draft = null; S.tab = 'mine'; S.view = 'list'; toast('Đã lưu ' + p.name); setTimeout(() => find(p.id) ? openPlace(p.id) : back(), 60); } catch { err.textContent = 'Chưa lưu được. Nội dung vẫn còn ở đây, thử lại sau.'; if (b) b.disabled = false; }
});
function endPick() { picking = false; $('picking').hidden = true; if (map) map.getCanvas().style.cursor = ''; go('form'); $('x-pos')?.scrollIntoView({block:'center'}); }
$('pickcancel').onclick = endPick;

/* ---------- bản đồ ---------- */
const geos = {};
const dec = a => { const o = []; let x = 0, y = 0; for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([106 + x / 1e5, 10 + y / 1e5]); } return o; };
const fc = f => ({type:'FeatureCollection', features:f}), ft = (g, c, p) => ({type:'Feature', properties:p || {}, geometry:{type:g, coordinates:c}});
function loadGeo(c) {
  return geos[c] ||= fetch('map' + CITY[c].f + '.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => {
    const wards = d.wards.map(w => ({name:w[0], rings:w[1].map(dec), at:w[2], area:w[3]}));
    return {c, wards, roads:fc(d.roads.map(r => ft('MultiLineString', r[2].map(dec), {k:r[0], n:r[1]}))), water:fc(d.water.map(w => ft('Polygon', w[1].map(dec)))), parks:fc(d.parks.map(w => ft('Polygon', w[1].map(dec)))), lines:fc(wards.map(w => ft('MultiLineString', w.rings))), wname:fc(wards.map(w => ft('Point', w.at, {n:w.name.toUpperCase()})))};
  }).catch(e => { delete geos[c]; throw e; });
}
function wardAt(g, x, y) {
  for (const w of g.wards) for (const r of w.rings) { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; if (c) return {ward:w.name, area:w.area || 'Khu vực khác'}; }
  return {ward:'', area:'Khu vực khác'};
}
const dark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; };
const pal = () => dark() ? {land:'#231c16', water:'#17242c', park:'#26301f', r0:'#5b4a38', r1:'#4a3c2e', r2:'#3a2f25', txt:'#cbb79e', halo:'#231c16', edge:'#54442f', ring:'#f3dfbf', cl:'#c8842a'}
  : {land:'#efefed', water:'#c3cbce', park:'#dfe5dc', r0:'#ffffff', r1:'#ffffff', r2:'#fafafa', txt:'#5d6163', halo:'#f6f6f5', edge:'#b9bdbe', ring:'#fff6e6', cl:'#5f3a26'};
function style(d) {
  const c = pal(), F = ['Plus Jakarta Sans, Arial, sans-serif'], B = F, line = (id, k, col, w, min) => ({id, type:'line', source:'roads', filter:['==', ['get', 'k'], k], minzoom:min, layout:{'line-cap':'round', 'line-join':'round'}, paint:{'line-color':col, 'line-width':['interpolate', ['exponential', 1.6], ['zoom'], ...w]}});
  const src = {type:'geojson', data:fc([])};
  return {version:8, sources:{roads:{type:'geojson', data:d.roads, tolerance:.4, attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>, <a href="https://overturemaps.org" target="_blank">Overture Maps</a>'}, water:{type:'geojson', data:d.water}, parks:{type:'geojson', data:d.parks}, wards:{type:'geojson', data:d.lines}, wname:{type:'geojson', data:d.wname}, poi:src, one:src, pins:{...src, cluster:true, clusterRadius:42, clusterMaxZoom:15}},
  layers:[{id:'bg', type:'background', paint:{'background-color':c.land}}, {id:'parks', type:'fill', source:'parks', paint:{'fill-color':c.park}}, {id:'water', type:'fill', source:'water', paint:{'fill-color':c.water}},
    line('r4', 4, c.r2, [12, .5, 15, 3.5, 18, 16], 12), line('r3', 3, c.r1, [11, .7, 15, 5, 18, 26], 11), line('r2', 2, c.r1, [10, .9, 15, 7, 18, 34], 10), line('r1', 1, c.r1, [9, 1.2, 15, 9, 18, 40], 9), line('r0', 0, c.r0, [9, 1.4, 15, 9, 18, 40], 9),
    {id:'wards', type:'line', source:'wards', paint:{'line-color':c.edge, 'line-width':1, 'line-dasharray':[2, 3]}},
    {id:'poi', type:'circle', source:'poi', minzoom:15.5, paint:{'circle-radius':['interpolate', ['linear'], ['zoom'], 15, 3, 18, 6], 'circle-color':'#c8842a', 'circle-opacity':.75, 'circle-stroke-color':'#fff', 'circle-stroke-width':1}},
    {id:'rname', type:'symbol', source:'roads', minzoom:13.5, filter:['!=', ['get', 'n'], ''], layout:{'symbol-placement':'line', 'text-field':['get', 'n'], 'text-font':F, 'text-size':11.5, 'symbol-spacing':320}, paint:{'text-color':c.txt, 'text-halo-color':c.halo, 'text-halo-width':1.4}},
    {id:'wname', type:'symbol', source:'wname', maxzoom:15, layout:{'text-field':['get', 'n'], 'text-font':F, 'text-size':10.5, 'text-letter-spacing':.06}, paint:{'text-color':c.txt, 'text-halo-color':c.halo, 'text-halo-width':1.6}},
    {id:'poiname', type:'symbol', source:'poi', minzoom:16.5, layout:{'text-field':['get', 'name'], 'text-font':F, 'text-size':11.5, 'text-anchor':'top', 'text-offset':[0, .6], 'text-max-width':9}, paint:{'text-color':c.txt, 'text-halo-color':c.halo, 'text-halo-width':1.4}},
    {id:'pins', type:'symbol', source:'pins', filter:['!', ['has', 'point_count']], layout:{'icon-image':['get', 'img'], 'icon-allow-overlap':true, 'text-field':['step', ['zoom'], '', 14.5, ['get', 'name']], 'text-font':B, 'text-size':12, 'text-anchor':'top', 'text-offset':[0, 1.9], 'text-optional':true, 'text-max-width':9}, paint:{'text-color':dark() ? '#fff3e0' : '#2c1a0e', 'text-halo-color':c.halo, 'text-halo-width':1.8}},
    {id:'cl', type:'circle', source:'pins', filter:['has', 'point_count'], paint:{'circle-color':c.cl, 'circle-radius':['step', ['get', 'point_count'], 18, 6, 22, 20, 27], 'circle-stroke-color':c.ring, 'circle-stroke-width':2.5}},
    {id:'cln', type:'symbol', source:'pins', filter:['has', 'point_count'], layout:{'text-field':['to-string', ['get', 'point_count']], 'text-font':B, 'text-size':14, 'text-allow-overlap':true}, paint:{'text-color':'#fff', 'text-halo-color':'#fff', 'text-halo-width':.4}},
    {id:'one', type:'symbol', source:'one', layout:{'icon-image':['get', 'img'], 'icon-size':1.3, 'icon-allow-overlap':true}}]};
}
const pinImg = p => { const g = imgs(p)[0]; return (g ? 'p' + g : 'k' + (KIND[p.kind] ? p.kind : 'r')) + (mySt(p.id) ? '-s' : ''); };
const busy = new Set();
async function drawPin(id) {
  if (!map || map.hasImage(id) || busy.has(id)) return; busy.add(id);
  const n = 88, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', {willReadFrequently:true}), r = pal(), num = /^p(\d+)/.exec(id), saved = id.endsWith('-s');
  g.fillStyle = saved ? '#c8842a' : r.ring; g.beginPath(); g.arc(44, 44, 42, 0, 7); g.fill(); g.save(); g.beginPath(); g.arc(44, 44, 36, 0, 7); g.clip(); g.fillStyle = '#8a5a34'; g.fillRect(0, 0, n, n);
  try {
    const im = new Image(); if (num) { im.src = 'img/' + num[1] + '.webp'; await im.decode(); g.drawImage(im, 100, 0, 600, 600, 8, 8, 72, 72); }
    else { im.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[{c:'cup', b:'glass'}[id[1]] || 'bowl']}</svg>`); await im.decode(); g.drawImage(im, 24, 24); }
  } catch {}
  g.restore(); busy.delete(id); try { if (map && !map.hasImage(id)) map.addImage(id, g.getImageData(0, 0, n, n), {pixelRatio:2}); } catch {}
}
function pins() {
  if (!mapReady) return; const a = shown.filter(p => p.lat != null && cityOf(p) === S.city && p.id !== S.sel), F = p => ft('Point', [p.lng, p.lat], {id:p.id, name:p.name, img:pinImg(p)});
  map.getSource('pins').setData(fc(picking ? [] : a.map(F))); const sel = S.sel && !picking && find(S.sel);
  map.getSource('one').setData(fc(picking && draft?.lat != null ? [ft('Point', [draft.lng, draft.lat], {id:'', img:'k' + (draft.kind || 'r') + '-s'})] : sel && sel.lat != null ? [F(sel)] : []));
}
function openPins() { if (!mapReady) return; const hide = picks.filter(p => p.city === S.city && p.lat != null); map.getSource('poi').setData(fc((opens[S.city]?.list || []).filter(p => !hide.some(k => same(k, p))).map(p => ft('Point', [p.lng, p.lat], {id:p.id, name:p.name})))); }
function peek(p) {
  const b = $('peek'); b.hidden = !p; if (!p) { b.innerHTML = ''; return; } const g = imgs(p)[0];
  b.innerHTML = `<button type="button" class="go" data-id="${h(p.id)}">${g ? `<img src="img/${g}.webp" alt="">` : none(p)}<span><span class="nm">${h(p.name)}</span><span class="l2">${h([p.cuisine, short(p)].filter(Boolean).join(', ') || KIND[p.kind])}</span><span class="l2">${state(p) || h(p.addr)}</span></span></button><button type="button" class="x" aria-label="Đóng">${ic('x')}</button>`;
}
$('peek').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.id) openPlace(b.dataset.id); else { S.sel = null; peek(null); pins(); } });
let waiting = [], lib = null, starting = false, onCity = '';
const whenMap = f => { if (mapReady && onCity === S.city) f(); else waiting.push([S.city, f]); };
const loadLib = () => lib ||= new Promise((ok, no) => { if (window.maplibregl) return ok(); const s = document.createElement('script'); s.src = 'maplibre-gl.js'; s.onload = ok; s.onerror = () => { lib = null; no(); }; document.head.append(s); });
async function startMap() {
  if (starting || (map && onCity === S.city)) return; starting = true; const c = S.city, C = CITY[c]; $('mapmsg').hidden = false; $('mapmsg').textContent = 'Đang tải bản đồ ' + C.name;
  try {
    const [geo] = await Promise.all([loadGeo(c), loadLib()]);
    try { await Promise.race([document.fonts.load('13px "Plus Jakarta Sans"', 'Đường phố'), new Promise(r => setTimeout(r, 2500))]); } catch {}
    const ready = () => { mapReady = true; onCity = c; starting = false; $('mapmsg').hidden = true; if (S.city !== c) { startMap(); return; } pins(); openPins(); waiting.splice(0).forEach(([k, f]) => k === c && f()); setTimeout(() => loadOpen(c), 900); };
    if (map) { mapReady = false; map.setMaxBounds(null); map.setStyle(style(geo), {diff:false}); map.jumpTo({center:C.at, zoom:C.z - (innerWidth > 760 ? 0 : .6)}); map.setMaxBounds(C.box); map.once('style.load', ready); }
    else {
      map = new maplibregl.Map({container:'map', style:style(geo), center:C.at, zoom:C.z - (innerWidth > 760 ? 0 : .6), minZoom:10.5, maxZoom:18.5, maxBounds:C.box, dragRotate:false, pitchWithRotate:false, attributionControl:{compact:true}, locale:{'NavigationControl.ZoomIn':'Phóng to', 'NavigationControl.ZoomOut':'Thu nhỏ', 'AttributionControl.ToggleAttribution':'Nguồn bản đồ', 'Map.Title':'Bản đồ'}});
      map.on('styleimagemissing', e => { if (!map.hasImage(e.id)) drawPin(e.id); }); map.touchZoomRotate.disableRotation(); map.addControl(new maplibregl.NavigationControl({showCompass:false}), 'top-right'); map.once('load', ready); wire();
    }
  } catch (e) { starting = false; $('mapmsg').textContent = 'Không mở được bản đồ. Kiểm tra mạng rồi chạm vào đây để thử lại, hoặc xem dạng danh sách.'; }
}
$('mapmsg').onclick = () => startMap();
function wire() {
  let was = dark(); const re = () => { if (dark() === was) return; was = dark(); if (!onCity) return; const c = onCity; loadGeo(c).then(g => { mapReady = false; map.setStyle(style(g), {diff:false}); map.once('style.load', () => { mapReady = true; pins(); openPins(); }); }); };
  new MutationObserver(re).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']}); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', re);
  map.on('click', async e => {
    if (picking) { setPoint(e.lngLat.lng, e.lngLat.lat); endPick(); return; }
    const r = [[e.point.x - 6, e.point.y - 6], [e.point.x + 6, e.point.y + 6]], f = map.queryRenderedFeatures(r, {layers:['one', 'pins', 'cl']})[0] || map.queryRenderedFeatures(r, {layers:['poi']})[0];
    if (!f) { S.sel = null; peek(null); pins(); return; }
    if (f.properties.cluster_id != null) { const z = await map.getSource('pins').getClusterExpansionZoom(f.properties.cluster_id); map.easeTo({center:f.geometry.coordinates, zoom:z + .3}); return; }
    const id = known(f.properties.id), p = find(id); if (p) { S.sel = id; peek(p); pins(); }
  });
  for (const l of ['pins', 'poi', 'cl']) { map.on('mouseenter', l, () => { if (!picking) map.getCanvas().style.cursor = 'pointer'; }); map.on('mouseleave', l, () => { if (!picking) map.getCanvas().style.cursor = ''; }); }
  new ResizeObserver(() => map.resize()).observe($('mapwrap'));
}

/* ---------- thao tác ---------- */
function setCity(c, quiet) {
  if (!CITY[c] || c === S.city) return; S.city = c; S.area = ''; limit = 24; areas(); try { localStorage.setItem('city', c); } catch {}
  if (!quiet) { S.sel = null; peek(null); } if (S.view === 'map' || picking) startMap();
}
function areas() {
  const l = [...new Set(picks.filter(p => p.city === S.city).map(p => p.area))].sort((a, b) => a.localeCompare(b, 'vi', {numeric:true}));
  $('area').innerHTML = `<option value="">${S.city === 'hcm' || S.city === 'hn' ? 'Tất cả quận' : 'Mọi khu vực'}</option>` + l.map(a => `<option value="${h(a)}"${a === S.area ? ' selected' : ''}>${h(a)}</option>`).join(''); $('city').value = S.city;
}
function clear() { Object.assign(S, {q:'', kind:'', st:'', who:'', area:'', use:[], price:[], style:[], time:[], stars:[], open:false, award:false}); $('q').value = ''; areas(); limit = 24; refresh(); }
const chip = (g, v, t, i) => `<button type="button" class="pill" data-g="${g}" data-v="${v}" aria-pressed="false">${i ? ic(i) : ''}${t}</button>`;
const group = (i, t, g, o, m) => `<h3>${ic(i)}${t}</h3><div class="opts">${Object.entries(o).map(([k, x]) => chip(g, k, x, m?.[k])).join('')}</div>`;
function panel(open) {
  const p = $('panel'); if (open === !p.hidden) return; p.hidden = !open; $('fold').setAttribute('aria-expanded', open); document.body.classList.toggle('filter', open);
  if (open) { p.innerHTML = `<div class="ph"><h2>Lọc chi tiết</h2><button type="button" data-close>Thu gọn</button></div><div class="pb"><div>${group('coin', 'Giá', 'price', PRICE)}</div><div>${group('clock', 'Giờ mở cửa', 'time', TIME)}${group('mark', 'Khách chấm', 'stars', {'4.5':'Từ 4,5 sao', '4.0':'Từ 4 sao'})}${group('award', 'Giải thưởng', 'award', {1:'Có trong Michelin'})}</div><div>${group('bowl', 'Hợp cho', 'use', USE)}</div><div>${group('leaf', 'Không gian', 'style', STYLE, STI)}</div></div><div class="pf"><span><b id="pn"></b> quán phù hợp</span><button type="button" class="link" data-clear>Xóa lựa chọn</button><button type="button" class="amber" data-close>Xem quán</button></div>`; refresh(); p.querySelector('[data-close]').focus({preventScroll:true}); }
}
function luck() { const a = shown.length ? shown : picks.filter(p => p.city === S.city), p = a[Math.floor(Math.random() * a.length)]; if (p) { openPlace(p.id); toast('Hôm nay thử ' + p.name + ' nhé'); } }
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) { if (!$('panel').hidden && !e.target.closest('#panel')) panel(false); return; } const d = b.dataset;
  if (d.nav) {
    if (picking) { picking = false; $('picking').hidden = true; } flush(); panel(false);
    draft = null; if (d.nav === 'pick') return luck(); if (d.nav === 'add') { S.sel = null; return showForm(); }
    S.sel = null; peek(null); if (d.nav === 'map') return setView('map'); S.tab = d.nav === 'mine' ? 'mine' : 'picks'; S.st = S.who = ''; limit = 24; return setView('list');
  }
  if (b.id === 'mode') return setView(S.view === 'map' ? 'list' : 'map');
  if (b.id === 'fold') return panel($('panel').hidden); if ('close' in d) { panel(false); $('fold').focus({preventScroll:true}); return; } if ('clear' in d) return clear();
  if (b.id === 'theme') { document.documentElement.dataset.theme = dark() ? 'light' : 'dark'; return; }
  if (b.id === 'next') { limit += 24; refresh(); return; }
  if (d.bm) { const st = mySt(d.bm); if (!st) await mark(d.bm, 'want'); else if (st === 'been') openPlace(d.bm); else await drop(d.bm); refresh(); return; }
  if (d.id && b.closest('#browse')) return openPlace(d.id);
  if (d.g) { if (d.g === 'award') S.award = !S.award; else S[d.g] = S[d.g].includes(d.v) ? S[d.g].filter(x => x !== d.v) : [...S[d.g], d.v]; }
  else if (b.id === 'f-open') S.open = !S.open; else if ('kind' in d) S.kind = d.kind; else if ('st' in d) S.st = d.st; else if ('who' in d) S.who = d.who; else return;
  limit = 24; peek(null); S.sel = null; refresh();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('panel').hidden) { panel(false); $('fold').focus(); } });
let qT = 0; $('q').addEventListener('input', e => { S.q = e.target.value; clearTimeout(qT); qT = setTimeout(() => { limit = 24; refresh(); }, 130); });
$('city').addEventListener('change', e => { setCity(e.target.value); refresh(); if (S.view === 'list') scrollTo(0, 0); });
$('area').addEventListener('change', e => {
  S.area = e.target.value; limit = 24; refresh(); if (S.view !== 'map') return; const a = shown.filter(p => p.lat != null); if (!a.length) return;
  whenMap(() => map.fitBounds([[Math.min(...a.map(p => p.lng)), Math.min(...a.map(p => p.lat))], [Math.max(...a.map(p => p.lng)), Math.max(...a.map(p => p.lat))]], {padding:60, maxZoom:15.5}));
});
$('sort').addEventListener('change', e => { S.sort = e.target.value; refresh(); });
new ResizeObserver(size).observe($('head')); addEventListener('resize', size);

/* ---------- lưu trữ ---------- */
function warn(t) { $('warn').textContent = t; $('warn').hidden = !t; }
// bản web công khai chạy ngoài Claude: playlist nằm trong trình duyệt của từng người
const KEY = 'quan-ruot';
function localDb() {
  let cb; const load = () => new Map(JSON.parse(localStorage.getItem(KEY) || '[]')), tell = () => cb && cb({docs:[...load()].map(([id, b]) => ({id, data:() => b})), metadata:{fromCache:false}});
  const put = m => { localStorage.setItem(KEY, JSON.stringify([...m])); tell(); }; localStorage.setItem(KEY + '-t', '1'); load(); addEventListener('storage', e => { if (e.key === KEY) tell(); });
  return {collection:() => ({onSnapshot(f) { cb = f; tell(); }}), all:put, doc:path => { const id = path.slice(7); return {
    async set(d) { put(load().set(id, d)); }, async update(d) { const m = load(); if (!m.has(id)) throw Error('missing'); put(m.set(id, merge(m.get(id), d))); }, async delete() { const m = load(); m.delete(id); put(m); }}; }};
}
// gửi playlist qua link: quán gợi ý chỉ cần mã, quán tự thêm thì kèm thông tin
const OWN = ['name', 'kind', 'city', 'cuisine', 'addr', 'hours', 'price', 'priceText', 'use', 'style', 'lat', 'lng', 'ward', 'area'];
function packList() {
  const a = [...mine.values()].filter(p => stOf(p, me)).map(p => { const o = {i:p.id, s:stOf(p, me) === 'been' ? 1 : 0, r:rateOf(p, me) || undefined, n:noteOf(p, me) || undefined}; if (!picks.some(x => x.id === p.id)) o.p = Object.fromEntries(OWN.filter(k => p[k] != null && p[k] !== '').map(k => [k, p[k]])); return o; });
  let b = ''; for (const c of new TextEncoder().encode(JSON.stringify(a))) b += String.fromCharCode(c);
  return location.href.split('#')[0] + '#p=' + btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function readList(t) {
  const a = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))), out = new Map(), str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
  if (!Array.isArray(a)) throw Error('bad');
  for (const x of a.slice(0, 1000)) {
    if (!x || !/^[gm]-[a-z0-9-]{1,80}$/.test(x.i)) continue; let b = picks.find(p => p.id === x.i);
    if (!b) { const p = x.p; if (!p || !str(p.name, 120)) continue; const at = Number.isFinite(p.lat) && Number.isFinite(p.lng) && Math.abs(p.lat) <= 90 && Math.abs(p.lng) <= 180;
      b = {name:str(p.name, 120), kind:KIND[p.kind] ? p.kind : 'r', city:CITY[p.city] ? p.city : '', price:PRICE[p.price] ? p.price : null, use:Array.isArray(p.use) ? p.use.filter(k => USE[k]) : [], style:Array.isArray(p.style) ? p.style.filter(k => STYLE[k]) : [], lat:at ? p.lat : null, lng:at ? p.lng : null};
      for (const k of ['cuisine', 'addr', 'hours', 'priceText', 'ward', 'area']) b[k] = str(p[k], 200); if (b.hours && !slots(b.hours)) b.hours = ''; }
    const {id: _i, ...body} = b; out.set(x.i, {body, s:x.s ? 'been' : 'want', r:[1, 2, 3, 4, 5].includes(x.r) ? x.r : 0, n:str(x.n, 2000)});
  }
  return out;
}
function takeList() {
  const t = location.hash.match(/^#p=([\w-]+)$/); if (!t || !db?.all) return; let got; history.replaceState(null, '', location.pathname + location.search);
  try { got = readList(t[1]); } catch { return toast('Link playlist bị thiếu hoặc hỏng. Nhờ bạn mình gửi lại.'); }
  const w = other(), m = new Map([...mine].map(([id, {id: _i, ...p}]) => [id, p]));
  for (const [id, p] of m) if (!got.has(id) && stOf(p, w)) { if (stOf(p, me)) m.set(id, merge(p, {saved:{[w]:''}, ratings:{[w]:0}, notes:{[w]:''}})); else m.delete(id); }
  let n = got.size; for (const [id, x] of got) m.set(id, merge(m.get(id) || {...x.body, by:w}, {saved:{[w]:x.s}, at:{[w]:Date.now() + n--}, ratings:{[w]:x.r}, notes:{[w]:x.n}}));
  try { db.all(m); } catch { return toast('Trình duyệt không cho lưu playlist này.'); }
  draft = null; S.sel = null; S.tab = 'mine'; S.who = got.size ? 'them' : ''; S.st = ''; setView('list'); toast(got.size ? 'Đã nhận playlist của bạn mình, ' + got.size + ' quán' : 'Playlist này chưa có quán nào.');
}
addEventListener('hashchange', takeList);
$('send').onclick = async () => {
  if (![...mine.values()].some(p => stOf(p, me))) return toast('Lưu ít nhất một quán rồi mới gửi được playlist.'); const url = packList();
  if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({title:'Playlist Quán Ruột', url}); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); toast('Đã chép link playlist, gồm cả điểm và ghi chú. Dán gửi cho bạn mình.'); } catch { prompt('Chép link này gửi cho bạn mình', url); }
};
async function startDb() {
  if (!window.claude) try { db = localDb(); } catch { db = null; warn('Trình duyệt đang chặn lưu dữ liệu nên chưa lưu được quán. Tắt chế độ ẩn danh rồi mở lại.'); dbState = 'off'; refreshView(); return; }
  if (db) { db.collection().onSnapshot(s => { mine = new Map(s.docs.map(d => [d.id, {...d.data(), id:d.id}])); dbState = 'on'; refreshView(); }); takeList(); return; }
  try { db = window.claude?.use ? await window.claude.use('db') : null; } catch { db = null; }
  try { const u = db && await window.claude.use('user'); if (u) { me = await u.isOwner() ? 'o' : 'g'; canWrite = me === 'o' || await u.canEdit(); } } catch {}
  if (!db) { dbState = 'off'; warn('Bản xem này không lưu được. Đăng nhập Claude rồi mở lại trang để lưu quán.'); refreshView(); return; }
  const slow = setTimeout(() => { if (dbState === 'wait') warn('Chưa kết nối được danh sách đã lưu. Trang vẫn đang thử lại.'); }, 10000);
  if (!canWrite) { dbState = 'off'; warn('Bạn đang ở quyền chỉ xem nên chưa có playlist riêng và chưa lưu được quán. Nhờ chủ trang mời lại với quyền Editor.'); refreshView(); return; }
  db.collection('places').onSnapshot(s => {
    if (s.metadata.fromCache && !s.docs.length) return;
    mine = new Map(s.docs.map(d => [d.id, {...d.data(), id:d.id}])); dbState = 'on'; clearTimeout(slow); warn(''); refreshView();
  }, () => { clearTimeout(slow); dbState = 'off'; db = null; warn('Mất kết nối với danh sách đã lưu. Tải lại trang trước khi lưu thêm.'); refreshView(); });
}

/* ---------- khởi động ---------- */
async function start(d) {
  const get = f => fetch(f).then(r => { if (!r.ok) throw 0; return r.json(); });
  try { [picks, credits] = await Promise.all([get('picks.json'), get('credits.json')]); } catch { warn('Chưa tải được danh sách gợi ý. Tải lại trang để thử lại.'); }
  $('city').innerHTML = Object.entries(CITY).map(([k, c]) => `<option value="${k}">${c.name}</option>`).join(''); $('quick').innerHTML = Object.entries(STYLE).slice(0, 4).map(([k, t]) => chip('style', k, t, STI[k])).join('');
  try { const c = localStorage.getItem('city'); if (CITY[c]) S.city = c; } catch {}
  if (d && d.S) { for (const k in S) if (k in d.S && Array.isArray(d.S[k]) === Array.isArray(S[k])) S[k] = d.S[k]; if (!CITY[S.city]) S.city = 'hcm'; $('q').value = S.q; $('sort').value = S.sort; }
  areas();
  $('foot').innerHTML = `<h2>Quán Ruột</h2><p>Sổ quán ăn và cafe riêng của tụi mình ở TP.HCM, Hà Nội, Đà Nẵng và Nha Trang. Gợi ý được tổng hợp tháng 12/2026 từ các bài giới thiệu công khai, nguồn ghi trong từng quán. Dịp, không gian và mức giá là phân loại theo mô tả trong bài. Ở TP.HCM, Hà Nội và Đà Nẵng, khu vực gọi theo tên quận cũ.</p><p>Ảnh trên thẻ là ảnh minh họa món, không chụp tại quán. Bản đồ và vị trí: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>, <a href="https://overturemaps.org" target="_blank" rel="noopener">Overture Maps</a>.</p><details><summary>Nguồn ${credits.length} ảnh</summary><p>Ảnh từ Flickr theo giấy phép <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a>, lấy qua bộ Open Images, đã cắt và thu nhỏ.</p><ul>${credits.map(c => `<li><a href="${h(/^https:\/\//.test(c[2]) ? c[2] : '#')}" target="_blank" rel="noopener">${h(c[0] || 'Ảnh')}</a>, ${h(c[1])}</li>`).join('')}</ul></details>`;
  if (d && d.draft) showForm(d.draft); else if (S.sel && find(S.sel)) openPlace(S.sel); else { S.sel = null; go('browse'); }
  refresh(); startDb();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => { readForm(); flush(); return {S, draft}; });
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
