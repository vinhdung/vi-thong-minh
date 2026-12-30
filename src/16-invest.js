// ================= Danh mục đầu tư: tự nhập giá, tính lãi lỗ theo giá vốn bình quân =================
// holding: { id, name, kind, unit, prices: [{ d, p }], lots: [{ id, side: 'buy'|'sell', date, qty, price, fee, src, txId, at }] }
const HOLD_KINDS = { stock: ['Cổ phiếu', '📈', '#4f46e5', 'cp'], gold: ['Vàng', '🪙', '#d97706', 'chỉ'], fund: ['Chứng chỉ quỹ', '📊', '#059669', 'ccq'], other: ['Khác', '💼', '#64748b', 'đơn vị'] };
const hk = h => HOLD_KINDS[h.kind] || HOLD_KINDS.other;
const fmtQty = q => (Math.round(q * 1e6) / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 6 });
/* "1.000" = một nghìn, "0,5" và "0.5" = nửa, "1.234,5" = 1234,5 */
function parseQty(s) {
  s = String(s ?? '').trim().replace(/\s/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if (/^[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  return /^\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
}
const lotCash = l => l.side === 'buy' ? Math.round(l.qty * l.price) + (l.fee || 0) : Math.round(l.qty * l.price) - (l.fee || 0);
const lotsOf = h => [...(h.lots || [])].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.side !== b.side ? (a.side === 'buy' ? -1 : 1) : (a.at || 0) - (b.at || 0));
function priceAt(h, upto = today()) {
  let best = null; // cùng ngày thì giá cập nhật tay được ưu tiên hơn giá mua bán
  for (const x of [...lotsOf(h).map(l => ({ d: l.date, p: l.price })), ...(h.prices || [])]) if (x.d <= upto && (!best || x.d >= best.d)) best = x;
  return best;
}
/* Vị thế đến ngày `upto`; ok = false nếu có lúc bán nhiều hơn số đang có */
function holdPos(h, upto = today()) {
  let qty = 0, cost = 0, realized = 0, ok = true;
  for (const l of lotsOf(h)) {
    if (upto && l.date > upto) break;
    if (l.side === 'buy') { qty += l.qty; cost += lotCash(l); continue; }
    if (l.qty > qty + 1e-9) ok = false;
    const c = qty > 0 ? cost * Math.min(1, l.qty / qty) : 0; realized += lotCash(l) - c; cost -= c; qty -= l.qty;
    if (qty < 1e-9) { qty = 0; cost = 0; }
  }
  const pr = priceAt(h, upto || '9999'), value = pr ? Math.round(qty * pr.p) : 0;
  return { qty, cost: Math.round(cost), realized: Math.round(realized), value, gain: value - Math.round(cost), price: pr?.p || 0, priceDate: pr?.d, ok };
}
const investTotal = (upto = today()) => sum(S.holdings, h => holdPos(h, upto).value);
const pctText = (g, c) => c > 0 ? ` (${g >= 0 ? '+' : ''}${(g / c * 100).toFixed(1).replace('.', ',')}%)` : '';
const gainTag = (g, c) => `<b class="${g >= 0 ? 'inc' : 'exp'}">${money(g, { sign: true })}${UI.hide ? '' : pctText(g, c)}</b>`;

PAGES.invest = () => {
  let out = hdr('Đầu tư', { right: `<button class="iconbtn" data-a="editHold" aria-label="Thêm mới">${ico('＋')}</button>` });
  const list = S.holdings.map(h => ({ h, p: holdPos(h) })).sort((a, b) => b.p.value - a.p.value);
  if (!list.length) return out + emptyBox('📈', 'Chưa có khoản đầu tư nào.', `<button class="btn" data-a="editHold">${ico('＋')} Thêm khoản đầu tư</button>`);
  const v = sum(list, x => x.p.value), c = sum(list, x => x.p.cost), r = sum(list, x => x.p.realized);
  out += `<div class="card"><div class="muted small">Giá trị hiện tại</div><b style="font-size:24px">${money(v)}</b>
    <div class="stat"><span>Vốn đang đầu tư</span><b>${money(c)}</b></div><div class="stat"><span>Lãi/lỗ tạm tính</span>${gainTag(v - c, c)}</div>${r ? `<div class="stat"><span>Lãi/lỗ đã chốt</span>${gainTag(r, 0)}</div>` : ''}</div>`;
  if (list.some(x => x.p.qty)) out += `<button class="btn sec" data-a="editPrices">${ico('✏️')} Cập nhật giá</button>`;
  const row = ({ h, p }) => { const old = p.qty && p.priceDate ? daysBetween(p.priceDate, today()) : 0; return `<button class="item chev" data-a="openHold" data-id="${h.id}">${icBox(hk(h)[1], hk(h)[2])}<span class="mid"><div class="t">${esc(h.name)}</div><div class="s">${p.qty ? `${UI.hide ? '•••' : fmtQty(p.qty)} ${esc(h.unit)} · <span style="white-space:nowrap">giá ${money(p.price)}</span>${old > 7 ? ` <span class="badge orange">Giá cũ ${old} ngày</span>` : ''}` : 'Đã bán hết'}</div></span><span class="r">${money(p.value)}<div class="s">${p.qty ? gainTag(p.gain, p.cost) : gainTag(p.realized, 0)}</div></span></button>`; };
  return out + `<div class="list">${list.map(row).join('')}</div><p class="note">Giá do bạn tự nhập nên app chạy không cần mạng. Tài sản ròng tính theo giá trị hiện tại ở đây.</p>`;
};
function lotFields(s) {
  const pot = savedMap()['c:c_invest'] || 0, buy = s.side === 'buy';
  return `<div class="field">${frow('Số lượng', `<input data-f="qty" inputmode="decimal" value="${esc(String(s.qty ?? ''))}" placeholder="VD: 100 hoặc 0,5">`)}
    ${frow(`Giá ${buy ? 'mua' : 'bán'} 1 ${esc(s.unit || 'đơn vị')}`, moneyInput('price', s.price))}${frow(buy ? 'Phí' : 'Phí, thuế', moneyInput('fee', s.fee))}${frow('Ngày', `<input type="date" data-f="date" value="${s.date}">`)}</div>
    <div class="sec-t">${buy ? 'Tiền mua lấy từ' : 'Tiền bán về ví'}</div>${walletPick('src', s.src === 'saved' ? '#' : s.src, { none: true })}
    ${buy && pot > 0 ? `<button class="btn sec sm" data-a="pickW" data-k="src" data-v="saved" style="${s.src === 'saved' ? 'outline:2px solid var(--primary)' : ''}">🐷 Đã ghi chi “Đầu tư” trước đây (${moneyText(pot)})</button>` : ''}
    <p class="note">${buy ? 'Chọn ví: app ghi một khoản chi “Đầu tư” và cộng khoản này vào tài sản. Chọn <b>Không ghi ví</b> nếu đã mua trước khi dùng app.' + (pot > 0 ? ' Nếu tiền mua đã từng ghi chi vào danh mục Đầu tư, chọn nút 🐷 để không bị tính 2 lần.' : '') : 'Tiền bán về ví không tính là thu nhập; lãi lỗ xem ở mục Đầu tư.'}</p>`;
}
function openHoldForm(id) {
  const h = id && S.holdings.find(x => x.id === id);
  openSheet(s => shHead(s.id ? 'Sửa khoản đầu tư' : 'Thêm khoản đầu tư', 'saveHold') + `
    <div class="seg">${Object.entries(HOLD_KINDS).map(([k, v]) => `<button class="${s.kind === k ? 'on' : ''}" data-a="holdKind" data-v="${k}">${v[0] === 'Chứng chỉ quỹ' ? 'CC quỹ' : v[0]}</button>`).join('')}</div>
    <div class="field">${frow('Tên / mã', `<input data-f="name" value="${esc(s.name)}" placeholder="VD: FPT, Vàng nhẫn 9999" maxlength="60">`)}${frow('Đơn vị', `<input data-f="unit" value="${esc(s.unit)}" maxlength="12">`)}</div>
    ${s.id ? '' : `<div class="sec-t">Lần mua đầu tiên</div>${lotFields(s)}`}
    <button class="btn" data-a="saveHold">${ico('💾')} Lưu</button>`,
    h ? { id, name: h.name, kind: h.kind, unit: h.unit } : { side: 'buy', kind: 'stock', name: '', unit: 'cp', qty: '', price: 0, fee: 0, date: today(), src: null });
}
function openLot(id, side) {
  const h = S.holdings.find(x => x.id === id), p = holdPos(h);
  openSheet(s => shHead(`${side === 'buy' ? 'Mua thêm' : 'Bán'} ${esc(h.name)}`, 'saveLot') + (side === 'sell' ? `<p class="note">Đang có ${fmtQty(p.qty)} ${esc(h.unit)}.</p>` : '') + lotFields(s) + `<button class="btn" data-a="saveLot">${ico('💾')} Lưu</button>`,
    { hid: id, side, unit: h.unit, qty: '', price: p.price, fee: 0, date: today(), src: defaultWallet() });
}
function openHold(id) {
  openSheet(s => {
    const h = S.holdings.find(x => x.id === s.id); if (!h) return '';
    const p = holdPos(h), st = (l, v) => `<div class="stat"><span>${l}</span>${v}</div>`;
    return shHead(esc(h.name), null, '', 'Đóng') + `<div class="card">${st('Đang có', `<b>${UI.hide ? '•••' : fmtQty(p.qty)} ${esc(h.unit)}</b>`)}${st('Giá vốn bình quân', `<b>${money(p.qty ? Math.round(p.cost / p.qty) : 0)}</b>`)}
      ${st(`Giá hiện tại${p.priceDate ? ' · ' + dshort(p.priceDate) : ''}`, `<b>${money(p.price)}</b>`)}${st('Giá trị', `<b>${money(p.value)}</b>`)}${st('Lãi/lỗ tạm tính', gainTag(p.gain, p.cost))}${p.realized ? st('Lãi/lỗ đã chốt', gainTag(p.realized, 0)) : ''}</div>
      <div class="grid2"><button class="btn" data-a="lotBuy">Mua thêm</button><button class="btn sec" data-a="lotSell" ${p.qty ? '' : 'disabled'}>Bán</button></div>
      ${p.qty ? `<button class="btn sec sm" data-a="editPrices">${ico('✏️')} Cập nhật giá</button>` : ''}
      <div class="sec-t">Lịch sử mua bán</div><div class="list">${lotsOf(h).reverse().map(l => `<div class="item"><span class="mid"><div class="t">${l.side === 'buy' ? 'Mua' : 'Bán'} ${UI.hide ? '•••' : fmtQty(l.qty)} × ${money(l.price)}</div><div class="s">${dshort(l.date)} · ${l.side === 'buy' ? 'hết' : 'thu'} ${money(lotCash(l))}${l.fee ? `, gồm phí ${money(l.fee)}` : ''} · ${l.src === 'saved' ? 'từ tiền Đầu tư đã ghi' : esc(wal(l.src).name)}</div></span><button class="swipe-del" data-a="delLot" data-v="${l.id}">Xoá</button></div>`).join('')}</div>
      <div class="grid2"><button class="btn sec sm" data-a="editHold" data-id="${h.id}">${ico('✏️')} Sửa tên</button><button class="btn danger sm" data-a="delHold">${ico('🗑️')} Xoá</button></div>
      <p class="note">Cổ tức tiền mặt: ghi như một khoản thu bình thường.</p>`;
  }, { id });
}
function openPrices() {
  const hs = S.holdings.filter(h => holdPos(h).qty > 0);
  openSheet(s => shHead('Cập nhật giá', 'savePrices') + `<div class="field">${frow('Giá ngày', `<input type="date" data-f="date" max="${today()}" value="${s.date}">`)}</div>
    <div class="field">${hs.map(h => frow(`${esc(h.name)}`, `<input data-cb="${h.id}" data-money inputmode="numeric" value="${fmtInput(s.b[h.id])}" placeholder="0">`)).join('')}</div>
    <p class="note">Nhập giá 1 đơn vị bằng đồng, ví dụ cổ phiếu 95,2 trên bảng giá thì nhập 95.200.</p><button class="btn" data-a="savePrices">${ico('💾')} Lưu</button>`,
    { date: today(), b: Object.fromEntries(hs.map(h => [h.id, holdPos(h).price])) });
}
/* Kiểm tra và ghi một lần mua/bán cùng giao dịch ví đi kèm; trả về lỗi hoặc '' ; null = người dùng bấm Huỷ */
async function addLot(h, s, isNew) {
  const qty = parseQty(s.qty), l = { id: uid(), side: s.side, date: s.date || today(), qty, price: s.price || 0, fee: s.fee || 0, src: s.src || null, at: Date.now() };
  if (!(qty > 0)) return 'Nhập số lượng, ví dụ 100 hoặc 0,5';
  if (!(l.price > 0)) return 'Nhập giá';
  if (l.date > today()) return 'Ngày mua bán không được ở tương lai';
  const cash = lotCash(l); if (!(cash > 0)) return 'Phí lớn hơn số tiền bán';
  const next = Object.assign({}, h, { lots: [...(h.lots || []), l] });
  if (!holdPos(next, '').ok) return `Không đủ ${h.unit} để bán vào ngày này`;
  if (l.src === 'saved' && cash > (savedMap()['c:c_invest'] || 0)) return `Tiền Đầu tư đã ghi chỉ còn ${moneyText(savedMap()['c:c_invest'] || 0)}`;
  if (!confirm(`${l.side === 'buy' ? 'Mua' : 'Bán'} ${fmtQty(qty)} ${h.unit} ${h.name} giá ${moneyText(l.price)}?\n\n${l.side === 'buy' ? 'Tổng chi' : 'Thu về'}: ${moneyText(cash)}${l.src === 'saved' ? ' (từ tiền Đầu tư đã ghi)' : l.src ? ` (ví ${wal(l.src).name})` : ' (không ghi ví)'}`)) return null;
  if (l.side === 'buy' && l.src && l.src !== 'saved' && !(await walletWarnOk(l.src, cash))) return null;
  if (l.src) {
    const pot = l.src === 'saved', buy = l.side === 'buy';
    if (buy && !pot && !S.categories.some(c => c.id === 'c_invest')) await save('categories', Object.assign({}, defaultCategories().find(c => c.id === 'c_invest'), { hidden: true }));
    const tx = { id: uid(), type: buy && !pot ? 'expense' : 'income', amount: cash, walletId: pot ? null : l.src, toWalletId: null, categoryId: pot ? 'c_save_in' : buy ? 'c_invest' : 'c_inv_sell', date: l.date, note: `${buy ? 'Mua' : 'Bán'} ${fmtQty(qty)} ${h.unit} ${h.name}`, holdId: h.id, createdAt: Date.now() };
    if (pot) tx.srcCat = 'c_invest';
    await save('transactions', tx); l.txId = tx.id;
  }
  next.lots[next.lots.length - 1] = l; await save('holdings', next); return '';
}
async function dropLot(h, l) {
  const next = Object.assign({}, h, { lots: h.lots.filter(x => x.id !== l.id) });
  if (!holdPos(next, '').ok) { toast('Lần mua này đã có phần được bán. Hãy xoá lần bán trước.', 4000); return false; }
  await save('holdings', next); return true;
}
Object.assign(A, {
  editHold: d => openHoldForm(d.id), openHold: d => openHold(d.id), editPrices: () => openPrices(),
  holdKind: d => { const s = F(), old = hk(s)[3]; if (!s.unit || s.unit === old) s.unit = HOLD_KINDS[d.v][3]; s.kind = d.v; rerenderSheet(); },
  lotBuy: () => openLot(F().id, 'buy'), lotSell: () => openLot(F().id, 'sell'),
  saveHold: async () => {
    const s = F(), name = (s.name || '').trim(), unit = (s.unit || '').trim() || hk(s)[3]; if (!name) return toast('Nhập tên hoặc mã');
    if (s.id) await save('holdings', Object.assign({}, S.holdings.find(x => x.id === s.id), { name, unit, kind: s.kind }));
    else { const e = await addLot({ id: uid(), name, unit, kind: s.kind, prices: [], lots: [] }, s); if (e === null) return; if (e) return toast(e, 3000); }
    closeSheet(); if (SH.length) rerenderSheet(); render(); toast('✅ Đã lưu');
  },
  saveLot: async () => {
    const s = F(), e = await addLot(S.holdings.find(x => x.id === s.hid), s); if (e === null) return; if (e) return toast(e, 3000);
    closeSheet(); if (SH.length) rerenderSheet(); render(); toast('✅ Đã ghi');
  },
  savePrices: async () => {
    const s = F(), d = s.date || today(); if (d > today()) return toast('Ngày giá không được ở tương lai');
    for (const h of [...S.holdings]) { const p = s.b[h.id]; if (p > 0) await save('holdings', Object.assign({}, h, { prices: [...(h.prices || []).filter(x => x.d !== d), { d, p }].sort((a, b) => a.d < b.d ? -1 : 1) })); }
    closeSheet(); if (SH.length) rerenderSheet(); render(); toast('✅ Đã cập nhật giá');
  },
  delLot: d => withUndo('🗑️ Đã xoá lần mua bán', async () => {
    const h = S.holdings.find(x => x.id === F().id), l = h.lots.find(x => x.id === d.v); if (!confirm('Xoá lần mua bán này? Giao dịch ví đi kèm cũng bị xoá.')) return;
    if (await dropLot(h, l) && l.txId) await remove('transactions', l.txId); rerenderSheet(); render();
  }),
  delHold: () => withUndo('🗑️ Đã xoá khoản đầu tư', async () => {
    const id = F().id; if (!confirm('Xoá khoản đầu tư này cùng toàn bộ lịch sử? Các giao dịch ví đi kèm cũng bị xoá.')) return;
    for (const t of S.transactions.filter(t => t.holdId === id)) await remove('transactions', t.id);
    await remove('holdings', id); closeSheet(); render();
  })
});
