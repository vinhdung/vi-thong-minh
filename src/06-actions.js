// ================= Khoá PIN / Face ID =================
const LK = { mode: null, buf: '', first: '', onDone: null, hiddenAt: 0 };
async function hashPin(pin, salt) {
  const data = new TextEncoder().encode(salt + ':' + pin + ':vtm');
  if (crypto.subtle) { const h = await crypto.subtle.digest('SHA-256', data); return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join(''); }
  let h = 5381; for (const b of data) h = ((h << 5) + h + b) >>> 0; return 'x' + h.toString(16);
}
function showLock(mode, onDone) {
  LK.mode = mode; LK.buf = ''; LK.onDone = onDone || null;
  const titles = { unlock: 'Nhập mã PIN', verify: 'Nhập mã PIN hiện tại', set1: 'Tạo mã PIN 6 số', set2: 'Nhập lại mã PIN' };
  const canBio = mode === 'unlock' && S.settings.bioId && window.PublicKeyCredential;
  $('#lock').innerHTML = `<div style="font-size:46px">🔐</div><h2>${titles[mode]}</h2><div class="small" style="opacity:.85">Ví Thông Minh</div>
    <div class="dots" id="dots">${'<i></i>'.repeat(6)}</div>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-pin="${n}">${n}</button>`).join('')}
    <button class="no" data-pin="${canBio ? 'bio' : mode === 'unlock' ? '' : 'cancel'}">${canBio ? '🙂 Face ID' : mode === 'unlock' ? '' : 'Huỷ'}</button><button data-pin="0">0</button><button class="no" data-pin="del">⌫</button></div>
    ${mode === 'unlock' ? `<button style="color:#fff;opacity:.8;margin-top:22px;font-size:14px" data-pin="forgot">Quên mã PIN?</button>` : ''}`;
  $('#lock').classList.add('show');
  if (canBio) setTimeout(bioUnlock, 350);
}
function hideLock() { $('#lock').classList.remove('show'); LK.mode = null; }
function lockDots(shake) { const d = $('#dots'); if (!d) return; [...d.children].forEach((i, k) => i.classList.toggle('f', k < LK.buf.length)); if (shake) { d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); } }
async function pinKey(k) {
  if (k === '') return;
  if (k === 'cancel') { hideLock(); return; }
  if (k === 'bio') { bioUnlock(); return; }
  if (k === 'forgot') {
    alert('Mã PIN chỉ lưu trên máy, không thể khôi phục.\n\nNếu quên, bạn cần xoá app khỏi màn hình chính (dữ liệu sẽ mất) rồi cài lại và khôi phục từ file sao lưu iCloud Drive.');
    return;
  }
  if (k === 'del') { LK.buf = LK.buf.slice(0, -1); lockDots(); return; }
  if (LK.buf.length >= 6) return;
  LK.buf += k; lockDots(); haptic();
  if (LK.buf.length < 6) return;
  const pin = LK.buf;
  await new Promise(r => setTimeout(r, 120));
  if (LK.mode === 'unlock' || LK.mode === 'verify') {
    if (await hashPin(pin, S.settings.pinSalt) === S.settings.pinHash) { const cb = LK.onDone; hideLock(); cb && cb(); }
    else { LK.buf = ''; lockDots(true); }
  } else if (LK.mode === 'set1') { LK.first = pin; showLock('set2'); }
  else if (LK.mode === 'set2') {
    if (pin !== LK.first) { toast('Mã không khớp, thử lại'); showLock('set1'); return; }
    S.settings.pinSalt = uid(); S.settings.pinHash = await hashPin(pin, S.settings.pinSalt); await saveSettings();
    hideLock(); render(); toast('🔐 Đã bật khoá mã PIN');
  }
}
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function bioEnable() {
  try {
    const cred = await navigator.credentials.create({ publicKey: {
      challenge: crypto.getRandomValues(new Uint8Array(32)), rp: { name: 'Ví Thông Minh', id: location.hostname },
      user: { id: crypto.getRandomValues(new Uint8Array(16)), name: 'vi-thong-minh', displayName: 'Ví Thông Minh' },
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
      authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' }, timeout: 60000 } });
    S.settings.bioId = b64(cred.rawId); await saveSettings(); toast('🙂 Đã bật mở khoá Face ID');
  } catch (e) { toast('Không bật được Face ID trên thiết bị này'); }
  render();
}
async function bioUnlock() {
  try {
    await navigator.credentials.get({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), rpId: location.hostname,
      allowCredentials: [{ type: 'public-key', id: unb64(S.settings.bioId) }], userVerification: 'required', timeout: 60000 } });
    const cb = LK.onDone; hideLock(); cb && cb();
  } catch (e) { /* người dùng huỷ – dùng PIN */ }
}

// ================= Dữ liệu mẫu =================
async function sampleData() {
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rnd() * a.length)], r1k = (a, b) => Math.round((a + rnd() * (b - a)) / 1000) * 1000;
  const W = [
    { id: 'w_cash', name: 'Tiền mặt', type: 'cash', icon: '💵', color: '#10b981', initial: 2000000, includeTotal: true, order: 0 },
    { id: 'w_vcb', name: 'Vietcombank', type: 'bank', icon: '🏦', color: '#16a34a', initial: 18000000, includeTotal: true, order: 1 },
    { id: 'w_tcb', name: 'Techcombank', type: 'bank', icon: '🏦', color: '#ef4444', initial: 6000000, includeTotal: true, order: 2 },
    { id: 'w_momo', name: 'MoMo', type: 'ewallet', icon: '📲', color: '#ec4899', initial: 500000, includeTotal: true, order: 3 },
    { id: 'w_visa', name: 'Thẻ tín dụng', type: 'credit', icon: '💳', color: '#4f46e5', initial: 0, limit: 30000000, statementDay: 20, includeTotal: true, order: 4 }];
  for (const w of W) await save('wallets', Object.assign({ createdAt: today() }, wal(w.id).name !== '(đã xoá)' ? wal(w.id) : {}, w));
  const txs = []; const T = (type, amount, categoryId, walletId, date, note, toWalletId) => txs.push({ id: uid(), type, amount, categoryId, walletId, toWalletId: toWalletId || null, date, note: note || '', createdAt: Date.now() + txs.length });
  const start = addDays(today(), -80);
  for (let d = start; d <= today(); d = addDays(d, 1)) {
    const day = parseD(d).getDate(), wd = parseD(d).getDay();
    if (day === 5) { T('income', 25000000, 'c_salary', 'w_vcb', d, 'Lương tháng'); T('transfer', 4000000, null, 'w_vcb', d, 'Rút tiền mặt', 'w_cash'); T('expense', 5500000, 'c_house', 'w_vcb', d, 'Tiền thuê nhà'); T('expense', 2500000, 'c_saving', 'w_vcb', d, 'Gửi tiết kiệm'); T('expense', 2500000, 'c_invest', 'w_vcb', d, 'Mua chứng chỉ quỹ'); }
    if (day === 10) { T('expense', r1k(700000, 1100000), 'c_bill', 'w_momo', d, 'Điện nước'); T('expense', 220000, 'c_bill', 'w_momo', d, 'Internet'); T('transfer', 2500000, null, 'w_tcb', d, 'Nạp MoMo', 'w_momo'); }
    if (day === 15) { T('expense', 150000, 'c_phone', 'w_momo', d, 'Cước điện thoại'); T('income', r1k(1500000, 4000000), 'c_biz', 'w_tcb', d, 'Làm thêm dự án'); }
    if (day === 20) { T('transfer', 2000000, null, 'w_vcb', d, 'Rút tiền mặt', 'w_cash'); T('transfer', 1500000, null, 'w_vcb', d, 'Nạp MoMo', 'w_momo'); }
    if (day === 22) T('transfer', 7000000, null, 'w_vcb', d, 'Thanh toán thẻ tín dụng', 'w_visa');
    if (day === 25) T('expense', 260000, 'c_fun', 'w_visa', d, 'Netflix + Spotify');
    T('expense', r1k(35000, 65000), 'c_food', 'w_cash', d, pick(['Ăn sáng', 'Phở bò', 'Bánh mì']));
    if (rnd() < .8) T('expense', r1k(45000, 120000), 'c_food', pick(['w_cash', 'w_momo']), d, pick(['Ăn trưa', 'Cơm văn phòng', 'Bún chả']));
    if (rnd() < .55) T('expense', r1k(25000, 65000), 'c_coffee', 'w_momo', d, pick(['Cà phê', 'Trà sữa', 'Highlands']));
    if (wd === 0) T('expense', r1k(400000, 900000), 'c_market', 'w_visa', d, 'Siêu thị cuối tuần');
    if (wd === 3 || wd === 6) T('expense', r1k(70000, 120000), 'c_move', 'w_cash', d, 'Đổ xăng');
    if (rnd() < .12) T('expense', r1k(200000, 1500000), 'c_shop', 'w_visa', d, pick(['Quần áo', 'Đồ gia dụng', 'Shopee']));
    if (rnd() < .07) T('expense', r1k(300000, 800000), 'c_gift', 'w_cash', d, pick(['Đám cưới đồng nghiệp', 'Sinh nhật bạn']));
    if (rnd() < .05) T('expense', r1k(150000, 600000), 'c_health', 'w_cash', d, 'Thuốc, khám bệnh');
    if (rnd() < .06) T('expense', r1k(150000, 450000), 'c_edu', 'w_tcb', d, pick(['Sách', 'Khoá học online']));
    if (wd === 6 && rnd() < .5) T('expense', r1k(250000, 700000), 'c_fun', 'w_tcb', d, pick(['Xem phim', 'Ăn tối cuối tuần', 'Karaoke']));
  }
  await DB.bulk('transactions', txs); S.transactions.push(...txs);
  const g1 = { id: uid(), name: 'Quỹ dự phòng 6 tháng', icon: '🛡️', color: '#10b981', target: 90000000, deadline: `${new Date().getFullYear() + 1}-06-30`, contributions: [{ id: uid(), date: start, amount: 32000000 }], createdAt: start };
  const g2 = { id: uid(), name: 'Du lịch Đà Nẵng', icon: '🏖️', color: '#06b6d4', target: 15000000, deadline: `${new Date().getFullYear() + 1}-04-30`, contributions: [{ id: uid(), date: start, amount: 4000000 }], createdAt: start };
  await save('goals', g1); await save('goals', g2);
  await save('recurring', { id: uid(), name: 'Lương', type: 'income', amount: 25000000, categoryId: 'c_salary', walletId: 'w_vcb', freq: 'monthly', interval: 1, startDate: '2025-01-05', nextDate: (curMonth() + '-05' > today() ? curMonth() : addMonth(curMonth(), 1)) + '-05', active: true });
  await save('debts', { id: uid(), kind: 'lend', person: 'Anh Tuấn', amount: 3000000, date: addDays(today(), -40), due: addDays(today(), 2), note: 'Mượn sửa xe', payments: [{ id: uid(), date: addDays(today(), -10), amount: 1000000 }] });
  S.settings.expectedIncome = 25000000; S.settings.onboarded = true; await saveSettings();
  render(); toast('🧪 Đã tạo dữ liệu mẫu 80 ngày');
}

// Cảnh báo khi một khoản chi làm ví (không phải thẻ tín dụng) bị âm – nguyên nhân hay gặp khiến Nợ phải trả tăng
async function walletWarnOk(wid, amount, exceptTxId) {
  const w = wal(wid); if (w.type === 'credit') return true;
  let b = walletBalance(wid); if (exceptTxId) { const t = S.transactions.find(x => x.id === exceptTxId); if (t && t.walletId === wid && t.type !== 'income' && t.date <= today()) b += t.amount; }
  if (b - amount >= 0) return true;
  return confirm(`Ví "${w.name}" chỉ còn ${moneyText(b)}. Ghi khoản ${moneyText(amount)} sẽ làm ví bị ÂM ${moneyText(b - amount)} và số âm này được tính vào "Nợ phải trả".\n\nNếu ví thực tế còn đủ tiền, hãy bấm Huỷ rồi dùng "Điều chỉnh số dư" cho ví trước.\n\nVẫn ghi?`);
}

const recUsing = wid => S.recurring.filter(r => r.walletId === wid || (r.type === 'transfer' && r.toWalletId === wid));

// ================= Xử lý sự kiện =================
const A = {
  tab: d => setTab(d.v), go: d => go(d.v), back: () => back(), closeSheet: () => closeSheet(),
  month: d => { const n = addMonth(UI.month, +d.v); if (n > maxMonth()) return; UI.month = n; render(); },
  toggleHide: () => { UI.hide = !UI.hide; render(); },
  addTx: () => openTxForm(),
  netWorth: () => openNetWorth(),
  nwInc: () => { closeAllSheets(); UI.incRange = '3m'; go('incomes'); },
  nwWallet: d => { closeAllSheets(); go('wallet:' + d.v); },
  nwInvest: () => { closeAllSheets(); go('invest'); },
  nwDebt: d => { closeAllSheets(); UI.debtTab = (S.debts.find(x => x.id === d.v) || {}).kind || 'borrow'; go('debts'); setTimeout(() => openDebt(d.v), 320); },
  editTx: d => { const t = S.transactions.find(x => x.id === d.id); if (t) openTxForm(Object.assign({}, t)); },
  dupTx: () => { const s = F(); closeSheet(); setTimeout(() => openTxForm(Object.assign({}, s, { id: null, date: today(), recurringId: null, goalId: null, debtId: null, holdId: null, createdAt: null })), 320); },
  txType: d => { const s = F(); if (s.type === d.v) return; s.type = d.v; s.categoryId = null; s.allCats = false; if (d.v === 'transfer' && !s.toWalletId) s.toWalletId = activeWallets().find(w => w.id !== s.walletId)?.id; rerenderSheet(); },
  moreCats: () => { const s = F(); s.allCats = !s.allCats; rerenderSheet(); },
  pickCat: d => { F().categoryId = d.v; rerenderSheet(); },
  pickW: d => { const s = F(); s[d.k] = d.v || null; if (d.k === 'walletId' && s.toWalletId === d.v) s.toWalletId = activeWallets().find(w => w.id !== d.v)?.id; rerenderSheet(); },
  quick: d => {
    const s = F(); const add = { '+10k': 1e4, '+50k': 5e4, '+100k': 1e5, '+500k': 5e5, '+1tr': 1e6 }[d.v];
    if (d.v === '000') s.amount = (s.amount || 0) * 1000; else if (d.v === 'C') s.amount = Math.floor((s.amount || 0) / 10); else s.amount = (s.amount || 0) + add;
    if (s.amount > 1e13) s.amount = 0; const a = $('#amt'); if (a) a.value = fmtInput(s.amount);
  },
  setDate: d => { F().date = addDays(today(), +d.v); rerenderSheet(); },
  noteSug: d => { const s = F(); s.note = d.v; if (!s.amount) s.amount = +d.amt; rerenderSheet(); },
  saveTx: d => saveTxFrom(F(), d.v === 'more'),
  delTx: async () => { await deleteTx(F().id); closeSheet(); render(); toast('🗑️ Đã xoá'); },
  quickNewCat: () => { const s = F(); openCatForm(null, s.type, true); },
  txScope: d => { UI.txScope = d.v; UI.txLimit = 0; render(); },
  txMore: () => { UI.txLimit = (UI.txLimit || TX_PAGE) + TX_PAGE; render(); },
  txFilter: d => { UI.txFilter = d.v; render(); }, txWallet: d => { UI.txWallet = UI.txWallet === d.v ? '' : d.v; render(); }, txCat: d => { UI.txCat = d.v; render(); },
  repType: d => { UI.repType = d.v; render(); }, repCat: d => { UI.txCat = d.v; UI.txFilter = 'all'; setTab('tx'); },
  backup: () => exportBackup(), exportExcel: () => exportExcel(),
  bkChange: () => { const s = F(); s.useRem = false; rerenderSheet(); },
  bkEncrypt: async () => {
    const s = F(); let pass;
    if (s.useRem) pass = S.settings.bkPass;
    else {
      if ((s.p1 || '').length < 8) return toast('Mật khẩu cần tối thiểu 8 ký tự');
      if (s.p1 !== s.p2) return toast('Hai lần nhập mật khẩu không khớp');
      pass = s.p1;
    }
    if (!crypto.subtle) return toast('Thiết bị không hỗ trợ mã hoá (cần mở qua https)');
    toast('🔐 Đang mã hoá...');
    try {
      const enc = await encryptBackup(pass);
      if (!s.useRem) { S.settings.bkPass = s.remember ? pass : null; await saveSettings(); }
      s.blob = new Blob([JSON.stringify(enc)], { type: 'application/json' });
      s.name = `ViThongMinh-backup-${today().replace(/-/g, '')}-mahoa.json`; rerenderSheet();
    } catch (e) { toast('❌ Lỗi mã hoá: ' + (e.message || e)); }
  },
  bkSave: async () => {
    const s = F(); const ok = await shareFile(s.blob, s.name, 'Sao lưu Ví Thông Minh');
    if (ok) { S.settings.lastBackup = new Date().toISOString(); await saveSettings(); closeSheet(); render(); toast('✅ Đã tạo bản sao lưu mã hoá'); }
  },
  bkOpen: async () => {
    const s = F(); if (!s.p) return toast('Nhập mật khẩu');
    toast('🔓 Đang giải mã...');
    let obj; try { obj = await decryptBackup(s.obj, s.p); } catch (e) { return toast('❌ Sai mật khẩu hoặc file bị hỏng', 3000); }
    if (!obj?.data) return toast('❌ File sao lưu bị hỏng');
    await applyBackup(obj);
  },
  restore: () => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.onchange = () => i.files[0] && importBackup(i.files[0]); i.click(); },
  undoRestore: () => undoRestore(),
  // Ngân sách
  setMethod: async d => { S.settings.method = d.v; await saveSettings(); render(); },
  editIncome: () => openIncome(),
  saveIncome: async () => { S.settings.expectedIncome = F().amount || 0; S.settings.incomeSource = S.settings.expectedIncome ? 'manual' : 'forecast'; await saveSettings(); closeSheet(); render(); toast(S.settings.expectedIncome ? '✅ Ngân sách tính theo số bạn nhập' : '✅ Ngân sách tính tự động', 3000); },
  editRatios: () => openRatios(),
  resetRatios: () => { const s = F(); s.v = Object.assign({}, DEFAULT_SETTINGS[s.m]); rerenderSheet(); },
  saveRatios: async () => { const s = F(); const t = sum(Object.values(s.v), x => +x || 0); if (t !== 100) return toast(`Tổng đang là ${t}%, cần = 100%`); S.settings[s.m] = Object.fromEntries(Object.entries(s.v).map(([k, v]) => [k, +v || 0])); await saveSettings(); closeSheet(); render(); toast('✅ Đã lưu tỷ lệ'); },
  editCatBudgets: () => openCatBudgets(),
  suggestBudgets: () => {
    const s = F(); const ms = [1, 2, 3].map(i => monthStats(addMonth(curMonth(), -i)));
    for (const c of catsOf('expense')) { const avg = sum(ms, m => m.byCat[c.id] || 0) / 3; if (avg > 0) s.b[c.id] = Math.ceil(avg / 50000) * 50000; }
    rerenderSheet(); toast('✨ Đã gợi ý theo trung bình 3 tháng trước');
  },
  saveCatBudgets: async () => { S.settings.catBudgets = Object.fromEntries(Object.entries(F().b).filter(([, v]) => v > 0)); await saveSettings(); closeSheet(); render(); toast('✅ Đã lưu ngân sách'); },
  // Ví
  editWallet: d => openWalletForm(d.id), addTransfer: d => openTxForm({ type: 'transfer', walletId: d.id || defaultWallet() }),
  saveWallet: async () => {
    const s = F(); if (!s.name?.trim()) return toast('Nhập tên ví');
    const neg = s.type === 'credit' ? true : !!s.initNeg;
    const w = { id: s.id || uid(), name: s.name.trim(), type: s.type, icon: s.icon, color: s.color, initial: (neg ? -1 : 1) * (s.initAbs || 0), limit: s.limit || 0, statementDay: +s.statementDay || null,
      includeTotal: s.includeTotal !== false, archived: !!s.archived, order: s.order ?? S.wallets.length, createdAt: s.createdAt || today() };
    await save('wallets', w); closeSheet(); render(); toast('✅ Đã lưu ví');
  },
  archiveWallet: async () => { const s = F(); const w = S.wallets.find(x => x.id === s.id), rs = recUsing(s.id).filter(r => r.active);
    if (!w.archived && rs.length) return alert(`Ví đang được dùng trong lịch định kỳ: ${rs.map(r => r.name).join(', ')}.\nHãy đổi ví hoặc tắt lịch đó trước khi lưu trữ.`);
    w.archived = !w.archived; await save('wallets', w); closeSheet(); render(); },
  delWallet: async () => {
    const s = F(); const n = S.transactions.filter(t => t.walletId === s.id || t.toWalletId === s.id).length;
    if (n) return alert(`Ví đang có ${n} giao dịch nên không thể xoá.\nHãy dùng “Lưu trữ” để ẩn ví mà vẫn giữ lịch sử.`);
    const rs = recUsing(s.id);
    if (rs.length) return alert(`Ví đang được dùng trong lịch định kỳ: ${rs.map(r => r.name).join(', ')}.\nHãy đổi ví hoặc xoá lịch đó trước.`);
    if (activeWallets().length <= 1) return toast('Cần ít nhất 1 ví');
    if (!confirm('Xoá ví này?')) return; await remove('wallets', s.id);
    for (const it of S.incomes) if (it.walletId === s.id) { it.walletId = null; await save('incomes', it); } closeSheet(); UI.stack = UI.stack.filter(p => p !== 'wallet:' + s.id); render();
  },
  adjustWallet: d => openAdjust(d.id),
  saveAdjust: async () => {
    const s = F(); const target = (s.neg ? -1 : 1) * (s.amount || 0), diff = target - walletBalance(s.wid);
    if (!diff) { closeSheet(); return; }
    await save('transactions', { id: uid(), type: diff > 0 ? 'income' : 'expense', amount: Math.abs(diff), walletId: s.wid, categoryId: diff > 0 ? 'c_adj_in' : 'c_adj_out', date: today(), note: 'Điều chỉnh số dư', createdAt: Date.now() });
    closeSheet(); render(); toast('✅ Đã điều chỉnh số dư');
  },
  // Danh mục
  catType: d => { UI.catType = d.v; render(); }, editCat: d => openCatForm(d.id),
  pickIcon: d => { F().icon = d.v; rerenderSheet(); }, pickColor: d => { F().color = d.v; rerenderSheet(); },
  saveCat: async () => {
    const s = F(); if (!s.name?.trim()) return toast('Nhập tên danh mục');
    const c = { id: s.id || 'c_' + uid(), name: s.name.trim(), icon: s.icon, color: s.color, type: s.type, hidden: !!s.hidden };
    if (s.type === 'expense') { c.jar = s.jar; c.group = s.group; if (s.budget > 0) S.settings.catBudgets[c.id] = s.budget; else delete S.settings.catBudgets[c.id]; await saveSettings(); }
    await save('categories', c); closeSheet();
    if (s.fromTx && SH.length) { const t = F(); if (t && t.type === c.type) { t.categoryId = c.id; rerenderSheet(); } }
    render(); toast('✅ Đã lưu danh mục');
  },
  hideCat: async () => { const c = S.categories.find(x => x.id === F().id); c.hidden = !c.hidden; await save('categories', c); closeSheet(); render(); },
  delCat: async () => {
    const id = F().id, n = S.transactions.filter(t => t.categoryId === id).length;
    if (n) { if (!confirm(`Danh mục có ${n} giao dịch. Ẩn danh mục thay vì xoá để giữ lịch sử?`)) return; const c = S.categories.find(x => x.id === id); c.hidden = true; await save('categories', c); }
    else { if (!confirm('Xoá danh mục này?')) return; await remove('categories', id); }
    closeSheet(); render();
  },
  // Mục tiêu
  editGoal: d => openGoalForm(d.id), openGoal: d => openGoal(d.id),
  saveGoal: async () => {
    const s = F(); if (!s.name?.trim() || !(s.target > 0)) return toast('Nhập tên và số tiền mục tiêu');
    const g = { id: s.id || uid(), name: s.name.trim(), icon: s.icon, color: s.color, target: s.target, deadline: s.deadline || '', contributions: s.contributions || [], done: !!s.done, createdAt: s.createdAt || today() };
    if (!s.id && s.initial > 0) g.contributions.push({ id: uid(), date: today(), amount: s.initial, note: 'Số dư ban đầu' });
    await save('goals', g); closeSheet(); if (SH.length) rerenderSheet(); render(); toast('✅ Đã lưu mục tiêu');
  },
  contribute: async () => {
    const s = F(); if (!(s.amount > 0)) return toast('Nhập số tiền');
    if (s.walletId && !(await walletWarnOk(s.walletId, s.amount))) return;
    const g = S.goals.find(x => x.id === s.id); const c = { id: uid(), date: today(), amount: s.amount, walletId: s.walletId || null };
    if (s.walletId) { const tx = { id: uid(), type: 'expense', amount: s.amount, walletId: s.walletId, categoryId: 'c_saving', date: today(), note: 'Góp mục tiêu: ' + g.name, goalId: g.id, createdAt: Date.now() }; await save('transactions', tx); c.txId = tx.id; }
    g.contributions = g.contributions || []; g.contributions.push(c);
    if (goalSaved(g) >= g.target && !g.done) toast('🎉 Chúc mừng! Bạn đã đạt mục tiêu ' + g.name, 3500); else toast('🐷 Đã góp ' + moneyText(s.amount));
    await save('goals', g); s.amount = 0; rerenderSheet(); render();
  },
  delContrib: async d => {
    if (!confirm('Xoá lần góp này? (giao dịch liên quan cũng bị xoá)')) return;
    const g = S.goals.find(x => x.id === F().id); const c = g.contributions.find(x => x.id === d.v);
    g.contributions = g.contributions.filter(x => x.id !== d.v); await save('goals', g);
    if (c?.txId) await remove('transactions', c.txId); rerenderSheet(); render();
  },
  goalDone: async () => { const g = S.goals.find(x => x.id === F().id); g.done = !g.done; await save('goals', g); closeSheet(); render(); },
  delGoal: async () => { if (!confirm('Xoá mục tiêu? Các giao dịch đã ghi vẫn được giữ lại.')) return; const id = F().id; for (const t of S.transactions) if (t.goalId === id) { t.goalId = null; await save('transactions', t); } await remove('goals', id); closeSheet(); render(); },
  // Định kỳ
  editRec: d => openRecForm(d.id),
  saveRec: async () => {
    const s = F(); if (!(s.amount > 0)) return toast('Nhập số tiền');
    if (s.type === 'transfer' ? (!s.toWalletId || s.toWalletId === s.walletId) : !s.categoryId) return toast(s.type === 'transfer' ? 'Chọn ví nhận' : 'Chọn danh mục');
    const prev = s.id && S.recurring.find(x => x.id === s.id);
    const day = prev && s.nextDate && s.nextDate !== prev.nextDate ? parseD(s.nextDate).getDate() : s.day || null; // dời ngày thì các kỳ sau theo ngày mới
    const r = { id: s.id || uid(), day, name: (s.name || '').trim() || (s.type === 'transfer' ? 'Chuyển tiền định kỳ' : cat(s.categoryId).name), type: s.type, amount: s.amount, categoryId: s.type === 'transfer' ? null : s.categoryId,
      walletId: s.walletId, toWalletId: s.type === 'transfer' ? s.toWalletId : null, freq: s.freq, interval: Math.max(1, +s.interval || 1), startDate: s.startDate || today(),
      nextDate: s.id ? (s.nextDate || today()) : (s.startDate || today()), endDate: s.endDate || '', active: !!s.active, note: s.name || '' };
    await save('recurring', r); closeSheet(); await processRecurring(); render(); toast('✅ Đã lưu lịch định kỳ');
  },
  delRec: async () => { if (!confirm('Xoá lịch định kỳ? Các giao dịch đã ghi vẫn được giữ.')) return; await remove('recurring', F().id); closeSheet(); render(); },
  // Vay nợ
  debtTab: d => { UI.debtTab = d.v; render(); }, editDebt: d => openDebtForm(d.id), openDebt: d => openDebt(d.id),
  debtKind: d => { F().kind = d.v; rerenderSheet(); },
  saveDebt: async () => {
    const s = F(); if (!(s.amount > 0) || !s.person?.trim()) return toast('Nhập số tiền và tên người');
    if (s.id && s.amount < sum(s.payments || [], p => p.amount)) return toast(`Đã ${s.kind === 'borrow' ? 'trả' : 'thu'} ${moneyText(sum(s.payments, p => p.amount))}, không thể sửa thấp hơn`, 3000);
    const d = { id: s.id || uid(), kind: s.kind, person: s.person.trim(), amount: s.amount, date: s.date || today(), due: s.due || '', note: s.note || '', payments: s.payments || [], txId: s.txId || null, walletId: s.walletId || null };
    const bad = loanFromForm(s, d); if (bad) return toast(bad, 3000);
    if (!s.id && s.walletId) {
      const tx = { id: uid(), type: d.kind === 'borrow' ? 'income' : 'expense', amount: d.amount, walletId: s.walletId, categoryId: d.kind === 'borrow' ? 'c_debt_in' : 'c_debt_out', date: d.date, note: (d.kind === 'borrow' ? 'Vay của ' : 'Cho vay: ') + d.person, debtId: d.id, createdAt: Date.now() };
      if (d.kind === 'lend' && !(await walletWarnOk(s.walletId, d.amount))) return;
      await save('transactions', tx); d.txId = tx.id;
    } else if (s.id) {
      // Sửa khoản nợ → đồng bộ giao dịch ví gốc (số tiền, ngày, ví; bỏ ví thì xoá giao dịch) để số dư ví luôn khớp
      const t = d.txId && S.transactions.find(x => x.id === d.txId);
      if (!s.walletId) { if (t) await remove('transactions', t.id); d.txId = null; }
      else {
        // kiểm tra trước khi đổi dữ liệu; bấm Huỷ thì không có gì thay đổi
        if (d.kind === 'lend' && (!t || t.walletId !== s.walletId || d.amount > t.amount) && !(await walletWarnOk(s.walletId, d.amount, t?.id))) return;
        const nt = Object.assign({}, t || { id: uid(), debtId: d.id, createdAt: Date.now() }, { type: d.kind === 'borrow' ? 'income' : 'expense', amount: d.amount, walletId: s.walletId, toWalletId: null,
          categoryId: d.kind === 'borrow' ? 'c_debt_in' : 'c_debt_out', date: d.date, note: (d.kind === 'borrow' ? 'Vay của ' : 'Cho vay: ') + d.person });
        await save('transactions', nt); d.txId = nt.id;
      }
    }
    await save('debts', d); closeSheet(); if (SH.length) rerenderSheet(); UI.debtTab = d.kind; render(); toast('✅ Đã lưu');
  },
  addPayment: async () => {
    const s = F(), d = S.debts.find(x => x.id === s.id), b = d.kind === 'borrow', g = Math.min(s.amount || 0, debtLeft(d)), l = s.interest || 0;
    if (!(g + l > 0)) return toast('Nhập số tiền đã ' + (b ? 'trả' : 'thu'));
    if (!confirm(`Xác nhận ${b ? 'đã TRẢ cho' : 'đã THU từ'} ${d.person} ${moneyText(g + l)}${l ? ` (gốc ${moneyText(g)}, lãi ${moneyText(l)})` : ''}${s.walletId ? (b ? ' từ ví ' : ' vào ví ') + wal(s.walletId).name : ' (không ghi ví)'}?`)) return;
    const p = { id: uid(), date: s.date || today(), amount: g, walletId: s.walletId || null };
    if (l) p.interest = l; if (s.k) p.k = s.k;
    if (s.walletId && b && !(await walletWarnOk(s.walletId, g + l))) return;
    if (s.walletId) {
      const tx = (amount, categoryId, note) => ({ id: uid(), type: b ? 'expense' : 'income', amount, walletId: s.walletId, categoryId, date: p.date, note: note + d.person, debtId: d.id, createdAt: Date.now() });
      if (g) { const t = tx(g, b ? 'c_debt_out' : 'c_debt_in', b ? 'Trả nợ ' : 'Thu nợ '); await save('transactions', t); p.txId = t.id; }
      if (l) { const t = tx(l, b ? 'c_loan_int' : 'c_loan_int_in', b ? 'Trả lãi ' : 'Thu lãi '); await save('transactions', t); p.intTxId = t.id; } // lãi là chi / thu thật
    }
    d.payments = d.payments || []; d.payments.push(p); await save('debts', d);
    const inst = d.rate || isInstal(d); Object.assign(s, { amount: inst ? 0 : debtLeft(d), interest: 0, k: null });
    rerenderSheet(); render(); toast(debtLeft(d) ? '✅ Đã ghi nhận' : '🎉 Đã trả hết gốc khoản này');
  },
  delPayment: async dd => { if (!confirm('Xoá lần thanh toán này?')) return; const d = S.debts.find(x => x.id === F().id); const p = d.payments.find(x => x.id === dd.v); d.payments = d.payments.filter(x => x.id !== dd.v); await save('debts', d); for (const t of [p?.txId, p?.intTxId]) if (t) await remove('transactions', t); rerenderSheet(); render(); },
  delDebt: async () => {
    const id = F().id; if (!confirm('Xoá khoản này? Các giao dịch ví liên quan cũng sẽ bị xoá.')) return;
    for (const t of S.transactions.filter(t => t.debtId === id)) await remove('transactions', t.id);
    await remove('debts', id); closeSheet(); render();
  },
  // Cài đặt
  setTheme: async d => { S.settings.theme = d.v; await saveSettings(); applyTheme(); render(); },
  setPin: () => { if (S.settings.pinHash) showLock('verify', () => showLock('set1')); else showLock('set1'); },
  removePin: () => showLock('verify', async () => { S.settings.pinHash = null; S.settings.pinSalt = null; S.settings.bioId = null; await saveSettings(); render(); toast('🔓 Đã tắt mã PIN'); }),
  sampleData: () => sampleData(),
  resetAll: async () => {
    if (!confirm('XOÁ TOÀN BỘ dữ liệu trên máy này? Không thể hoàn tác.\n\nHãy chắc chắn bạn đã sao lưu.')) return;
    if (prompt('Gõ XOA để xác nhận') !== 'XOA') return toast('Đã huỷ');
    for (const s of STORES) await DB.clear(s); location.reload();
  },
  dismissInstall: async () => { S.settings.installedHintDismissed = true; await saveSettings(); render(); },
  // Chào mừng
  onbMethod: d => { F().method = d.v; rerenderSheet(); },
  onbStart: async () => { const s = F(); S.settings.method = s.method; S.settings.expectedIncome = s.amount || 0; S.settings.onboarded = true; await saveSettings(); closeSheet(); render(); toast('🎉 Sẵn sàng! Nhấn + để ghi khoản đầu tiên'); },
  onbSample: async () => { const s = F(); S.settings.method = s.method; await saveSettings(); closeSheet(); await sampleData(); }
};
// Thay đổi (select/checkbox)
const C = {
  wType: el => { const s = F(); s.type = el.value; s.icon = WTYPES[el.value].icon; rerenderSheet(); },
  rerender: () => rerenderSheet(),
  lockAfter: async el => { S.settings.lockAfter = +el.value; await saveSettings(); },
  incomeSource: async el => { S.settings.incomeSource = el.value; await saveSettings(); render(); },
  remindHour: async el => { S.settings.remindHour = +el.value; await saveSettings(); },
  backupEvery: async el => { S.settings.backupEvery = +el.value; await saveSettings(); }
};

document.addEventListener('click', e => {
  const pk = e.target.closest('[data-pin]'); if (pk) { pinKey(pk.dataset.pin); return; }
  const el = e.target.closest('[data-a]'); if (!el || el.tagName === 'INPUT') return;
  const fn = A[el.dataset.a]; if (fn) { e.preventDefault(); fn(el.dataset, el); }
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.input === 'txSearch') {
    UI.txSearch = el.value; UI.txLimit = 0; if (!el.value.trim()) UI.txScope = 'all'; clearTimeout(A._st);
    A._st = setTimeout(() => { const pos = el.selectionStart; render(); const n = document.querySelector('[data-input="txSearch"]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) { } } }, 250);
    return;
  }
  const s = F(); if (!s) return;
  if (el.dataset.money !== undefined) {
    const v = parseAmount(el.value); el.value = fmtInput(v);
    if (el.dataset.f) s[el.dataset.f] = v; if (el.dataset.cb) s.b[el.dataset.cb] = v;
    return;
  }
  if (el.dataset.ratio) { s.v[el.dataset.ratio] = parseInt(el.value) || 0; const t = sum(Object.values(s.v), x => +x || 0), r = $('#ratioSum'); if (r) { r.textContent = t + '%'; r.className = t === 100 ? 'inc' : 'exp'; } return; }
  if (el.dataset.f && el.type !== 'checkbox') s[el.dataset.f] = el.value;
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.type === 'checkbox') {
    if (el.dataset.f && F()) { F()[el.dataset.f] = el.checked; return; }
    if (el.dataset.a === 'toggleSet') { S.settings[el.dataset.v] = el.checked; saveSettings(); if (el.dataset.v === 'hideAmounts') UI.hide = el.checked; return; }
    if (el.dataset.a === 'toggleBio') { if (el.checked) bioEnable(); else { S.settings.bioId = null; saveSettings(); toast('Đã tắt Face ID'); } return; }
  }
  if (el.dataset.f && F() && el.tagName === 'SELECT') F()[el.dataset.f] = el.value;
  if (el.dataset.change && C[el.dataset.change]) C[el.dataset.change](el);
});

// ================= Khởi động =================
function applyTheme() {
  const t = S.settings?.theme || 'auto';
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
document.addEventListener('visibilitychange', async () => {
  if (document.hidden) { LK.hiddenAt = Date.now(); return; }
  if (S.settings?.pinHash && LK.mode !== 'unlock' && Date.now() - LK.hiddenAt >= (S.settings.lockAfter || 0) * 60000 && LK.hiddenAt) showLock('unlock');
  if (curMonth() !== A._lastMonth) { A._lastMonth = curMonth(); UI.month = curMonth(); }
  await processRecurring(); render();
});

