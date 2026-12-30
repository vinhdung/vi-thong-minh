// ================= Ghi nhanh bằng một câu: "ăn trưa 45k momo hôm qua" (phân tích ngay trên máy) =================
const SAY_CATS = {
  c_food: 'ăn sáng,ăn trưa,ăn tối,ăn uống,ăn,cơm,phở,bún,bánh mì,mì,lẩu,nhậu,đồ ăn,quán,nhà hàng,xôi,cháo,bia,grabfood,shopeefood',
  c_market: 'đi chợ,chợ,siêu thị,rau,thịt,cá,trái cây,hoa quả,gạo,sữa,winmart,coopmart,bách hoá xanh,bách hóa xanh',
  c_move: 'đổ xăng,xăng,taxi,grab,gửi xe,rửa xe,sửa xe,xe buýt,vé xe,đi lại,phí đường bộ,thay dầu,be',
  c_house: 'tiền nhà,thuê nhà,sửa nhà,chung cư,phí quản lý', c_bill: 'tiền điện,tiền nước,điện nước,internet,wifi,tiền mạng,truyền hình',
  c_phone: 'điện thoại,tiền điện thoại,nạp điện thoại,nạp thẻ,cước,4g,5g', c_health: 'thuốc,khám,khám bệnh,bệnh viện,nha khoa,xét nghiệm',
  c_kids: 'học phí con,bỉm,tã,sữa bột,đồ chơi,cho con,tiền học con', c_insur: 'bảo hiểm', c_edu: 'học phí,khoá học,khóa học,sách,học',
  c_shop: 'mua sắm,quần áo,quần,giày,dép,shopee,lazada,tiki,mỹ phẩm', c_fun: 'xem phim,phim,karaoke,game,netflix,spotify,giải trí',
  c_coffee: 'cà phê,cafe,cf,coffee,trà sữa,trà đá,trà chanh,nước mía,highlands,sinh tố', c_travel: 'du lịch,khách sạn,vé máy bay,homestay',
  c_beauty: 'cắt tóc,gội đầu,làm đẹp,gym,spa,thể thao,sân bóng,nail', c_gift: 'đám cưới,mừng cưới,phúng viếng,đám ma,sinh nhật,quà,hiếu hỉ,lì xì,biếu',
  c_charity: 'từ thiện,ủng hộ,quyên góp', c_saving: 'tiết kiệm,gửi tiết kiệm', c_invest: 'đầu tư,mua vàng,cổ phiếu,chứng chỉ quỹ',
  c_salary: 'lương,tiền lương', c_bonus: 'thưởng,tiền thưởng', c_biz: 'bán,bán hàng,làm thêm,kinh doanh', c_interest: 'lãi,tiền lãi,cổ tức,lãi tiết kiệm', c_given: 'được tặng,được cho,lì xì,mừng tuổi'
};
const SAY_BANKS = [['vcb', 'vietcombank'], ['tcb', 'techcombank'], ['vtb', 'vietinbank'], ['mb', 'mbbank', 'mb bank'], ['acb'], ['bidv'], ['agribank', 'agri'], ['tpb', 'tpbank'], ['vpb', 'vpbank'], ['vib'], ['shb'], ['sacombank', 'stb'], ['momo'], ['zalopay', 'zalo pay'], ['viettel money', 'viettelpay'], ['vnpay'], ['tien mat', 'tm', 'cash']];
const sayTokens = s => [...s.matchAll(/[\p{L}\p{N}]+/gu)].map(m => ({ w: m[0].toLowerCase(), p: plain(m[0]), i: m.index, e: m.index + m[0].length }));
/* Tìm cụm từ: chữ có dấu phải đúng dấu ("bạn" không khớp "bán"), chữ gõ không dấu thì khớp bản không dấu */
function sayFind(toks, phrase, loose) {
  const ws = phrase.normalize('NFC').toLowerCase().split(' ');
  for (let i = 0; i + ws.length <= toks.length; i++) if (ws.every((w, j) => { const t = toks[i + j]; return t.w === w || ((loose || t.w === t.p) && t.p === plain(w)); })) return { at: i, n: ws.length, i: toks[i].i, e: toks[i + ws.length - 1].e };
  return null;
}
function sayAmount(p) {
  const N = '(\\d+(?:[.,]\\d+)*)', B = '(?<![\\p{L}\\p{N}.,/])', E = '(?![\\p{L}\\p{N}])', dec = x => /^\d+[.,]\d{1,2}$/.test(x) ? parseFloat(x.replace(',', '.')) : +x.replace(/[.,]/g, ''), D = '(?:\\s*(?:dong|vnd|d))?';
  const tail = (x, unit) => x ? +x * unit / Math.pow(10, x.length) : 0; // 1tr2 = 1,2 triệu; 1tr25 = 1,25 triệu
  const rules = [
    [`${B}${N}\\s*(ty|ti|trieu|tr|cu)(?:\\s*(ruoi)|\\s*${N}\\s*(trieu|tr|nghin|ngan|k)|\\s*(\\d{1,3}))?${D}${E}`, m => { const u = m[2][0] === 't' && m[2].length === 2 && m[2] !== 'tr' ? 1e9 : 1e6; return dec(m[1]) * u + (m[3] ? u / 2 : m[4] ? dec(m[4]) * (m[5][0] === 't' ? 1e6 : 1e3) : tail(m[6], u)); }],
    [`${B}${N}\\s*tram(?:\\s*(ruoi)|\\s*(\\d{1,2}))?(?:\\s*(?:nghin|ngan|k))?${D}${E}`, m => (dec(m[1]) * 100 + (m[2] ? 50 : +(m[3] || 0))) * 1e3],
    [`${B}${N}\\s*(?:k|nghin|ngan|ng)${D}${E}`, m => dec(m[1]) * 1e3],
    [`${B}(\\d{1,3}(?:[.,]\\d{3})+|\\d{4,})${D}${E}`, m => +m[1].replace(/[.,]/g, '')],
    [`${B}(\\d{1,3})(?=\\s*$)`, m => +m[1] * 1e3] // "ăn trưa 45" hiểu là 45 nghìn
  ];
  for (const [re, f] of rules) { const m = p.match(new RegExp(re, 'u')); if (m) return { v: Math.round(f(m)), i: m.index, e: m.index + m[0].length }; }
  return null;
}
function sayParse(text) {
  let s = ' ' + String(text || '').normalize('NFC').replace(/\s+/g, ' ').trim() + ' ';
  const r = { amount: 0, note: '' }, cut = x => { s = s.slice(0, x.i) + ' '.repeat(x.e - x.i) + s.slice(x.e); };
  // Ngày
  const dm = plain(s).match(/(?<![\d.,/])(?:ngay\s+)?(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?(?![\d/])/);
  if (dm) {
    const y = dm[3] ? (dm[3].length === 2 ? 2000 : 0) + +dm[3] : +today().slice(0, 4), mk = y => `${y}-${pad2(+dm[2])}`;
    if (+dm[2] >= 1 && +dm[2] <= 12 && +dm[1] >= 1 && +dm[1] <= daysInMonth(mk(y))) { let d = `${mk(y)}-${pad2(+dm[1])}`; if (!dm[3] && d > today()) d = `${mk(y - 1)}-${pad2(Math.min(+dm[1], daysInMonth(mk(y - 1))))}`; r.date = d; cut({ i: dm.index, e: dm.index + dm[0].length }); }
  } else for (const [w, n] of [['hôm nay', 0], ['hôm qua', -1], ['tối qua', -1], ['hôm kia', -2]]) { const m = sayFind(sayTokens(s), w); if (m) { r.date = addDays(today(), n); cut(m); break; } }
  // Số tiền
  const a = sayAmount(plain(s)); if (a) { r.amount = a.v; cut(a); }
  // Ví: tên ví đầy đủ hoặc tên ngân hàng quen thuộc
  const found = [];
  for (const w of activeWallets()) {
    const nm = plain(w.name).replace(/[^a-z0-9]+/g, ' ').trim(), alias = SAY_BANKS.find(b => b.some(x => ` ${nm} `.includes(` ${x} `))) || (w.type === 'cash' ? SAY_BANKS[SAY_BANKS.length - 1] : []);
    for (const x of [nm, ...alias]) { const m = x && sayFind(sayTokens(s), x, true); if (m) { found.push({ w, len: x.length, ...m }); break; } }
  }
  found.sort((x, y) => y.len - x.len || x.i - y.i);
  const ws = found.filter((f, k) => !found.slice(0, k).some(g => f.i < g.e && g.i < f.e)).slice(0, 2).sort((x, y) => x.i - y.i);
  const has = w => !!sayFind(sayTokens(s), w), first = sayTokens(s)[0]?.w || '';
  const cash = activeWallets().find(w => w.type === 'cash');
  if (ws.length === 2 && (has('chuyển') || has('rút') || has('nạp'))) {
    const rev = has('nạp') || /(?<![\p{L}])(vao|sang|den|qua)\s*$/u.test(plain(s.slice(0, ws[0].i))); // "nạp momo từ vcb", "chuyển sang momo từ vcb"
    Object.assign(r, { type: 'transfer', walletId: ws[rev ? 1 : 0].w.id, toWalletId: ws[rev ? 0 : 1].w.id, categoryId: null });
  } else if (ws.length === 1 && first && ['rút', 'rut'].includes(first) && cash && ws[0].w.id !== cash.id) Object.assign(r, { type: 'transfer', walletId: ws[0].w.id, toWalletId: cash.id, categoryId: null });
  else if (ws.length) r.walletId = ws[0].w.id;
  for (const f of r.type === 'transfer' ? ws : ws.slice(0, 1)) {
    const pre = plain(s.slice(0, f.i)).match(/(?<![\p{L}])(?:(?:bang|tu|qua|vao|sang|den)(?:\s+(?:vi|the|tai khoan))?|vi|the)\s*$/u); cut({ i: pre ? pre.index : f.i, e: f.e });
  }
  r.note = s.replace(/\s+/g, ' ').trim().replace(/^[,.;:\-\s]+|[,.;:\-\s]+$/g, ''); if (r.note) r.note = r.note[0].toUpperCase() + r.note.slice(1);
  r.note = r.note.slice(0, 120);
  if (r.type === 'transfer') return r;
  // Thu hay chi
  const toks = sayTokens(r.note), f = w => sayFind(toks, w), spend = ['mua', 'trả', 'đóng', 'ăn', 'uống', 'cho', 'biếu', 'tặng', 'gửi', 'nạp'].some(w => f(w)?.at === 0);
  const old = [...S.transactions].filter(t => t.note && t.type !== 'transfer' && !cat(t.categoryId).system).sort((x, y) => x.date < y.date ? 1 : -1), pn = plain(r.note);
  const same = pn && old.find(t => plain(t.note) === pn && catsOf(t.type).some(c => c.id === t.categoryId));
  const income = !spend && (['lương', 'thưởng', 'lãi', 'được tặng', 'được cho', 'hoàn tiền', 'cổ tức', 'thu nhập'].some(f) || toks.some(t => t.w === 'bán') || (f('nhận')?.at === 0 && !f('nhận hàng')));
  r.type = same ? same.type : income ? 'income' : 'expense';
  // Danh mục: ghi chú đã từng dùng → tên / từ khoá dài nhất → từ giống trong các ghi chú cũ
  if (same) r.categoryId = same.categoryId;
  else {
    let best = 0;
    for (const c of catsOf(r.type)) for (const k of [...c.name.split(/[,/&]/), ...(SAY_CATS[c.id] || '').split(',')].map(x => x.trim()).filter(Boolean)) if (k.length > best && f(k)) { best = k.length; r.categoryId = c.id; }
    if (!r.categoryId) {
      const votes = {}, words = toks.map(t => t.p).filter(w => w.length > 2 && !/^\d+$/.test(w) && !['mua', 'tra', 'cho', 'tien', 'voi', 'them', 'dong', 'nhan'].includes(w));
      for (const t of old.slice(0, 1000)) if (t.type === r.type) { const o = plain(t.note).split(/[^a-z0-9]+/); const n = words.filter(w => o.includes(w)).length; if (n && n * 2 >= words.length) votes[t.categoryId] = (votes[t.categoryId] || 0) + n; }
      r.categoryId = Object.entries(votes).filter(([id]) => catsOf(r.type).some(c => c.id === id)).sort((x, y) => y[1] - x[1])[0]?.[0] || null;
    }
  }
  return r;
}
const sayBox = ph => `<div class="say"><input data-say enterkeyhint="go" autocomplete="off" maxlength="160" placeholder="${ph}" aria-label="Ghi nhanh bằng một câu"><button data-a="sayGo">Điền</button></div>`;
A.sayOpen = () => { F().say = !F().say; rerenderSheet(); if (F().say) SH[SH.length - 1].el.querySelector('[data-say]')?.focus(); };
A.sayGo = () => {
  const box = (SH.length ? SH[SH.length - 1].el : $('#app')).querySelector('[data-say]'), text = box?.value.trim();
  if (!text) { box?.focus(); return toast('Gõ hoặc đọc một câu, ví dụ: ăn trưa 45k momo', 3000); }
  const r = sayParse(text); box.blur();
  if (SH.length) { Object.assign(F(), { toWalletId: null, categoryId: null }, r, { say: false }); rerenderSheet(); }
  else { box.value = ''; openTxForm(r); }
  const miss = [!r.amount && 'số tiền', r.type !== 'transfer' && !r.categoryId && 'danh mục'].filter(Boolean);
  toast(miss.length ? `Chưa nhận ra ${miss.join(' và ')}, bạn chọn thêm nhé` : 'Đã điền sẵn, kiểm tra rồi bấm Lưu', 3000);
};
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.target.dataset?.say !== undefined) { e.preventDefault(); A.sayGo(); } });
