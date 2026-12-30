/* Ví Thông Minh – PWA quản lý tài chính cá nhân. Dữ liệu chỉ lưu cục bộ (IndexedDB). */
const APP_VERSION = '1.6.1';
const MOTTO = 'Tích tiểu thành đại –<br>tiết kiệm hôm nay, làm chủ ngày mai';

// ================= Tiện ích =================
const $ = s => document.querySelector(s);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtN = n => Math.round(Number(n) || 0).toLocaleString('vi-VN');
const pad2 = n => String(n).padStart(2, '0');
const sum = (arr, f) => arr.reduce((a, x) => a + (f ? f(x) : x), 0);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function money(n, opt = {}) {
  n = Math.round(Number(n) || 0);
  let s = fmtN(Math.abs(n)) + ' ₫';
  if (n < 0) s = '-' + s;
  else if (opt.sign && n > 0) s = '+' + s;
  return `<span class="amt">${s}</span>`;
}
function moneyText(n) { n = Math.round(Number(n) || 0); return (n < 0 ? '-' : '') + fmtN(Math.abs(n)) + ' ₫'; }
function short(n) {
  const a = Math.abs(n), sg = n < 0 ? '-' : '';
  if (a >= 1e9) return sg + (a / 1e9).toFixed(a >= 1e10 ? 0 : 1).replace('.', ',').replace(',0', '') + ' tỷ';
  if (a >= 1e6) return sg + (a / 1e6).toFixed(a >= 1e7 ? 0 : 1).replace('.', ',').replace(',0', '') + ' tr';
  if (a >= 1e3) return sg + Math.round(a / 1e3) + 'k';
  return sg + Math.round(a);
}
function parseAmount(s) { const d = String(s || '').replace(/[^\d]/g, ''); return d ? parseInt(d, 10) : 0; }
function fmtInput(n) { return n ? fmtN(n) : ''; }

function dstr(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
function today() { return dstr(new Date()); }
function parseD(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parseD(s); d.setDate(d.getDate() + n); return dstr(d); }
function mkey(s) { return s.slice(0, 7); }
function curMonth() { return today().slice(0, 7); }
function addMonth(mk, n) { let [y, m] = mk.split('-').map(Number); m += n; while (m > 12) { m -= 12; y++; } while (m < 1) { m += 12; y--; } return `${y}-${pad2(m)}`; }
function daysInMonth(mk) { const [y, m] = mk.split('-').map(Number); return new Date(y, m, 0).getDate(); }
function monthLabel(mk) { const [y, m] = mk.split('-'); return `Tháng ${+m}/${y}`; }
const WD = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
function dateLabel(s) {
  const t = today();
  if (s === t) return 'Hôm nay';
  if (s === addDays(t, -1)) return 'Hôm qua';
  const d = parseD(s);
  return `${WD[d.getDay()]}, ${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
}
function dshort(s) { if (!s) return ''; const [y, m, d] = s.split('-'); return `${d}/${m}/${y}`; }
function daysBetween(a, b) { return Math.round((parseD(b) - parseD(a)) / 86400000); }

function toast(msg, ms = 2200, act) {
  const t = $('#toast'); t.textContent = msg;
  if (act) { const b = document.createElement('button'); b.className = 'toast-act'; b.dataset.a = act.a; b.textContent = act.label; t.append(b); } t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), ms);
}
function haptic() { try { navigator.vibrate && navigator.vibrate(8); } catch (e) { } }

// ================= IndexedDB =================
const STORES = ['wallets', 'categories', 'transactions', 'goals', 'recurring', 'debts', 'incomes', 'holdings', 'kv'];
const DB = {
  db: null,
  open() {
    return new Promise((res, rej) => {
      const r = indexedDB.open('vi-thong-minh', 3);
      r.onupgradeneeded = () => { for (const s of STORES) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s, { keyPath: 'id' }); };
      r.onsuccess = () => { this.db = r.result; this.db.onversionchange = () => this.db.close(); res(); };
      r.onblocked = () => alert('App đang mở ở một cửa sổ khác. Hãy đóng cửa sổ đó rồi mở lại app để hoàn tất cập nhật.');
      r.onerror = () => rej(r.error);
    });
  },
  tx(store, mode) { return this.db.transaction(store, mode).objectStore(store); },
  all(store) { return new Promise((res, rej) => { const q = this.tx(store, 'readonly').getAll(); q.onsuccess = () => res(q.result || []); q.onerror = () => rej(q.error); }); },
  put(store, obj) { return new Promise((res, rej) => { const q = this.tx(store, 'readwrite').put(obj); q.onsuccess = () => res(); q.onerror = () => rej(q.error); }); },
  del(store, id) { return new Promise((res, rej) => { const q = this.tx(store, 'readwrite').delete(id); q.onsuccess = () => res(); q.onerror = () => rej(q.error); }); },
  clear(store) { return new Promise((res, rej) => { const q = this.tx(store, 'readwrite').clear(); q.onsuccess = () => res(); q.onerror = () => rej(q.error); }); },
  bulk(store, arr) {
    return new Promise((res, rej) => {
      const t = this.db.transaction(store, 'readwrite'); const os = t.objectStore(store);
      arr.forEach(o => os.put(o)); t.oncomplete = () => res(); t.onerror = () => rej(t.error);
    });
  },
  /* Thay toàn bộ dữ liệu trong MỘT giao dịch: lỗi ở bất kỳ bước nào thì dữ liệu cũ còn nguyên */
  replaceAll(map) {
    return new Promise((res, rej) => {
      const t = this.db.transaction(STORES, 'readwrite'); let err = null;
      t.oncomplete = () => res(); t.onabort = t.onerror = () => rej(err || t.error || new Error('Không ghi được dữ liệu'));
      try { for (const s of STORES) { const os = t.objectStore(s); os.clear(); (map[s] || []).forEach(o => os.put(o)); } }
      catch (e) { err = e; t.abort(); }
    });
  }
};

// ================= Trạng thái =================
const S = { wallets: [], categories: [], transactions: [], goals: [], recurring: [], debts: [], incomes: [], holdings: [], settings: null };
const UI = { incRange: 'month', tab: 'home', stack: [], month: curMonth(), txFilter: 'all', txWallet: '', txCat: '', txSearch: '', repType: 'expense', catType: 'expense', debtTab: 'borrow', hide: false };

const JARS = {
  NEC: { name: 'Thiết yếu', icon: '🏠', color: '#3b82f6', desc: 'Chi tiêu cần thiết hằng ngày: ăn uống, nhà ở, đi lại, hoá đơn' },
  FFA: { name: 'Tự do tài chính', icon: '📈', color: '#10b981', desc: 'Đầu tư tạo thu nhập thụ động – không tiêu' },
  LTSS: { name: 'Tiết kiệm dài hạn', icon: '🐷', color: '#8b5cf6', desc: 'Mua sắm lớn, dự phòng, kế hoạch dài hạn' },
  EDU: { name: 'Giáo dục', icon: '📚', color: '#f59e0b', desc: 'Học tập, sách, khoá học, phát triển bản thân' },
  PLAY: { name: 'Hưởng thụ', icon: '🎉', color: '#ec4899', desc: 'Giải trí, du lịch, mua sắm cho bản thân' },
  GIVE: { name: 'Cho đi', icon: '🤝', color: '#ef4444', desc: 'Từ thiện, hiếu hỉ, quà tặng' }
};
const SAVE_JARS = ['FFA', 'LTSS'];
const GROUPS = {
  needs: { name: 'Thiết yếu (Needs)', icon: '🏠', color: '#3b82f6' },
  wants: { name: 'Mong muốn (Wants)', icon: '🎉', color: '#ec4899' },
  savings: { name: 'Tiết kiệm & Đầu tư', icon: '🐷', color: '#10b981' }
};
const WTYPES = {
  cash: { name: 'Tiền mặt', icon: '💵' }, bank: { name: 'Ngân hàng', icon: '🏦' }, credit: { name: 'Thẻ tín dụng', icon: '💳' },
  ewallet: { name: 'Ví điện tử', icon: '📲' }, saving: { name: 'Sổ tiết kiệm', icon: '🐷' }, invest: { name: 'Đầu tư', icon: '📈' }
};
const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#10b981', '#14b8a6', '#06b6d4', '#3b82f6', '#64748b', '#a16207'];
const EMOJIS = ['🍜', '🍚', '☕', '🧋', '🛒', '🍎', '⛽', '🚗', '🛵', '🚌', '✈️', '🏠', '💡', '💧', '📶', '📱', '💊', '🏥', '👶', '🧸', '🎓', '📚', '🛍️', '👕', '👟', '💇', '💄', '🎬', '🎮', '🎵', '🏋️', '⚽', '🎁', '🤝', '❤️', '🐶', '🛡️', '🐷', '📈', '💰', '💼', '🏆', '🏪', '💵', '🏦', '💳', '📲', '🧾', '🔧', '🧹', '🍺', '🚬', '🎂', '🌱', '⛪', '📦', '💸', '🪙', '🎯', '🏖️', '🚀', '💍', '🏍️', '💻'];

const DEFAULT_SETTINGS = {
  id: 'settings', theme: 'auto', method: 'jars', expectedIncome: 0,
  jars: { NEC: 55, FFA: 10, LTSS: 10, EDU: 10, PLAY: 10, GIVE: 5 },
  rule: { needs: 50, wants: 30, savings: 20 },
  catBudgets: {}, pinHash: null, pinSalt: null, bioId: null, lockAfter: 1,
  remindDaily: true, remindHour: 20, lastBackup: null, backupEvery: 7, hideAmounts: false,
  onboarded: false, lastWalletId: null, bkPass: null, incomeSource: 'forecast', incRange: 'month', installedHintDismissed: false, home: null, createdAt: null
};

function defaultCategories() {
  const E = (id, name, icon, color, jar, group) => ({ id, name, icon, color, type: 'expense', jar, group });
  const I = (id, name, icon, color) => ({ id, name, icon, color, type: 'income' });
  return [
    E('c_food', 'Ăn uống', '🍜', '#f97316', 'NEC', 'needs'),
    E('c_market', 'Đi chợ, siêu thị', '🛒', '#84cc16', 'NEC', 'needs'),
    E('c_move', 'Đi lại, xăng xe', '⛽', '#06b6d4', 'NEC', 'needs'),
    E('c_house', 'Nhà ở', '🏠', '#3b82f6', 'NEC', 'needs'),
    E('c_bill', 'Điện nước, Internet', '💡', '#eab308', 'NEC', 'needs'),
    E('c_phone', 'Điện thoại', '📱', '#64748b', 'NEC', 'needs'),
    E('c_health', 'Sức khoẻ', '💊', '#ef4444', 'NEC', 'needs'),
    E('c_kids', 'Con cái', '👶', '#f59e0b', 'NEC', 'needs'),
    E('c_insur', 'Bảo hiểm', '🛡️', '#14b8a6', 'LTSS', 'needs'),
    E('c_edu', 'Học tập', '📚', '#a16207', 'EDU', 'needs'),
    E('c_shop', 'Mua sắm', '🛍️', '#ec4899', 'PLAY', 'wants'),
    E('c_fun', 'Giải trí', '🎬', '#8b5cf6', 'PLAY', 'wants'),
    E('c_coffee', 'Cà phê, đồ uống', '☕', '#a16207', 'PLAY', 'wants'),
    E('c_travel', 'Du lịch', '✈️', '#06b6d4', 'PLAY', 'wants'),
    E('c_beauty', 'Làm đẹp, thể thao', '💇', '#ec4899', 'PLAY', 'wants'),
    E('c_gift', 'Hiếu hỉ, quà tặng', '🎁', '#ef4444', 'GIVE', 'wants'),
    E('c_charity', 'Từ thiện', '🤝', '#f43f5e', 'GIVE', 'wants'),
    E('c_saving', 'Tiết kiệm', '🐷', '#8b5cf6', 'LTSS', 'savings'),
    E('c_invest', 'Đầu tư', '📈', '#10b981', 'FFA', 'savings'),
    E('c_other', 'Chi khác', '📦', '#64748b', 'NEC', 'wants'),
    I('c_salary', 'Lương', '💼', '#10b981'),
    I('c_bonus', 'Thưởng', '🏆', '#f59e0b'),
    I('c_biz', 'Kinh doanh, làm thêm', '🏪', '#3b82f6'),
    I('c_interest', 'Lãi tiết kiệm, đầu tư', '💰', '#8b5cf6'),
    I('c_given', 'Được tặng', '🎁', '#ec4899'),
    I('c_inc_other', 'Thu khác', '🪙', '#64748b'),
    // Danh mục hệ thống – không tính vào báo cáo thu/chi
    { id: 'c_debt_in', name: 'Vay / Thu nợ', icon: '🤝', color: '#0ea5e9', type: 'income', system: true, nr: true },
    { id: 'c_debt_out', name: 'Cho vay / Trả nợ', icon: '🤝', color: '#0ea5e9', type: 'expense', system: true, nr: true },
    { id: 'c_loan_int', name: 'Lãi vay', icon: '💸', color: '#dc2626', type: 'expense', jar: 'NEC', group: 'needs', system: true },
    { id: 'c_loan_int_in', name: 'Lãi cho vay', icon: '💰', color: '#059669', type: 'income', system: true },
    { id: 'c_inv_sell', name: 'Bán đầu tư', icon: '📈', color: '#10b981', type: 'income', system: true, nr: true },
    { id: 'c_save_in', name: 'Rút tiền để dành', icon: '🐷', color: '#8b5cf6', type: 'income', system: true, nr: true },
    { id: 'c_adj_in', name: 'Điều chỉnh số dư', icon: '⚖️', color: '#64748b', type: 'income', system: true, nr: true },
    { id: 'c_adj_out', name: 'Điều chỉnh số dư', icon: '⚖️', color: '#64748b', type: 'expense', system: true, nr: true }
  ];
}

// ================= Lưu / xoá =================
async function save(store, obj) {
  if (store === 'kv') { await DB.put('kv', obj); return; }
  const arr = S[store]; const i = arr.findIndex(x => x.id === obj.id);
  if (i >= 0) arr[i] = obj; else arr.push(obj);
  await DB.put(store, obj);
}
async function remove(store, id) {
  const arr = S[store]; const i = arr.findIndex(x => x.id === id);
  if (i >= 0) arr.splice(i, 1);
  await DB.del(store, id);
}
async function saveSettings() { await DB.put('kv', S.settings); }

async function loadAll() {
  for (const s of STORES) if (s !== 'kv') S[s] = await DB.all(s);
  const kv = await DB.all('kv');
  S.settings = Object.assign({}, DEFAULT_SETTINGS, kv.find(k => k.id === 'settings') || {});
  UI.undo = kv.find(k => k.id === 'restore_undo') || null;
  // Bổ sung danh mục hệ thống nếu thiếu
  if (!S.categories.length) { S.categories = defaultCategories(); await DB.bulk('categories', S.categories); }
  else {
    const miss = defaultCategories().filter(c => c.system && !S.categories.find(x => x.id === c.id));
    for (const c of miss) await save('categories', c);
  }
  if (!S.wallets.length) {
    await save('wallets', { id: 'w_cash', name: 'Tiền mặt', type: 'cash', icon: '💵', color: '#10b981', initial: 0, includeTotal: true, order: 0, createdAt: today() });
  }
  if (!S.settings.createdAt) { S.settings.createdAt = today(); await saveSettings(); }
}

// ================= Truy vấn & tính toán =================
const cat = id => S.categories.find(c => c.id === id) || { id, name: 'Không rõ', icon: '❔', color: '#94a3b8', type: 'expense' };
const wal = id => S.wallets.find(w => w.id === id) || { id, name: id ? '(đã xoá)' : 'Không ghi ví', icon: '❔', color: '#94a3b8', type: 'cash' };
const activeWallets = () => S.wallets.filter(w => !w.archived).sort((a, b) => (a.order || 0) - (b.order || 0));
const isReport = t => t.type !== 'transfer' && !cat(t.categoryId).nr;

// Mặc định tính đến hôm nay: giao dịch ghi trước cho ngày tương lai chưa làm đổi số dư
function walletBalance(wid, upto = today()) {
  const w = wal(wid); let b = Number(w.initial) || 0;
  for (const t of S.transactions) {
    if (upto && t.date > upto) continue;
    if (t.type === 'income' && t.walletId === wid) b += t.amount;
    else if (t.type === 'expense' && t.walletId === wid) b -= t.amount;
    else if (t.type === 'transfer') { if (t.walletId === wid) b -= t.amount; if (t.toWalletId === wid) b += t.amount; }
  }
  return b;
}
function debtLeftAt(d, upto) { if (upto && d.date > upto) return 0; return Math.max(0, d.amount - sum((d.payments || []).filter(p => !upto || p.date <= upto), p => p.amount)); }
/* Tiền để dành = khoản chi nhóm Tiết kiệm & Đầu tư / góp mục tiêu (đã rời ví nhưng vẫn là tài sản) − phần đã rút.
   Chỉ tính tiền thật sự ra khỏi ví: khoản góp "Không ghi ví" vẫn nằm trong số dư ví nên không cộng lại. */
const isSaving = t => t.type === 'expense' && (!!t.goalId || !!t.holdId || cat(t.categoryId).group === 'savings');
function savedMap(upto = today()) {
  const m = {};
  for (const t of S.transactions) {
    if (upto && t.date > upto) continue;
    const out = t.categoryId === 'c_save_in'; if (!out && (!isSaving(t) || t.holdId)) continue; // khoản có holdId đã tính theo giá trị ở mục Đầu tư
    const k = t.goalId ? 'g:' + t.goalId : 'c:' + (out ? t.srcCat || 'c_saving' : t.categoryId);
    m[k] = (m[k] || 0) + (out ? -t.amount : t.amount);
  }
  return m;
}
const savedTotal = (upto = today()) => sum(Object.values(savedMap(upto)));
function savedMeta(k) {
  const id = k.slice(2);
  if (k[0] === 'g') { const g = S.goals.find(x => x.id === id); return g ? { name: g.name, icon: g.icon, color: g.color, goal: true } : { name: 'Mục tiêu đã xoá', icon: '🏆', color: '#94a3b8' }; }
  return cat(id);
}
const debtNow = d => debtLeftAt(d, today());
function assetsLiab() {
  const bs = activeWallets().filter(w => w.includeTotal !== false).map(w => walletBalance(w.id));
  const assets = sum(bs.filter(b => b > 0)) + sum(S.debts.filter(d => d.kind === 'lend'), debtNow) + savedTotal() + investTotal();
  const liab = -sum(bs.filter(b => b < 0)) + sum(S.debts.filter(d => d.kind === 'borrow'), debtNow);
  return { assets, liab };
}
/* Tài sản ròng = số dư các ví tính vào tổng + tiền để dành + đầu tư theo giá hiện tại + khoản cho vay chưa thu − khoản đi vay chưa trả */
function netWorth(upto = today()) {
  const w = sum(activeWallets().filter(w => w.includeTotal !== false), w => walletBalance(w.id, upto));
  return w + savedTotal(upto) + investTotal(upto) + sum(S.debts.filter(d => d.kind === 'lend'), d => debtLeftAt(d, upto)) - sum(S.debts.filter(d => d.kind === 'borrow'), d => debtLeftAt(d, upto));
}

function txInMonth(mk) { return S.transactions.filter(t => t.date.startsWith(mk)); }
function monthStats(mk) {
  const t0 = today(), txs = txInMonth(mk).filter(t => t.date <= t0 && isReport(t)); // chỉ tính khoản đã phát sinh
  const inc = sum(txs.filter(t => t.type === 'income'), t => t.amount);
  const exp = sum(txs.filter(t => t.type === 'expense'), t => t.amount);
  const byCat = {};
  for (const t of txs) byCat[t.categoryId] = (byCat[t.categoryId] || 0) + t.amount;
  // saved: phần chi để dành; rate: tỷ lệ tiết kiệm = (thu − chi tiêu dùng) ÷ thu
  const saved = sum(txs.filter(isSaving), t => t.amount);
  return { inc, exp, net: inc - exp, saved, rate: inc ? (inc - exp + saved) / inc * 100 : null, byCat, txs };
}
/* Dự báo chi cả tháng này = đã chi + mức chi thường ngày × số ngày còn lại + khoản đã biết trước.
   Mức thường ngày bỏ khoản định kỳ, tiền để dành và 3 khoản lớn nhất để tiền nhà, mua sắm lớn không bị nhân lên. */
function forecastMonth() {
  const mk = curMonth(), t = today(), n = +t.slice(8), left = daysInMonth(mk) - n, end = `${mk}-${pad2(daysInMonth(mk))}`;
  const spent = monthStats(mk).txs.filter(x => x.type === 'expense'), exp = sum(spent, x => x.amount);
  const usual = spent.filter(x => !x.recurringId && !isSaving(x)).sort((a, b) => b.amount - a.amount).slice(3);
  const perDay = sum(usual, x => x.amount) / n;
  let known = sum(S.transactions.filter(x => x.date > t && x.date <= end && x.type === 'expense' && isReport(x)), x => x.amount);
  for (const r of S.recurring) {
    if (!r.active || r.type !== 'expense') continue;
    let d = r.nextDate, g = 0; while (d && d <= end && (!r.endDate || d <= r.endDate) && g++ < 40) { if (d > t) known += r.amount; d = nextOccur(r, d); }
  }
  return { exp, perDay, left, known, total: exp + perDay * left + known };
}
function sortTx(a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (b.createdAt || 0) - (a.createdAt || 0); }

// Tần suất dùng danh mục (cá nhân hoá thứ tự)
function catUsage() {
  const from = addDays(today(), -120), u = {};
  for (const t of S.transactions) if (t.date >= from && t.categoryId) u[t.categoryId] = (u[t.categoryId] || 0) + 1;
  return u;
}
function catsOf(type) {
  const u = catUsage();
  return S.categories.filter(c => c.type === type && !c.system && !c.hidden).sort((a, b) => (u[b.id] || 0) - (u[a.id] || 0));
}

// ================= Ngân sách =================
function budgetBase(mk) {
  const actual = monthStats(mk).inc;
  if (S.settings.incomeSource !== 'manual' && typeof forecastBase === 'function') {
    const f = forecastBase(mk);
    if (f > 0) return f >= actual ? { base: f, src: 'Thu nhập dự kiến (mức thận trọng)' } : { base: actual, src: 'Thu nhập thực tế tháng (cao hơn dự kiến)' };
  }
  const exp = Number(S.settings.expectedIncome) || 0;
  return exp > 0 ? { base: exp, src: 'Thu nhập dự kiến' } : { base: monthStats(mk).inc, src: 'Thu nhập thực tế tháng' };
}
/* Trả về danh sách hạng mục ngân sách: {key,name,icon,color,limit,spent,save(bool),cats[]} */
function budgetItems(mk) {
  const st = monthStats(mk), m = S.settings.method, items = [];
  if (m === 'category') {
    for (const [cid, lim] of Object.entries(S.settings.catBudgets || {})) {
      if (!(lim > 0)) continue; const c = cat(cid);
      if (c.hidden) continue;
      items.push({ key: cid, name: c.name, icon: c.icon, color: c.color, limit: lim, spent: st.byCat[cid] || 0, cats: [cid] });
    }
    items.sort((a, b) => b.spent / b.limit - a.spent / a.limit);
  } else if (m === 'jars') {
    const { base } = budgetBase(mk);
    for (const [k, j] of Object.entries(JARS)) {
      const cats = S.categories.filter(c => c.type === 'expense' && c.jar === k).map(c => c.id);
      items.push({ key: k, name: j.name, icon: j.icon, color: j.color, pct: S.settings.jars[k] || 0, limit: base * (S.settings.jars[k] || 0) / 100,
        spent: sum(cats, id => st.byCat[id] || 0), save: SAVE_JARS.includes(k), cats });
    }
  } else {
    const { base } = budgetBase(mk);
    for (const [k, g] of Object.entries(GROUPS)) {
      const cats = S.categories.filter(c => c.type === 'expense' && c.group === k).map(c => c.id);
      items.push({ key: k, name: g.name, icon: g.icon, color: g.color, pct: S.settings.rule[k] || 0, limit: base * (S.settings.rule[k] || 0) / 100,
        spent: sum(cats, id => st.byCat[id] || 0), save: k === 'savings', cats });
    }
  }
  return items;
}
function budgetLevel(it) {
  if (it.save || !(it.limit > 0)) return 'ok';
  const r = it.spent / it.limit; return r >= 1 ? 'over' : r >= 0.8 ? 'warn' : 'ok';
}
function budgetAlerts(mk) { return budgetItems(mk).filter(it => budgetLevel(it) !== 'ok'); }
function checkBudgetAfter(tx) {
  if (tx.type !== 'expense' || !isReport(tx) || mkey(tx.date) !== curMonth()) return;
  const it = budgetItems(curMonth()).find(i => i.cats.includes(tx.categoryId));
  if (!it || it.save || !(it.limit > 0)) return;
  const before = (it.spent - tx.amount) / it.limit, after = it.spent / it.limit;
  if (after >= 1 && before < 1) toast(`⛔ Vượt ngân sách "${it.name}" (${Math.round(after * 100)}%)`, 3500);
  else if (after >= 0.8 && before < 0.8) toast(`⚠️ "${it.name}" đã dùng ${Math.round(after * 100)}% ngân sách`, 3500);
}

// ================= Giao dịch định kỳ =================
function nextOccur(r, from) {
  const d = parseD(from);
  const iv = Math.max(1, r.interval || 1);
  if (r.freq === 'daily') d.setDate(d.getDate() + iv);
  else if (r.freq === 'weekly') d.setDate(d.getDate() + 7 * iv);
  else if (r.freq === 'yearly') d.setFullYear(d.getFullYear() + iv);
  else {
    const day = r.day || parseD(r.startDate).getDate(); // r.day: ngày trong tháng do người dùng dời lịch
    const y = d.getFullYear(), m = d.getMonth() + iv;
    const nd = new Date(y, m, 1); const dim = new Date(nd.getFullYear(), nd.getMonth() + 1, 0).getDate();
    nd.setDate(Math.min(day, dim)); return dstr(nd);
  }
  return dstr(d);
}
const FREQ = { daily: 'Hằng ngày', weekly: 'Hằng tuần', monthly: 'Hằng tháng', yearly: 'Hằng năm' };
const recMissingWallet = r => (r.type === 'transfer' ? [r.walletId, r.toWalletId] : [r.walletId]).some(id => !S.wallets.some(w => w.id === id));
async function processRecurring() {
  const t = today(); let n = 0, lost = 0;
  for (const r of S.recurring) {
    if (!r.active) continue; let guard = 0;
    if (recMissingWallet(r)) { if (r.nextDate <= t) lost++; continue; } // chờ chọn lại ví rồi mới ghi, tránh tiền rơi vào ví đã xoá
    while (r.nextDate && r.nextDate <= t && (!r.endDate || r.nextDate <= r.endDate) && guard++ < 400) {
      const tx = { id: uid(), type: r.type, amount: r.amount, walletId: r.walletId, toWalletId: r.toWalletId || null, categoryId: r.type === 'transfer' ? null : r.categoryId,
        date: r.nextDate, note: r.note || r.name || '', recurringId: r.id, createdAt: Date.now() };
      await save('transactions', tx); n++;
      r.nextDate = nextOccur(r, r.nextDate);
    }
    if (r.endDate && r.nextDate > r.endDate) r.active = false;
    await save('recurring', r);
  }
  if (lost) setTimeout(() => toast(`⚠️ ${lost} lịch định kỳ chưa ghi được vì ví đã bị xoá. Vào Định kỳ để chọn ví khác.`, 4500), n ? 3200 : 600);
  if (n) setTimeout(() => toast(`🔁 Đã tự ghi ${n} giao dịch định kỳ`), 600);
}

// ================= Vay nợ =================
const debtPaid = d => sum(d.payments || [], p => p.amount);
const debtLeft = d => Math.max(0, d.amount - debtPaid(d));
