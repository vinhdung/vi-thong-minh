'use strict';
// ================= Biểu tượng nét mảnh (SVG nhúng sẵn, chạy offline) =================
// Khoá là emoji cũ: phần điều khiển của app dùng nét mảnh, còn danh mục/ví/mục tiêu của người dùng vẫn là emoji.
const ICONS = {
  '🏠': '<path d="M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5"/>',
  '📒': '<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM4 17h15M9 8h6M9 12h4"/>',
  '📊': '<path d="M4 20h16M7 16v-5M12 16V5M17 16V9"/>',
  '☰': '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
  '＋': '<path d="M12 5v14M5 12h14"/>',
  '‹': '<path d="M15 5l-7 7 7 7"/>',
  '👁️': '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  '🙈': '<path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c6.500 0 10 7 10 7a17 17 0 0 1-3.200 4M6.200 6.800A16 16 0 0 0 2 12s3.500 7 10 7a10 10 0 0 0 4.500-1M9.900 9.900a3 3 0 0 0 4.200 4.200"/>',
  '⚙️': '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  '📤': '<path d="M12 15V3M7.500 7.500L12 3l4.500 4.500M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
  '📥': '<path d="M12 3v12M7.500 10.500L12 15l4.500-4.500M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
  '✏️': '<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500 4 20zM14 6.500l3 3"/>',
  '🎯': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  '🏆': '<path d="M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3.500 4M17 6h3a3 3 0 0 1-3.500 4M12 14v4M8 21h8M9.500 18h5"/>',
  '🔁': '<path d="M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3"/>',
  '🤝': '<circle cx="8.500" cy="8" r="3.500"/><path d="M2 20a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14a6.500 6.500 0 0 1 4 6"/>',
  '👛': '<path d="M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6M17 14h.01"/>',
  '🏷️': '<path d="M3 4v7l10 10 8-8L11 3H4a1 1 0 0 0-1 1zM7.500 7.500h.01"/>',
  '📖': '<path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>',
  '💾': '<path d="M5 3h11l4 4v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 3v5h8V3M7 21v-7h10v7"/>',
  '🔐': '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>',
  '🔓': '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.500-2"/>',
  '🙂': '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9v1M15 9v1M9 15c1.500 1.300 4.500 1.300 6 0"/>',
  '⏱️': '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.500 1.500M9 2h6"/>',
  '🕗': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  '🔔': '<path d="M6 16V10a6 6 0 0 1 12 0v6l2 2H4l2-2zM10 21h4"/>',
  '🗑️': '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  '💼': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 13h18"/>',
  '📈': '<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>',
  '📉': '<path d="M3 7l6 6 4-4 8 9M15 18h6v-6"/>',
  '🏦': '<path d="M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/>',
  '🧪': '<path d="M9 3h6M10 3v6L4.500 19a1.500 1.500 0 0 0 1.300 2h12.400a1.500 1.500 0 0 0 1.300-2L14 9V3M7.500 15h9"/>',
  '🛒': '<path d="M2 4h3l2.500 11h11L21 7H6"/><circle cx="9" cy="19.500" r="1.300"/><circle cx="17" cy="19.500" r="1.300"/>',
  '🧾': '<path d="M5 3l2 1.500L9.500 3 12 4.500 14.500 3 17 4.500 19 3v18l-2-1.500-2.500 1.500L12 19.500 9.500 21 7 19.500 5 21V3zM9 9h6M9 13h6"/>',
  '🔗': '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300"/>',
  '↩️': '<path d="M8 5L4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3"/>',
  '⏭️': '<path d="M5 5l9 7-9 7V5zM18 5v14"/>',
  '⚖️': '<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6L5 7zM19 7l-3 7h6l-3-7z"/>',
  '✅': '<path d="M4 12.500l5 5L20 6.500"/>',
  '✨': '<path d="M12 3l2 6.500L20.500 12 14 14.500 12 21l-2-6.500L3.500 12 10 9.500 12 3z"/>',
  '📄': '<path d="M6 2h8l5 5v15H6V2zM14 2v5h5M9 13h7M9 17h7"/>',
  '📋': '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/>',
  '🔄': '<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>'
};
ICONS['✍️'] = ICONS['✏️']; ICONS['🔒'] = ICONS['🔐'];
const ico = k => ICONS[k] ? `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>` : k;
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
// ================= Biểu đồ SVG (offline, không thư viện) =================
function donut(segs, size = 200, th = 28) {
  const r = (size - th) / 2, C = 2 * Math.PI * r, total = sum(segs, s => s.v);
  let off = 0, out = '';
  if (!total) out = `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--card2)" stroke-width="${th}"/>`;
  else for (const s of segs) {
    const len = s.v / total * C; const gap = segs.length > 1 ? Math.min(3, len / 3) : 0;
    out += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${th}"
      stroke-dasharray="${Math.max(0, len - gap)} ${C}" stroke-dashoffset="${-off}" stroke-linecap="butt" transform="rotate(-90 ${size / 2} ${size / 2})"/>`;
    off += len;
  }
  return `<svg class="chart" viewBox="0 0 ${size} ${size}">${out}</svg>`;
}
function barChart(data, opt = {}) {
  // data: [{label, a, b}] a=thu (xanh), b=chi (đỏ)
  const W = 340, H = opt.h || 170, pb = 22, pt = 14;
  const max = Math.max(1, ...data.map(d => Math.max(d.a || 0, d.b || 0)));
  const n = data.length, gw = W / n, bw = Math.min(16, gw / 3);
  let g = '';
  for (let i = 1; i <= 3; i++) { const y = pt + (H - pb - pt) * (1 - i / 3); g += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="2" y="${y - 3}" font-size="9" fill="var(--muted)">${short(max * i / 3)}</text>`; }
  data.forEach((d, i) => {
    const x = gw * i + gw / 2, hA = (H - pb - pt) * (d.a || 0) / max, hB = (H - pb - pt) * (d.b || 0) / max;
    if (opt.single) {
      g += `<rect x="${x - bw / 2}" y="${H - pb - hB}" width="${bw}" height="${Math.max(hB, d.b ? 2 : 0)}" rx="4" fill="${d.hl ? 'url(#gr)' : 'var(--primary2)'}" opacity="${d.hl ? 1 : .55}"/>`;
    } else {
      g += `<rect x="${x - bw - 1}" y="${H - pb - hA}" width="${bw}" height="${Math.max(hA, d.a ? 2 : 0)}" rx="4" fill="#10b981"/>`;
      g += `<rect x="${x + 1}" y="${H - pb - hB}" width="${bw}" height="${Math.max(hB, d.b ? 2 : 0)}" rx="4" fill="#ef4444"/>`;
    }
    if (d.label) g += `<text x="${x}" y="${H - 6}" font-size="10" text-anchor="middle" fill="var(--muted)" font-weight="${d.hl ? 700 : 400}">${d.label}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="gr" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#4f46e5"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs>${g}</svg>`;
}
function lineChart(series, opt = {}) {
  // series: [{values:[], color, dash}]
  const W = 340, H = opt.h || 150, pt = 12, pb = 18;
  const n = Math.max(...series.map(s => s.values.length)), max = Math.max(1, ...series.flatMap(s => s.values.filter(v => v != null)));
  let g = '';
  for (let i = 1; i <= 2; i++) { const y = pt + (H - pb - pt) * (1 - i / 2); g += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="2" y="${y - 3}" font-size="9" fill="var(--muted)">${short(max * i / 2)}</text>`; }
  for (const s of series) {
    const pts = s.values.map((v, i) => v == null ? null : [W * i / Math.max(1, n - 1), pt + (H - pb - pt) * (1 - v / max)]).filter(Boolean);
    if (!pts.length) continue;
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    if (s.fill) g += `<path d="${d} L${pts[pts.length - 1][0]} ${H - pb} L0 ${H - pb} Z" fill="${s.color}" opacity=".12"/>`;
    g += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" ${s.dash ? 'stroke-dasharray="5 5"' : ''}/>`;
  }
  [1, Math.ceil(n / 2), n].forEach(i => g += `<text x="${W * (i - 1) / Math.max(1, n - 1)}" y="${H - 4}" font-size="10" text-anchor="${i === 1 ? 'start' : i === n ? 'end' : 'middle'}" fill="var(--muted)">${i}</text>`);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;
}

// ================= Xuất Excel (.xlsx thật, tự đóng gói ZIP) =================
const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC_T[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zipStore(files) {
  const enc = new TextEncoder(), parts = [], central = []; let offset = 0;
  for (const [name, content] of files) {
    const nb = enc.encode(name), data = typeof content === 'string' ? enc.encode(content) : content, crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
    h.setUint16(10, 0, true); h.setUint16(12, 0x21, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true);
    h.setUint32(22, data.length, true); h.setUint16(26, nb.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), nb, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
    c.setUint16(12, 0, true); c.setUint16(14, 0x21, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
    c.setUint16(28, nb.length, true); c.setUint32(42, offset, true);
    central.push(new Uint8Array(c.buffer), nb);
    offset += 30 + nb.length + data.length;
  }
  const csize = sum(central, x => x.length);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function xmlEsc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, ''); }
function colName(i) { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
function buildXlsx(sheets) {
  const sheetXml = sh => {
    const rows = sh.rows.map((r, ri) => `<row r="${ri + 1}">` + r.map((v, ci) => {
      const ref = colName(ci) + (ri + 1);
      if (ri === 0) return `<c r="${ref}" t="inlineStr" s="2"><is><t>${xmlEsc(v)}</t></is></c>`;
      if (v == null || v === '') return '';
      if (typeof v === 'number') return `<c r="${ref}" s="1"><v>${v}</v></c>`;
      if (v && v.date) { const [y, m, d] = v.date.split('-').map(Number); const serial = (Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / 864e5; return `<c r="${ref}" s="3"><v>${serial}</v></c>`; }
      return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xmlEsc(v)}</t></is></c>`;
    }).join('') + '</row>').join('');
    const cols = sh.widths ? '<cols>' + sh.widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('') + '</cols>' : '';
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols}<sheetData>${rows}</sheetData></worksheet>`;
  };
  const files = [
    ['[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s, i) => `<sheet name="${xmlEsc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="dd/mm/yyyy"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`]
  ];
  sheets.forEach((s, i) => files.push([`xl/worksheets/sheet${i + 1}.xml`, sheetXml(s)]));
  return zipStore(files);
}
const TYPE_VN = { expense: 'Chi', income: 'Thu', transfer: 'Chuyển khoản' };
function exportExcel() {
  const txs = [...S.transactions].sort((a, b) => a.date < b.date ? -1 : 1);
  const s1 = { name: 'Giao dịch', widths: [12, 14, 16, 24, 20, 20, 36], rows: [['Ngày', 'Loại', 'Số tiền (VND)', 'Danh mục', 'Ví', 'Ví nhận', 'Ghi chú']] };
  for (const t of txs) s1.rows.push([{ date: t.date }, TYPE_VN[t.type], t.amount, t.type === 'transfer' ? '' : cat(t.categoryId).name, wal(t.walletId).name, t.toWalletId ? wal(t.toWalletId).name : '', t.note || '']);
  const s2 = { name: 'Ví', widths: [24, 16, 18], rows: [['Ví', 'Loại', 'Số dư hiện tại (VND)']] };
  for (const w of S.wallets) s2.rows.push([w.name + (w.archived ? ' (lưu trữ)' : ''), WTYPES[w.type]?.name || w.type, walletBalance(w.id)]);
  const months = [...new Set(txs.filter(t => t.date <= today()).map(t => mkey(t.date)))].sort();
  const s3 = { name: 'Tổng hợp tháng', widths: [10, 18, 18, 18, 14], rows: [['Tháng', 'Thu nhập', 'Chi tiêu', 'Chênh lệch', 'Tỷ lệ tiết kiệm']] };
  const s4 = { name: 'Theo danh mục', widths: [10, 26, 8, 18], rows: [['Tháng', 'Danh mục', 'Loại', 'Số tiền (VND)']] };
  for (const mk of months) {
    const st = monthStats(mk);
    s3.rows.push([mk, st.inc, st.exp, st.net, st.rate == null ? '' : Math.round(st.rate) + '%']);
    Object.entries(st.byCat).sort((a, b) => b[1] - a[1]).forEach(([cid, v]) => s4.rows.push([mk, cat(cid).name, cat(cid).type === 'income' ? 'Thu' : 'Chi', v]));
  }
  const s5 = { name: 'Vay nợ', widths: [12, 20, 16, 16, 16, 12, 14, 16, 30], rows: [['Loại', 'Người', 'Số tiền', 'Đã trả', 'Còn lại', 'Hạn', 'Lãi suất', 'Lãi đã trả', 'Ghi chú']] };
  for (const d of S.debts) s5.rows.push([d.kind === 'borrow' ? 'Đi vay' : 'Cho vay', d.person, d.amount, debtPaid(d), debtLeft(d), d.due ? { date: d.due } : '', rateText(d), intPaid(d), d.note || '']);
  const s6 = { name: 'Đầu tư', widths: [24, 16, 12, 12, 16, 16, 16, 16, 16], rows: [['Tên', 'Loại', 'Số lượng', 'Đơn vị', 'Vốn', 'Giá hiện tại', 'Giá trị', 'Lãi/lỗ tạm tính', 'Lãi/lỗ đã chốt']] };
  for (const h of S.holdings) { const p = holdPos(h); s6.rows.push([h.name, hk(h)[0], p.qty, h.unit, p.cost, p.price, p.value, p.gain, p.realized]); }
  const blob = buildXlsx(S.holdings.length ? [s1, s2, s3, s4, s5, s6] : [s1, s2, s3, s4, s5]);
  shareFile(blob, `ViThongMinh-${today().replace(/-/g, '')}.xlsx`, 'Xuất Excel');
}

// ================= Sao lưu / khôi phục =================
function backupData() {
  const settings = Object.assign({}, S.settings); delete settings.pinHash; delete settings.pinSalt; delete settings.bioId; delete settings.bkPass;
  return { app: 'vi-thong-minh', schema: 1, version: APP_VERSION, exportedAt: new Date().toISOString(),
    data: { wallets: S.wallets, categories: S.categories, transactions: S.transactions, goals: S.goals, recurring: S.recurring, debts: S.debts, incomes: S.incomes, holdings: S.holdings, settings } };
}
// ---------- Mã hoá AES-256-GCM, khoá dẫn xuất PBKDF2-SHA256 ----------
const KDF_ITER = 310000;
function toB64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
function fromB64(s) { return Uint8Array.from(atob(s), c => c.charCodeAt(0)); }
async function deriveKey(pass, salt, iter) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function encryptBackup(pass) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(pass, salt, KDF_ITER);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(backupData()))));
  return { app: 'vi-thong-minh', format: 'encrypted', v: 1, alg: 'AES-256-GCM', kdf: 'PBKDF2-SHA256', iter: KDF_ITER, salt: toB64(salt), iv: toB64(iv), exportedAt: new Date().toISOString(), data: toB64(ct) };
}
async function decryptBackup(obj, pass) {
  const key = await deriveKey(pass, fromB64(obj.salt), obj.iter || KDF_ITER);
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(obj.iv) }, key, fromB64(obj.data));
  return JSON.parse(new TextDecoder().decode(pt));
}
function exportBackup() { openBackupSheet(); }
async function importBackup(file) {
  let obj;
  try { obj = JSON.parse(await file.text()); } catch (e) { toast('❌ File không hợp lệ'); return; }
  if (!obj || obj.app !== 'vi-thong-minh') { toast('❌ Không phải file sao lưu Ví Thông Minh'); return; }
  if (obj.format === 'encrypted') { openRestoreSheet(obj); return; }
  if (!obj.data) { toast('❌ File sao lưu bị hỏng'); return; }
  applyBackup(obj);
}
const DATA_STORES = STORES.filter(s => s !== 'kv');
/* Kiểm tra file trước khi đụng tới dữ liệu đang có. Trả về mô tả lỗi, hoặc '' nếu hợp lệ */
function backupProblem(d) {
  if (!d || typeof d !== 'object') return 'thiếu phần dữ liệu';
  for (const s of ['wallets', 'categories', 'transactions']) if (!Array.isArray(d[s])) return `thiếu mục ${s}`;
  for (const s of DATA_STORES) {
    if (d[s] == null) continue; // file từ bản cũ có thể chưa có mục này
    if (!Array.isArray(d[s]) || d[s].some(o => !o || typeof o !== 'object' || typeof o.id !== 'string' || !o.id)) return `mục ${s} bị hỏng`;
  }
  if (!d.wallets.length) return 'không có ví nào';
  if (d.transactions.some(t => !['income', 'expense', 'transfer'].includes(t.type) || !Number.isFinite(t.amount) || !/^\d{4}-\d{2}-\d{2}$/.test(t.date))) return 'có giao dịch sai định dạng';
  return '';
}
/* Thay dữ liệu hiện tại, đồng thời giữ lại bản hiện tại trong máy để quay lại được */
async function swapData(data, settings) {
  const undo = { id: 'restore_undo', at: new Date().toISOString(), data: Object.fromEntries(DATA_STORES.map(s => [s, S[s]])), settings: S.settings };
  const map = Object.fromEntries(DATA_STORES.map(s => [s, data[s] || []])); map.kv = [settings, undo];
  await DB.replaceAll(map); UI.lastDel = null;
  await loadAll(); UI.undo = undo; applyTheme(); closeAllSheets(); UI.stack = []; UI.tab = 'home'; UI.txCat = ''; UI.txWallet = ''; render();
}
const keepSecrets = () => ({ pinHash: S.settings.pinHash, pinSalt: S.settings.pinSalt, bioId: S.settings.bioId, bkPass: S.settings.bkPass });
async function applyBackup(obj) {
  const bad = backupProblem(obj.data);
  if (bad) { alert(`File sao lưu không dùng được: ${bad}.\n\nDữ liệu hiện tại vẫn giữ nguyên.`); return false; }
  const n = obj.data.transactions.length;
  if (!confirm(`Khôi phục bản sao lưu ngày ${new Date(obj.exportedAt).toLocaleString('vi-VN')} (${n} giao dịch)?\n\nDữ liệu hiện tại (${S.transactions.length} giao dịch) sẽ được thay thế. App giữ lại một bản để bạn quay lại được trong Tiện ích.`)) return false;
  try { await swapData(obj.data, Object.assign({}, DEFAULT_SETTINGS, obj.data.settings || {}, keepSecrets(), { id: 'settings', onboarded: true })); }
  catch (e) { alert('Khôi phục không thành công: ' + (e.message || e) + '\n\nDữ liệu hiện tại vẫn giữ nguyên.'); return false; }
  toast(`✅ Đã khôi phục ${n} giao dịch`);
  return true;
}
async function undoRestore() {
  const u = UI.undo; if (!u) return;
  if (!confirm(`Quay lại dữ liệu trước lần khôi phục lúc ${new Date(u.at).toLocaleString('vi-VN')} (${u.data.transactions.length} giao dịch)?\n\nDữ liệu hiện tại (${S.transactions.length} giao dịch) sẽ được giữ lại thay chỗ, nên bạn vẫn đổi ngược lại được.`)) return;
  try { await swapData(u.data, Object.assign({}, u.settings, keepSecrets())); toast('↩️ Đã quay lại dữ liệu trước đó'); }
  catch (e) { alert('Không quay lại được: ' + (e.message || e) + '\n\nDữ liệu hiện tại vẫn giữ nguyên.'); }
}
async function shareFile(blob, name, title) {
  const file = new File([blob], name, { type: blob.type });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title }); return true; }
  } catch (e) { if (e && e.name === 'AbortError') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); return true;
}
// ================= Điều hướng & render =================
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = () => window.navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

function go(page) { UI.stack.push(page); render(); window.scrollTo(0, 0); }
function back() { UI.stack.pop(); render(); window.scrollTo(0, 0); }
function setTab(t) { UI.tab = t; UI.stack = []; render(); window.scrollTo(0, 0); }

// Sổ thu chi xem được 12 tháng tới (khoản ghi trước); các màn thống kê dừng ở tháng hiện tại
const inLedger = () => UI.tab === 'tx' && !UI.stack.length;
const maxMonth = () => inLedger() ? addMonth(curMonth(), 12) : curMonth();
function render() {
  if (UI.month > maxMonth()) UI.month = curMonth();
  document.body.classList.toggle('hideamt', !!UI.hide);
  const page = UI.stack[UI.stack.length - 1];
  let html;
  if (page) {
    const [p, arg] = page.split(':');
    html = (PAGES[p] || PAGES.more)(arg);
  } else html = { home: viewHome, tx: viewTx, report: viewReport, more: viewMore }[UI.tab]();
  $('#app').innerHTML = `<div class="fade-in">${html}</div>`;
  renderTabbar();
}
function renderTabbar() {
  const b = (t, i, l) => `<button class="${UI.tab === t ? 'on' : ''}" data-a="tab" data-v="${t}"><span class="i">${ico(i)}</span>${l}</button>`;
  $('#tabbar').innerHTML = b('home', '🏠', 'Tổng quan') + b('tx', '📒', 'Sổ thu chi') + `<button class="fab" data-a="addTx" aria-label="Thêm giao dịch">${ico('＋')}</button>` + b('report', '📊', 'Báo cáo') + b('more', '☰', 'Tiện ích');
}
function hdr(title, opt = {}) {
  return `<div class="hdr">${opt.back !== false && UI.stack.length ? `<button class="iconbtn back" data-a="back" aria-label="Quay lại">${ico('‹')}</button>` : ''}<h1>${title}</h1>${opt.right || ''}</div>`;
}
function monthBar() {
  return `<div class="monthbar"><button data-a="month" data-v="-1" aria-label="Tháng trước">‹</button><span class="m">${monthLabel(UI.month)}</span><button data-a="month" data-v="1" aria-label="Tháng sau" ${UI.month >= maxMonth() ? 'style="opacity:.3"' : ''}>›</button></div>`;
}
function icBox(icon, color, cls = 'ic') { return `<span class="${cls}" style="background:${color}22;color:${color}">${icon}</span>`; }
function emptyBox(e, t, btn) { return `<div class="empty"><div class="e">${e}</div>${t}${btn || ''}</div>`; }

function txItem(t, showDate) {
  const tr = t.type === 'transfer';
  const c = tr ? { icon: '🔄', color: '#3b82f6', name: 'Chuyển tiền' } : cat(t.categoryId);
  const title = tr ? `${esc(wal(t.walletId).name)} → ${esc(wal(t.toWalletId).name)}` : esc(c.name);
  const subs = [];
  if (showDate) subs.push(dshort(t.date));
  if (t.note) subs.push(esc(t.note));
  if (!tr) subs.push(esc(wal(t.walletId).name));
  const cls = tr ? 'trf' : t.type === 'income' ? 'inc' : 'exp';
  return `<button class="item" data-a="editTx" data-id="${t.id}">${icBox(c.icon, c.color)}<span class="mid"><div class="t">${title}${t.recurringId ? ' <span class="small">🔁</span>' : ''}${t.date > today() ? ' <span class="badge">Sắp tới</span>' : ''}</div><div class="s">${subs.join(' · ')}</div></span>
    <span class="r ${cls}">${tr ? money(t.amount) : money(t.type === 'income' ? t.amount : -t.amount, { sign: true })}</span></button>`;
}
function txGrouped(txs) {
  const days = {}; txs.sort(sortTx).forEach(t => (days[t.date] = days[t.date] || []).push(t));
  return Object.entries(days).map(([d, arr]) => {
    const net = sum(arr.filter(isReport), t => t.type === 'income' ? t.amount : -t.amount);
    return `<div class="day-h"><span>${dateLabel(d)}</span><span>${money(net, { sign: true })}</span></div><div class="list">${arr.map(t => txItem(t)).join('')}</div>`;
  }).join('');
}

// ---------- Tổng quan ----------
function viewHome() {
  const mk = curMonth(), st = monthStats(mk), h = new Date().getHours();
  const greet = h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  let out = hdr(`${greet} 👋`, { right: `<button class="iconbtn" data-a="toggleHide" aria-label="${UI.hide ? 'Hiện số tiền' : 'Ẩn số tiền'}">${ico(UI.hide ? '🙈' : '👁️')}</button><button class="iconbtn" data-a="go" data-v="settings" aria-label="Cài đặt">${ico('⚙️')}</button>` });
  out += `<p class="motto">${MOTTO}</p>`;
  const prevExp = monthStats(addMonth(mk, -1)).exp;
  const day = new Date().getDate();
  const al = assetsLiab(); const nwDelta = netWorth() - netWorth(addDays(mk + '-01', -1));
  const rate = st.rate == null ? null : Math.round(st.rate);
  const pb = (k, lbl, v, extra = '') => `<button class="pill" data-a="explain" data-v="${k}" style="text-align:left;color:inherit${extra}"><div class="lbl">${lbl} ›</div><div class="v">${v}</div></button>`;
  out += `<div class="hero"><button data-a="netWorth" style="display:block;width:100%;text-align:left;color:inherit;position:relative;z-index:1"><div class="lbl">Tổng tài sản ròng · chạm để xem chi tiết ›</div><div class="big" style="margin-bottom:2px">${money(netWorth())}</div></button>
    <button data-a="explain" data-v="delta" class="lbl" style="display:block;color:inherit;margin-bottom:12px;position:relative;z-index:1">${nwDelta >= 0 ? '▲' : '▼'} ${money(Math.abs(nwDelta))} so với đầu tháng ›</button>
    <div class="row" style="margin-bottom:10px"><button class="pill" data-a="netWorth" style="text-align:left;color:inherit"><div class="lbl">💰 Tổng tài sản ›</div><div class="v">${money(al.assets)}</div></button>
    <button class="pill" data-a="netWorth" style="text-align:left;color:inherit"><div class="lbl">💳 Nợ phải trả ›</div><div class="v">${money(al.liab ? -al.liab : 0)}</div></button></div>
    <div class="row" style="margin-bottom:10px">${pb('inc', `⬇ Thu tháng ${+mk.slice(5)}`, money(st.inc))}${pb('exp', `⬆ Chi tháng ${+mk.slice(5)}`, money(st.exp))}</div>
    <div class="row mini">${pb('rate', 'Tiết kiệm', rate == null ? '—' : rate + '%')}${pb('avg', 'Chi TB/ngày', short(st.exp / day))}${pb('prev', 'Chi th. trước', short(prevExp))}</div></div>`;
  out += reminderBar();
  const K = {}; // từng thẻ, xếp theo tuỳ chỉnh của người dùng
  K.say = sayBox('Ghi nhanh: ăn trưa 45k momo');
  K.quick = `<div class="grid4" style="margin-bottom:14px">
    ${[['budget', '🎯', 'Ngân sách', '#4f46e5'], ['goals', '🏆', 'Mục tiêu', '#f59e0b'], ['recurring', '🔁', 'Định kỳ', '#10b981'], ['debts', '🤝', 'Vay nợ', '#ec4899']]
      .map(([p, i, l, c]) => `<button class="tile" data-a="go" data-v="${p}">${icBox(ico(i), c)}${l}</button>`).join('')}</div>`;
  K.income = incomeHomeCard();
  K.budget = budgetCard(mk, 4);
  // 7 ngày
  const d7 = []; for (let i = 6; i >= 0; i--) { const d = addDays(today(), -i); d7.push({ label: i ? WD[parseD(d).getDay()].replace('Thứ ', 'T').replace('Chủ nhật', 'CN') : 'Nay', b: sum(S.transactions.filter(t => t.date === d && t.type === 'expense' && isReport(t)), t => t.amount), hl: !i }); }
  K.week = `<button class="card" style="display:block;width:100%;text-align:left" data-a="explain" data-v="7d"><h3>📉 Chi tiêu 7 ngày qua <span class="more">${money(sum(d7, x => x.b))} ›</span></h3>${barChart(d7, { single: true, h: 130 })}</button>`;
  // Ví
  const ws = activeWallets();
  K.wallets = `<div class="card"><h3>👛 Ví của tôi <button class="more" data-a="go" data-v="wallets">Tất cả ›</button></h3>${ws.slice(0, 5).map(w => {
    const b = walletBalance(w.id);
    return `<button class="item" style="padding:8px 0" data-a="go" data-v="wallet:${w.id}">${icBox(w.icon, w.color)}<span class="mid"><div class="t">${esc(w.name)}</div><div class="s">${WTYPES[w.type]?.name || ''}</div></span><span class="r ${b < 0 ? 'exp' : ''}">${money(b)}</span></button>`;
  }).join('')}</div>`;
  // Mục tiêu
  const gs = S.goals.filter(g => !g.done).slice(0, 3);
  if (gs.length) K.goals = `<div class="card"><h3>🏆 Mục tiêu tiết kiệm <button class="more" data-a="go" data-v="goals">Tất cả ›</button></h3>${gs.map(goalRow).join('')}</div>`;
  // Nợ
  const open = S.debts.filter(d => debtLeft(d) > 0);
  if (open.length) {
    const owe = sum(open.filter(d => d.kind === 'borrow'), debtLeft), lent = sum(open.filter(d => d.kind === 'lend'), debtLeft);
    const overdue = open.filter(d => debtDue(d) && debtDue(d) < today()).length;
    K.debts = `<button class="card" style="display:block;width:100%;text-align:left" data-a="go" data-v="debts"><h3>🤝 Vay nợ ${overdue ? `<span class="badge red">${overdue} quá hạn</span>` : ''}<span class="more">›</span></h3>
      <div class="grid2"><div><div class="muted small">Tôi đang nợ</div><b class="exp">${money(owe)}</b></div><div><div class="muted small">Người khác nợ tôi</div><b class="inc">${money(lent)}</b></div></div></button>`;
  }
  // Gần đây
  const recent = S.transactions.filter(t => t.date <= today()).sort(sortTx).slice(0, 6);
  K.recent = `<div class="card" style="padding-bottom:6px"><h3>🧾 Giao dịch gần đây <button class="more" data-a="tab" data-v="tx">Xem sổ ›</button></h3>${recent.length ? recent.map(t => txItem(t, true).replace('class="item"', 'class="item" style="padding:9px 0"')).join('') : emptyBox('✍️', 'Chưa có giao dịch nào.<br>Nhấn nút <b>+</b> để ghi khoản đầu tiên.')}</div>`;
  const lay = homeLayout();
  out += lay.filter(c => c.on).map(c => K[c.id] || '').join('');
  out += `<button class="btn sec sm" data-a="homeEdit">${ico('⚙️')} Tuỳ chỉnh trang chủ</button>`;
  return out;
}
function homeBanners() {
  const b = [];
  const s = S.settings;
  if (isIOS && !isStandalone() && !s.installedHintDismissed)
    b.push(`<div class="banner info"><span class="e">📲</span><div><b>Cài vào màn hình chính</b><div class="small">Để dùng offline và giữ dữ liệu an toàn lâu dài.</div></div><button class="x" data-a="go" data-v="guide">Xem ›</button></div>`);
  if (S.transactions.length) {
    const days = s.lastBackup ? Math.floor((Date.now() - new Date(s.lastBackup)) / 864e5) : null;
    if (days == null || days >= (s.backupEvery || 7))
      b.push(`<div class="banner warn"><span class="e">💾</span><div><b>${days == null ? 'Bạn chưa sao lưu lần nào' : `Đã ${days} ngày chưa sao lưu`}</b><div class="small">Dữ liệu chỉ nằm trên máy này. Hãy lưu file vào iCloud Drive.</div></div><button class="x" data-a="backup">Sao lưu</button></div>`);
  }
  if (s.remindDaily && new Date().getHours() >= (s.remindHour || 20) && !S.transactions.some(t => t.date === today()))
    b.push(`<div class="banner info"><span class="e">✍️</span><div><b>Hôm nay bạn chưa ghi chép</b><div class="small">Dành 30 giây ghi lại các khoản chi trong ngày nhé.</div></div><button class="x" data-a="addTx">Ghi ngay</button></div>`);
  const al = budgetAlerts(curMonth()), over = al.filter(i => budgetLevel(i) === 'over');
  if (over.length) b.push(`<div class="banner danger"><span class="e">⛔</span><div><b>Vượt ngân sách: ${over.map(i => esc(i.name)).join(', ')}</b><div class="small">Xem chi tiết để điều chỉnh chi tiêu.</div></div><button class="x" data-a="go" data-v="budget">Xem</button></div>`);
  const incDue = incomeOccurrences(addDays(today(), 3)).filter(o => o.src === 'item' && o.status !== 'received');
  if (incDue.length) b.push(`<div class="banner info"><span class="e">📥</span><div><b>${incDue.length} khoản thu dự kiến đến hạn/quá hạn</b><div class="small">Đã nhận tiền thì bấm “Đã nhận” để ghi vào ví.</div></div><button class="x" data-a="go" data-v="incomes">Xem</button></div>`);
  const due = S.debts.filter(d => debtLeft(d) > 0 && debtDue(d) && daysBetween(today(), debtDue(d)) <= 3);
  if (due.length) b.push(`<div class="banner warn"><span class="e">⏰</span><div><b>${due.length} khoản vay/nợ sắp đến hạn hoặc quá hạn</b></div><button class="x" data-a="go" data-v="debts">Xem</button></div>`);
  return b;
}
function budgetCard(mk, limit) {
  const items = budgetItems(mk);
  const mName = { jars: '6 chiếc lọ (JARS)', '503020': 'Quy tắc 50/30/20', category: 'Theo danh mục' }[S.settings.method];
  let body;
  if (!items.length || (S.settings.method !== 'category' && !budgetBase(mk).base)) {
    body = S.settings.method === 'category'
      ? emptyBox('🎯', 'Chưa đặt hạn mức cho danh mục nào.', `<button class="btn sm" data-a="editCatBudgets">Thiết lập ngân sách</button>`)
      : emptyBox('💼', 'Chưa có thu nhập tháng này để phân bổ.<br>Nhập <b>thu nhập dự kiến</b> hoặc ghi khoản thu.', `<button class="btn sm" data-a="editIncome">Nhập thu nhập dự kiến</button>`);
  } else body = items.slice(0, limit || 99).map(budgetRow).join('');
  return `<div class="card"><h3>🎯 Ngân sách · <span class="muted small" style="font-weight:600">${mName}</span> <button class="more" data-a="go" data-v="budget">Chi tiết ›</button></h3>${body}</div>`;
}
function budgetRow(it) {
  const lv = budgetLevel(it), pct = it.limit > 0 ? it.spent / it.limit * 100 : 0, left = it.limit - it.spent;
  const badge = it.save ? `<span class="badge green">${Math.round(pct)}%</span>` : lv === 'over' ? `<span class="badge red">Vượt ${Math.round(pct - 100)}%</span>` : lv === 'warn' ? `<span class="badge orange">${Math.round(pct)}%</span>` : `<span class="badge">${Math.round(pct)}%</span>`;
  return `<div class="bud"><div class="top">${it.icon} ${esc(it.name)}${it.pct != null ? ` <span class="muted small">(${it.pct}%)</span>` : ''} ${badge}<span class="amt">${money(it.spent)}</span></div>
    <div class="prog ${it.save ? '' : lv}"><i style="width:${clamp(pct, 0, 100)}%;${it.save ? 'background:linear-gradient(90deg,#10b981,#14b8a6)' : ''}"></i></div>
    <div class="bot"><span>${it.save ? 'Đã để dành' : 'Hạn mức'} ${money(it.limit)}</span><span>${it.save ? (left > 0 ? 'Còn thiếu ' + money(left) : '🎉 Đạt mục tiêu') : left >= 0 ? 'Còn ' + money(left) : 'Vượt ' + money(-left)}</span></div></div>`;
}
function goalRow(g) {
  const saved = goalSaved(g), pct = g.target ? saved / g.target * 100 : 0;
  return `<button class="item" style="padding:8px 0" data-a="openGoal" data-id="${g.id}">${icBox(g.icon, g.color)}<span class="mid"><div class="t">${esc(g.name)}</div>
    <div class="prog"><i style="width:${clamp(pct, 0, 100)}%;background:${g.color}"></i></div><div class="s">${money(saved)} / ${money(g.target)} · ${Math.round(pct)}%</div></span></button>`;
}
const goalSaved = g => sum(g.contributions || [], c => c.amount);

// ---------- Sổ thu chi ----------
// Bỏ dấu tiếng Việt để gõ "tien nha" vẫn ra "Tiền nhà"
const plain = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
/* Mọi từ phải khớp với ghi chú, danh mục, ví hoặc số tiền (nhận cả dạng 50k, 2tr, 50.000) */
function txMatcher(q, whole) {
  const words = plain(q).split(/\s+/).filter(Boolean).map(w => {
    const u = w.match(/^(\d+)(?:[.,](\d+))?(k|tr)$/), num = /^[\d.,]+$/.test(w) ? w.replace(/[.,]/g, '') : '';
    return { key: w.replace(/[^a-z0-9]+/g, ' ').trim(), num, exact: u ? Math.round(parseFloat(u[1] + '.' + (u[2] || 0)) * (u[3] === 'k' ? 1e3 : 1e6)) : 0 };
  });
  const cn = new Map(S.categories.map(c => [c.id, plain(c.name)])), wn = new Map(S.wallets.map(w => [w.id, plain(w.name)]));
  return t => {
    const text = ' ' + [plain(t.note), t.type === 'transfer' ? 'chuyen tien' : cn.get(t.categoryId), wn.get(t.walletId), wn.get(t.toWalletId)].join(' ').replace(/[^a-z0-9]+/g, ' ') + ' ';
    return words.every(x => (x.key && text.includes(' ' + x.key + (whole ? ' ' : ''))) || (x.num && String(t.amount).includes(x.num)) || (x.exact && t.amount === x.exact));
  };
}
const TX_PAGE = 200;
function viewTx() {
  const q = UI.txSearch.trim(), everywhere = q && UI.txScope !== 'month';
  let txs = everywhere ? [...S.transactions] : txInMonth(UI.month);
  if (UI.txFilter !== 'all') txs = txs.filter(t => t.type === UI.txFilter);
  if (UI.txWallet) txs = txs.filter(t => t.walletId === UI.txWallet || t.toWalletId === UI.txWallet);
  if (UI.txCat) txs = txs.filter(t => t.categoryId === UI.txCat);
  // ưu tiên khớp trọn từ ("nha" không ra "nhật"); không có thì khớp phần đầu của từ
  if (q) { const hit = txs.filter(txMatcher(q, true)); txs = hit.length ? hit : txs.filter(txMatcher(q)); }
  const inc = sum(txs.filter(t => t.type === 'income' && isReport(t)), t => t.amount), exp = sum(txs.filter(t => t.type === 'expense' && isReport(t)), t => t.amount);
  const chip = (v, l) => `<button class="chip ${UI.txFilter === v ? 'on' : ''}" data-a="txFilter" data-v="${v}">${l}</button>`;
  let out = hdr('Sổ thu chi', { right: `<button class="iconbtn" data-a="exportExcel" aria-label="Xuất Excel">${ico('📤')}</button>` });
  if (!everywhere) out += monthBar();
  out += `<input class="search" type="search" placeholder="🔍 Tìm theo ghi chú, danh mục, số tiền" value="${esc(UI.txSearch)}" data-input="txSearch">`;
  if (q) out += `<div class="seg"><button class="${everywhere ? 'on' : ''}" data-a="txScope" data-v="all">Mọi tháng</button><button class="${everywhere ? '' : 'on'}" data-a="txScope" data-v="month">Chỉ ${monthLabel(UI.month).toLowerCase()}</button></div>`;
  out += `<div class="chips">${chip('all', 'Tất cả')}${chip('expense', 'Chi')}${chip('income', 'Thu')}${chip('transfer', 'Chuyển ví')}
    ${activeWallets().map(w => `<button class="chip ${UI.txWallet === w.id ? 'on' : ''}" data-a="txWallet" data-v="${w.id}">${w.icon} ${esc(w.name)}</button>`).join('')}</div>`;
  if (UI.txCat) out += `<div class="chips"><button class="chip on" data-a="txCat" data-v="">${cat(UI.txCat).icon} ${esc(cat(UI.txCat).name)} ✕</button></div>`;
  out += `<div class="card grid2" style="gap:0"><div><div class="muted small">Tổng thu</div><b class="inc">${money(inc)}</b></div><div style="text-align:right"><div class="muted small">Tổng chi</div><b class="exp">${money(exp)}</b></div></div>`;
  if (q && txs.length) out += `<p class="note">Tìm thấy ${txs.length} giao dịch.</p>`;
  const lim = UI.txLimit || TX_PAGE; txs.sort(sortTx);
  out += txs.length ? `<div id="txlist">${txGrouped(txs.slice(0, lim))}</div>${txs.length > lim ? `<button class="btn sec" data-a="txMore">Xem thêm ${Math.min(TX_PAGE, txs.length - lim)} giao dịch</button>` : ''}` : emptyBox('📭', 'Không có giao dịch nào phù hợp.');
  return out;
}

// ---------- Báo cáo ----------
function viewReport() {
  const mk = UI.month, st = monthStats(mk), type = UI.repType;
  const rm = `<div class="seg"><button class="${UI.repMode !== 'an' ? 'on' : ''}" data-a="repMode" data-v="month">Theo tháng</button><button class="${UI.repMode === 'an' ? 'on' : ''}" data-a="repMode" data-v="an">Phân tích chi</button></div>`;
  if (UI.repMode === 'an') return hdr('Báo cáo') + rm + viewAnalytics();
  let out = hdr('Báo cáo') + rm + monthBar();
  out += `<div class="seg"><button class="${type === 'expense' ? 'on' : ''}" data-a="repType" data-v="expense">Chi tiêu</button><button class="${type === 'income' ? 'on' : ''}" data-a="repType" data-v="income">Thu nhập</button></div>`;
  const dim = daysInMonth(mk), daysPassed = mk === curMonth() ? new Date().getDate() : mk < curMonth() ? dim : 0;
  const prev = monthStats(addMonth(mk, -1));
  // tháng chưa kết thúc: so với cùng số ngày của tháng trước
  const pm = addMonth(mk, -1), cut = mk === curMonth() ? Math.min(daysPassed, daysInMonth(pm)) : daysInMonth(pm), partial = mk === curMonth() && daysPassed < dim;
  const prevExp = sum(prev.txs.filter(t => t.type === 'expense' && +t.date.slice(8) <= cut), t => t.amount);
  const chg = prevExp ? Math.round((st.exp - prevExp) / prevExp * 100) : null;
  out += `<div class="card"><h3>📋 Tổng kết ${monthLabel(mk).toLowerCase()}</h3>
    <div class="stat"><span>Thu nhập</span><b class="inc">${money(st.inc)}</b></div>
    <div class="stat"><span>Chi tiêu</span><b class="exp">${money(st.exp)}</b></div>
    <div class="stat"><span>Chênh lệch</span><b class="${st.net >= 0 ? 'inc' : 'exp'}">${money(st.net, { sign: true })}</b></div>
    ${st.saved ? `<div class="stat"><span>Trong chi có tiền để dành</span><b>${money(st.saved)}</b></div>` : ''}
    <div class="stat"><span>Tỷ lệ tiết kiệm</span><b>${st.rate == null ? '—' : Math.round(st.rate) + '%'}</b></div>
    <div class="stat"><span>Chi trung bình/ngày</span><b>${daysPassed ? money(st.exp / daysPassed) : '—'}</b></div>
    ${mk === curMonth() && daysPassed ? `<div class="stat"><span>Dự báo chi cả tháng</span><b>${money(forecastMonth().total)}</b></div>` : ''}
    <div class="stat"><span>${partial ? `So với ${cut} ngày đầu tháng trước` : 'So với tháng trước'}</span><b class="${chg > 0 ? 'exp' : 'inc'}">${chg == null ? '—' : (chg > 0 ? '▲ ' : '▼ ') + Math.abs(chg) + '%'}</b></div></div>`;
  // Donut
  const entries = Object.entries(st.byCat).filter(([cid]) => cat(cid).type === type).sort((a, b) => b[1] - a[1]);
  const total = sum(entries, e => e[1]);
  const segs = entries.map(([cid, v]) => ({ v, color: cat(cid).color }));
  out += `<div class="card"><h3>${type === 'expense' ? '🍩 Cơ cấu chi tiêu' : '🍩 Nguồn thu nhập'}</h3>`;
  if (!total) out += emptyBox('📊', 'Chưa có dữ liệu trong tháng.');
  else out += `<div class="donut-wrap">${donut(segs)}<div class="donut-c"><div><span class="muted small">Tổng</span><b>${money(total)}</b></div></div></div>
    <div class="legend">${entries.map(([cid, v]) => `<button class="lg" data-a="repCat" data-v="${cid}"><span class="dot" style="background:${cat(cid).color}"></span><span class="n">${cat(cid).icon} ${esc(cat(cid).name)}</span><span class="p">${(v / total * 100).toFixed(1)}%</span><span class="v">${money(v)}</span></button>`).join('')}</div>`;
  out += `</div>`;
  // Theo nhóm ngân sách
  if (type === 'expense' && total) {
    const m = S.settings.method === 'jars' ? 'jars' : '503020';
    const groups = m === 'jars' ? JARS : GROUPS, keyF = m === 'jars' ? 'jar' : 'group';
    const gv = Object.entries(groups).map(([k, g]) => ({ ...g, v: sum(entries.filter(([cid]) => cat(cid)[keyF] === k), e => e[1]) })).filter(g => g.v);
    out += `<div class="card"><h3>🧩 Phân bổ theo ${m === 'jars' ? '6 chiếc lọ' : 'nhóm 50/30/20'}</h3>${gv.map(g => `<div class="bud"><div class="top">${g.icon} ${g.name}<span class="amt">${money(g.v)}</span></div><div class="prog"><i style="width:${g.v / total * 100}%;background:${g.color}"></i></div><div class="bot"><span>${(g.v / total * 100).toFixed(1)}% tổng chi</span><span>${st.inc ? (g.v / st.inc * 100).toFixed(1) + '% thu nhập' : ''}</span></div></div>`).join('')}</div>`;
  }
  // Xu hướng 6 tháng
  const trend = []; for (let i = 5; i >= 0; i--) { const m = addMonth(mk, -i), s = monthStats(m); trend.push({ label: 'T' + (+m.slice(5)), a: s.inc, b: s.exp, hl: !i }); }
  out += `<div class="card"><h3>📈 Thu – chi 6 tháng</h3>${barChart(trend)}<div class="legend" style="grid-template-columns:1fr 1fr"><div class="lg"><span class="dot" style="background:#10b981"></span>Thu nhập</div><div class="lg"><span class="dot" style="background:#ef4444"></span>Chi tiêu</div></div></div>`;
  // Lũy kế theo ngày
  if (type === 'expense') {
    const cum = (m, upto) => { let c = 0; const arr = []; const dd = daysInMonth(m); for (let d = 1; d <= dd; d++) { const ds = `${m}-${pad2(d)}`; c += sum(S.transactions.filter(t => t.date === ds && t.type === 'expense' && isReport(t)), t => t.amount); arr.push(upto && d > upto ? null : c); } return arr; };
    out += `<div class="card"><h3>📅 Chi tiêu lũy kế theo ngày</h3>${lineChart([{ values: cum(addMonth(mk, -1)), color: '#94a3b8', dash: true }, { values: cum(mk, mk === curMonth() ? new Date().getDate() : 0), color: '#8b5cf6', fill: true }])}
      <div class="legend" style="grid-template-columns:1fr 1fr"><div class="lg"><span class="dot" style="background:#8b5cf6"></span>Tháng này</div><div class="lg"><span class="dot" style="background:#94a3b8"></span>Tháng trước</div></div></div>`;
    const top = st.txs.filter(t => t.type === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 5);
    if (top.length) out += `<div class="card" style="padding-bottom:6px"><h3>🔝 5 khoản chi lớn nhất</h3>${top.map(t => txItem(t, true).replace('class="item"', 'class="item" style="padding:9px 0"')).join('')}</div>`;
  }
  // Theo ví
  const byW = {}; st.txs.filter(t => t.type === type).forEach(t => byW[t.walletId] = (byW[t.walletId] || 0) + t.amount);
  const we = Object.entries(byW).sort((a, b) => b[1] - a[1]);
  if (we.length) out += `<div class="card"><h3>👛 ${type === 'expense' ? 'Chi' : 'Thu'} theo ví</h3>${we.map(([wid, v]) => `<div class="stat"><span>${wal(wid).icon} ${esc(wal(wid).name)}</span><b>${money(v)}</b></div>`).join('')}</div>`;
  return out;
}

// ---------- Tiện ích ----------
function viewMore() {
  let out = hdr('Tiện ích');
  const tiles = [['wallets', '👛', 'Ví & tài khoản', '#4f46e5'], ['budget', '🎯', 'Ngân sách', '#8b5cf6'], ['goals', '🏆', 'Mục tiêu', '#f59e0b'], ['recurring', '🔁', 'Định kỳ', '#10b981'],
    ['debts', '🤝', 'Vay nợ', '#ec4899'], ['invest', '📈', 'Đầu tư', '#4f46e5'], ['incomes', '📥', 'Expected Income', '#059669'], ['categories', '🏷️', 'Danh mục', '#06b6d4'], ['settings', '⚙️', 'Cài đặt', '#64748b'], ['guide', '📖', 'Hướng dẫn', '#ef4444']];
  out += `<div class="grid4" style="margin-bottom:14px">${tiles.map(([p, i, l, c]) => `<button class="tile" data-a="go" data-v="${p}">${icBox(ico(i), c)}${l}</button>`).join('')}</div>`;
  out += `<div class="sec-t">Dữ liệu</div><div class="list">
    <button class="item chev" data-a="backup">${icBox(ico('💾'), '#10b981')}<span class="mid"><div class="t">Sao lưu mã hoá (iCloud Drive)</div><div class="s">${S.settings.lastBackup ? 'Lần cuối: ' + new Date(S.settings.lastBackup).toLocaleString('vi-VN') : 'Chưa sao lưu lần nào'}</div></span></button>
    <button class="item chev" data-a="restore">${icBox(ico('📥'), '#3b82f6')}<span class="mid"><div class="t">Khôi phục từ file sao lưu</div><div class="s">Chọn file .json đã lưu</div></span></button>
    ${UI.undo ? `<button class="item chev" data-a="undoRestore">${icBox(ico('↩️'), '#f59e0b')}<span class="mid"><div class="t">Quay lại trước khi khôi phục</div><div class="s">${UI.undo.data.transactions.length} giao dịch · ${new Date(UI.undo.at).toLocaleString('vi-VN')}</div></span></button>` : ''}
    <button class="item chev" data-a="exportExcel">${icBox(ico('📊'), '#16a34a')}<span class="mid"><div class="t">Xuất báo cáo Excel</div><div class="s">⚠️ File Excel không mã hoá – chỉ xuất khi cần, xoá sau khi dùng</div></span></button></div>`;
  out += `<div class="sec-t">Sắp ra mắt</div><div class="list">
    <div class="item">${icBox(ico('🏦'), '#94a3b8')}<span class="mid"><div class="t">Nhập sao kê ngân hàng</div><div class="s">Nhập file CSV/Excel từ ngân hàng</div></span><span class="badge">Sau MVP</span></div></div>`;
  out += `<p class="note" style="text-align:center">Ví Thông Minh v${APP_VERSION} · Dữ liệu chỉ lưu trên thiết bị này, không gửi đi đâu.</p>`;
  return out;
}
// ================= Trang con =================
const PAGES = {
  wallets() {
    const ws = activeWallets(), arch = S.wallets.filter(w => w.archived);
    const { assets, liab } = assetsLiab(); // cùng công thức với Tổng quan (gồm cả cho vay / đi vay)
    let out = hdr('Ví & tài khoản', { right: `<button class="iconbtn" data-a="editWallet" aria-label="Thêm mới">${ico('＋')}</button>` });
    out += `<div class="hero"><div class="lbl">Tài sản ròng</div><div class="big">${money(netWorth())}</div><div class="row"><div class="pill"><div class="lbl">Tổng tài sản</div><div class="v">${money(assets)}</div></div><div class="pill"><div class="lbl">Nợ phải trả</div><div class="v">${money(liab ? -liab : 0)}</div></div></div></div>`;
    const groups = {}; ws.forEach(w => (groups[w.type] = groups[w.type] || []).push(w));
    for (const [t, arr] of Object.entries(groups)) {
      out += `<div class="sec-t">${WTYPES[t]?.icon || ''} ${WTYPES[t]?.name || t} · ${money(sum(arr, w => walletBalance(w.id)))}</div><div class="list">`;
      out += arr.map(w => {
        const b = walletBalance(w.id);
        const sub = w.type === 'credit' && w.limit ? `Hạn mức ${short(w.limit)} · Còn dùng ${money(w.limit + b)}` : (w.includeTotal === false ? 'Không tính vào tổng' : WTYPES[w.type]?.name);
        return `<button class="item chev" data-a="go" data-v="wallet:${w.id}">${icBox(w.icon, w.color)}<span class="mid"><div class="t">${esc(w.name)}</div><div class="s">${sub}</div></span><span class="r ${b < 0 ? 'exp' : ''}">${money(b)}</span></button>`;
      }).join('') + '</div>';
    }
    if (arch.length) out += `<div class="sec-t">Đã lưu trữ</div><div class="list">${arch.map(w => `<button class="item chev" data-a="go" data-v="wallet:${w.id}">${icBox(w.icon, '#94a3b8')}<span class="mid"><div class="t">${esc(w.name)}</div></span><span class="r">${money(walletBalance(w.id))}</span></button>`).join('')}</div>`;
    out += `<button class="btn" data-a="editWallet">${ico('＋')} Thêm ví / tài khoản</button><button class="btn sec" data-a="addTransfer">${ico('🔄')} Chuyển tiền giữa các ví</button>`;
    return out;
  },
  wallet(id) {
    const w = wal(id), b = walletBalance(id);
    const txs = S.transactions.filter(t => t.walletId === id || t.toWalletId === id);
    const mk = curMonth(), mt = txs.filter(t => t.date.startsWith(mk) && t.date <= today());
    const inflow = sum(mt, t => (t.type === 'income' && t.walletId === id) || (t.type === 'transfer' && t.toWalletId === id) ? t.amount : 0);
    const outflow = sum(mt, t => (t.type === 'expense' && t.walletId === id) || (t.type === 'transfer' && t.walletId === id) ? t.amount : 0);
    let out = hdr(`${w.icon} ${esc(w.name)}`, { right: `<button class="iconbtn" data-a="editWallet" data-id="${id}" aria-label="Sửa ví">${ico('✏️')}</button>` });
    out += `<div class="hero" style="background:linear-gradient(135deg, ${w.color}, ${w.color}aa)"><div class="lbl">${w.type === 'credit' ? 'Số dư (âm = dư nợ)' : 'Số dư hiện tại'}</div><div class="big">${money(b)}</div>
      <div class="row"><div class="pill"><div class="lbl">Vào tháng này</div><div class="v">${money(inflow)}</div></div><div class="pill"><div class="lbl">Ra tháng này</div><div class="v">${money(outflow)}</div></div></div>
      ${w.type === 'credit' && w.limit ? `<div class="lbl" style="margin-top:10px">Hạn mức ${money(w.limit)} · Còn dùng được <b>${money(w.limit + b)}</b>${w.statementDay ? ` · Sao kê ngày ${w.statementDay}` : ''}</div>` : ''}</div>`;
    out += `<div class="grid2" style="margin-bottom:6px"><button class="btn sec sm" data-a="adjustWallet" data-id="${id}">${ico('⚖️')} Điều chỉnh số dư</button><button class="btn sec sm" data-a="addTransfer" data-id="${id}">${ico('🔄')} Chuyển tiền</button></div>`;
    out += txs.length ? txGrouped(txs.slice().sort(sortTx).slice(0, 150)) : emptyBox('📭', 'Ví chưa có giao dịch.');
    return out;
  },
  budget() {
    const mk = UI.month, m = S.settings.method, items = budgetItems(mk), st = monthStats(mk);
    let out = hdr('Ngân sách') + monthBar();
    out += `<div class="seg">${[['jars', '6 Lọ JARS'], ['503020', '50/30/20'], ['category', 'Theo danh mục']].map(([v, l]) => `<button class="${m === v ? 'on' : ''}" data-a="setMethod" data-v="${v}">${l}</button>`).join('')}</div>`;
    const dim = daysInMonth(mk), dleft = mk === curMonth() ? dim - new Date().getDate() + 1 : 0;
    if (m !== 'category') {
      const { base, src } = budgetBase(mk);
      out += `<div class="card"><h3>💼 Thu nhập để phân bổ <button class="more" data-a="editIncome">Sửa</button></h3><div class="big" style="font-size:26px;font-weight:800">${money(base)}</div><div class="muted small">Nguồn: ${src} · Thực tế tháng: ${money(st.inc)}</div><button class="chip" style="margin-top:8px" data-a="go" data-v="incomes">📥 Xem thu nhập dự kiến ›</button></div>`;
      out += `<div class="card"><h3>${m === 'jars' ? '🫙 6 chiếc lọ tài chính' : '⚖️ Quy tắc 50/30/20'} <button class="more" data-a="editRatios">Chỉnh tỷ lệ</button></h3>${base ? items.map(budgetRow).join('') : emptyBox('💼', 'Nhập thu nhập dự kiến để bắt đầu phân bổ.')}</div>`;
      out += `<div class="card"><h3>ℹ️ Cách hoạt động</h3><div class="note" style="padding:0">${m === 'jars'
        ? Object.entries(JARS).map(([k, j]) => `${j.icon} <b>${j.name}</b> – ${j.desc}`).join('<br>') + '<br><br>Mỗi danh mục chi được gán vào 1 lọ (chỉnh trong <b>Danh mục</b>). Lọ <b>Tự do tài chính</b> và <b>Tiết kiệm dài hạn</b> được tính là “đã để dành” – càng đầy càng tốt.'
        : '🏠 <b>50% Thiết yếu</b>: nhà ở, ăn uống, đi lại, hoá đơn.<br>🎉 <b>30% Mong muốn</b>: giải trí, mua sắm, du lịch.<br>🐷 <b>20% Tiết kiệm & đầu tư</b>: để dành, trả nợ sớm, đầu tư.<br><br>Mỗi danh mục chi được gán vào 1 nhóm (chỉnh trong <b>Danh mục</b>).'}</div></div>`;
    } else {
      const tl = sum(items, i => i.limit), ts = sum(items, i => i.spent);
      out += `<div class="card"><h3>📊 Tổng ngân sách tháng</h3><div class="grid2"><div><div class="muted small">Hạn mức</div><b>${money(tl)}</b></div><div style="text-align:right"><div class="muted small">Đã chi</div><b class="exp">${money(ts)}</b></div></div>
        <div class="prog ${ts > tl ? 'over' : ts > tl * .8 ? 'warn' : ''}"><i style="width:${tl ? clamp(ts / tl * 100, 0, 100) : 0}%"></i></div>
        ${dleft && tl > ts ? `<div class="muted small">Bạn còn được chi khoảng <b>${money((tl - ts) / dleft)}</b>/ngày trong ${dleft} ngày còn lại.</div>` : ''}</div>`;
      out += `<div class="card"><h3>🏷️ Theo danh mục <button class="more" data-a="editCatBudgets">Thiết lập</button></h3>${items.length ? items.map(budgetRow).join('') : emptyBox('🎯', 'Chưa đặt hạn mức nào.', `<button class="btn sm" data-a="editCatBudgets">Thiết lập ngân sách</button>`)}</div>`;
    }
    if (dleft && m !== 'category') {
      const spendItems = items.filter(i => !i.save), left = sum(spendItems, i => i.limit - i.spent);
      if (left > 0) out += `<div class="banner info"><span class="e">💡</span><div>Bạn còn được chi khoảng <b>${money(left / dleft)}</b>/ngày trong ${dleft} ngày còn lại của tháng.</div></div>`;
    }
    return out;
  },
  goals() {
    const act = S.goals.filter(g => !g.done), done = S.goals.filter(g => g.done);
    let out = hdr('Mục tiêu tiết kiệm', { right: `<button class="iconbtn" data-a="editGoal" aria-label="Thêm mới">${ico('＋')}</button>` }) + `<p class="motto">${MOTTO}</p>`;
    if (!S.goals.length) out += emptyBox('🏆', 'Đặt mục tiêu: quỹ dự phòng, mua xe, du lịch...<br>App sẽ tính số tiền cần để dành mỗi tháng.', `<button class="btn" data-a="editGoal">${ico('＋')} Tạo mục tiêu</button>`);
    for (const g of act) {
      const saved = goalSaved(g), pct = g.target ? saved / g.target * 100 : 0, left = Math.max(0, g.target - saved);
      let plan = '';
      if (g.deadline && left > 0) {
        const months = Math.max(1, (parseD(g.deadline).getFullYear() - new Date().getFullYear()) * 12 + parseD(g.deadline).getMonth() - new Date().getMonth());
        plan = g.deadline < today() ? `<span class="badge red">Đã quá hạn ${dshort(g.deadline)}</span>` : `Cần để dành <b>${money(left / months)}</b>/tháng trong ${months} tháng`;
      }
      out += `<button class="card" style="display:block;width:100%;text-align:left" data-a="openGoal" data-id="${g.id}"><h3>${icBox(g.icon, g.color)} ${esc(g.name)}<span class="more">${Math.round(pct)}%</span></h3>
        <div class="prog" style="height:12px"><i style="width:${clamp(pct, 0, 100)}%;background:linear-gradient(90deg, ${g.color}, ${g.color}99)"></i></div>
        <div class="bud" style="border:0;padding:4px 0 0"><div class="bot"><span>Đã có ${money(saved)}</span><span>Mục tiêu ${money(g.target)}</span></div></div>
        <div class="small" style="margin-top:6px">${plan || (left <= 0 ? '🎉 Đã đạt mục tiêu!' : 'Còn thiếu ' + money(left))}</div></button>`;
    }
    if (done.length) out += `<div class="sec-t">Đã hoàn thành</div><div class="list">${done.map(g => `<button class="item chev" data-a="openGoal" data-id="${g.id}">${icBox(g.icon, g.color)}<span class="mid"><div class="t">${esc(g.name)}</div><div class="s">${money(goalSaved(g))}</div></span></button>`).join('')}</div>`;
    return out;
  },
  recurring() {
    let out = hdr('Giao dịch định kỳ', { right: `<button class="iconbtn" data-a="editRec" aria-label="Thêm mới">${ico('＋')}</button>` });
    out += `<p class="note">Khoản cố định (lương, tiền nhà, điện nước, Netflix, trả góp...) sẽ được <b>tự động ghi</b> khi đến ngày, mỗi lần bạn mở app.</p>`;
    if (!S.recurring.length) return out + emptyBox('🔁', 'Chưa có giao dịch định kỳ.', `<button class="btn" data-a="editRec">${ico('＋')} Thêm giao dịch định kỳ</button>`);
    const mIn = sum(S.recurring.filter(r => r.active && r.type === 'income'), r => monthlyEq(r)), mOut = sum(S.recurring.filter(r => r.active && r.type === 'expense'), r => monthlyEq(r));
    out += `<div class="card grid2"><div><div class="muted small">Thu cố định/tháng</div><b class="inc">${money(mIn)}</b></div><div style="text-align:right"><div class="muted small">Chi cố định/tháng</div><b class="exp">${money(mOut)}</b></div></div>`;
    out += `<div class="list">${[...S.recurring].sort((a, b) => (b.active - a.active) || (a.nextDate < b.nextDate ? -1 : 1)).map(r => {
      const c = r.type === 'transfer' ? { icon: '🔄', color: '#3b82f6' } : cat(r.categoryId);
      return `<button class="item chev" data-a="editRec" data-id="${r.id}" style="${r.active ? '' : 'opacity:.5'}">${icBox(c.icon, c.color)}<span class="mid"><div class="t">${esc(r.name || cat(r.categoryId).name)}</div><div class="s">${FREQ[r.freq]}${r.interval > 1 ? ` (mỗi ${r.interval})` : ''} · ${recMissingWallet(r) ? '⚠️ Ví đã xoá, chạm để chọn ví khác' : r.active ? 'Tiếp theo ' + dshort(r.nextDate) : 'Đã tắt'}</div></span><span class="r ${r.type === 'income' ? 'inc' : r.type === 'expense' ? 'exp' : 'trf'}">${money(r.amount)}</span></button>`;
    }).join('')}</div>`;
    return out;
  },
  debts() {
    const tab = UI.debtTab;
    const list = S.debts.filter(d => tab === 'done' ? debtLeft(d) <= 0 : d.kind === tab && debtLeft(d) > 0).sort((a, b) => (debtDue(a) || '9') < (debtDue(b) || '9') ? -1 : 1);
    const owe = sum(S.debts.filter(d => d.kind === 'borrow'), debtLeft), lent = sum(S.debts.filter(d => d.kind === 'lend'), debtLeft);
    let out = hdr('Vay & cho vay', { right: `<button class="iconbtn" data-a="editDebt" aria-label="Thêm mới">${ico('＋')}</button>` });
    out += `<div class="card grid2"><div><div class="muted small">Tôi đang nợ</div><b class="exp">${money(owe)}</b></div><div style="text-align:right"><div class="muted small">Người khác nợ tôi</div><b class="inc">${money(lent)}</b></div></div>`;
    out += `<div class="seg">${[['borrow', 'Tôi đi vay'], ['lend', 'Tôi cho vay'], ['done', 'Đã xong']].map(([v, l]) => `<button class="${tab === v ? 'on' : ''}" data-a="debtTab" data-v="${v}">${l}</button>`).join('')}</div>`;
    if (!list.length) return out + emptyBox('🤝', 'Không có khoản nào.', tab !== 'done' ? `<button class="btn" data-a="editDebt">${ico('＋')} Thêm khoản ${tab === 'borrow' ? 'đi vay' : 'cho vay'}</button>` : '');
    out += `<div class="list">${list.map(d => {
      const left = debtLeft(d), pct = d.amount ? debtPaid(d) / d.amount * 100 : 0;
      const du = debtDue(d), li = interestDue(d);
      const dueB = du && left > 0 ? (du < today() ? `<span class="badge red">Quá hạn</span>` : daysBetween(today(), du) <= 7 ? `<span class="badge orange">Còn ${daysBetween(today(), du)} ngày</span>` : `<span class="badge">Hạn ${dshort(du)}</span>`) : '';
      return `<button class="item chev" data-a="openDebt" data-id="${d.id}">${icBox(d.kind === 'borrow' ? '📥' : '📤', d.kind === 'borrow' ? '#ef4444' : '#10b981')}<span class="mid"><div class="t">${esc(d.person)}</div>
        <div class="prog" style="height:6px"><i style="width:${clamp(pct, 0, 100)}%"></i></div><div class="s">${dueB} Đã ${d.kind === 'borrow' ? 'trả' : 'thu'} ${money(debtPaid(d))} / ${money(d.amount)}</div>${li ? `<div class="s">Lãi ${rateText(d)} · chưa ${d.kind === 'borrow' ? 'trả' : 'thu'} ${money(li)}</div>` : ''}</span><span class="r ${d.kind === 'borrow' ? 'exp' : 'inc'}">${money(left)}</span></button>`;
    }).join('')}</div>`;
    return out;
  },
  categories() {
    const t = UI.catType, u = catUsage();
    const list = S.categories.filter(c => c.type === t && !c.system).sort((a, b) => (a.hidden ? 1 : 0) - (b.hidden ? 1 : 0) || (u[b.id] || 0) - (u[a.id] || 0));
    let out = hdr('Danh mục', { right: `<button class="iconbtn" data-a="editCat" aria-label="Thêm mới">${ico('＋')}</button>` });
    out += `<div class="seg"><button class="${t === 'expense' ? 'on' : ''}" data-a="catType" data-v="expense">Chi tiêu</button><button class="${t === 'income' ? 'on' : ''}" data-a="catType" data-v="income">Thu nhập</button></div>`;
    if (t === 'expense') out += `<p class="note">Mỗi danh mục chi được gán vào <b>1 lọ JARS</b> và <b>1 nhóm 50/30/20</b> để tính ngân sách tự động. Thứ tự hiển thị tự sắp theo mức độ bạn dùng.</p>`;
    out += `<div class="list">${list.map(c => `<button class="item chev" data-a="editCat" data-id="${c.id}" style="${c.hidden ? 'opacity:.45' : ''}">${icBox(c.icon, c.color)}<span class="mid"><div class="t">${esc(c.name)}${c.hidden ? ' (ẩn)' : ''}</div><div class="s">${t === 'expense' ? `${JARS[c.jar]?.icon || ''} ${JARS[c.jar]?.name || '—'} · ${GROUPS[c.group]?.name || '—'}` : `${u[c.id] || 0} lần dùng gần đây`}</div></span></button>`).join('')}</div>`;
    return out;
  },
  settings() {
    const s = S.settings;
    const sw = (key, on) => `<label class="switch"><input type="checkbox" data-a="toggleSet" data-v="${key}" ${on ? 'checked' : ''}><span></span></label>`;
    let out = hdr('Cài đặt');
    out += `<div class="sec-t">Giao diện</div><div class="seg">${[['auto', '🌓 Tự động'], ['light', '☀️ Sáng'], ['dark', '🌙 Tối']].map(([v, l]) => `<button class="${s.theme === v ? 'on' : ''}" data-a="setTheme" data-v="${v}">${l}</button>`).join('')}</div>`;
    out += `<div class="list"><div class="item">${icBox(ico('🙈'), '#64748b')}<span class="mid"><div class="t">Ẩn số tiền khi mở app</div><div class="s">Chạm 👁️ ở Tổng quan để hiện</div></span>${sw('hideAmounts', s.hideAmounts)}</div>
      <button class="item chev" data-a="homeEdit">${icBox(ico('🏠'), '#4f46e5')}<span class="mid"><div class="t">Tuỳ chỉnh trang chủ</div><div class="s">Ẩn, hiện và đổi thứ tự các thẻ</div></span></button></div>`;
    out += `<div class="sec-t">Ngân sách</div><div class="list">
      <button class="item chev" data-a="go" data-v="budget">${icBox(ico('🎯'), '#4f46e5')}<span class="mid"><div class="t">Phương pháp ngân sách</div><div class="s">${{ jars: '6 chiếc lọ (JARS)', '503020': 'Quy tắc 50/30/20', category: 'Theo danh mục' }[s.method]}</div></span></button>
      <button class="item chev" data-a="editIncome">${icBox(ico('💼'), '#10b981')}<span class="mid"><div class="t">Thu nhập dự kiến/tháng</div><div class="s">${s.expectedIncome ? moneyText(s.expectedIncome) : 'Dùng thu nhập thực tế'}</div></span></button>
      <div class="item">${icBox(ico('📥'), '#059669')}<span class="mid"><div class="t">Cơ sở phân bổ ngân sách</div></span><select data-change="incomeSource" style="border:0;background:transparent;font-size:15px;color:var(--muted)"><option value="forecast" ${s.incomeSource !== 'manual' ? 'selected' : ''}>Thu nhập dự kiến (tự động)</option><option value="manual" ${s.incomeSource === 'manual' ? 'selected' : ''}>Nhập tay</option></select></div>
      <button class="item chev" data-a="go" data-v="incomes">${icBox(ico('📊'), '#0ea5e9')}<span class="mid"><div class="t">Quản lý thu nhập dự kiến</div></span></button></div>`;
    out += `<div class="sec-t">Bảo mật</div><div class="list">
      <button class="item chev" data-a="setPin">${icBox(ico('🔐'), '#ef4444')}<span class="mid"><div class="t">${s.pinHash ? 'Đổi mã PIN' : 'Đặt mã PIN 6 số'}</div><div class="s">${s.pinHash ? 'Đang bật khoá ứng dụng' : 'Chưa bật'}</div></span></button>
      ${s.pinHash ? `<div class="item">${icBox(ico('🙂'), '#3b82f6')}<span class="mid"><div class="t">Mở khoá bằng Face ID / Touch ID</div><div class="s">Dùng passkey của thiết bị</div></span><label class="switch"><input type="checkbox" data-a="toggleBio" ${s.bioId ? 'checked' : ''}><span></span></label></div>
      <div class="item">${icBox(ico('⏱️'), '#f59e0b')}<span class="mid"><div class="t">Tự khoá sau khi rời app</div></span><select data-change="lockAfter" style="border:0;background:transparent;font-size:15px;color:var(--muted)">${[[0, 'Ngay lập tức'], [1, '1 phút'], [5, '5 phút'], [15, '15 phút']].map(([v, l]) => `<option value="${v}" ${+s.lockAfter === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <button class="item" data-a="removePin">${icBox(ico('🔓'), '#94a3b8')}<span class="mid"><div class="t exp">Tắt mã PIN</div></span></button>` : ''}</div>`;
    out += `<div class="sec-t">Nhắc nhở</div><div class="list">
      <div class="item">${icBox(ico('✍️'), '#8b5cf6')}<span class="mid"><div class="t">Nhắc ghi chép hằng ngày</div><div class="s">Hiện nhắc trong app nếu chưa ghi</div></span>${sw('remindDaily', s.remindDaily)}</div>
      <div class="item">${icBox(ico('🕗'), '#06b6d4')}<span class="mid"><div class="t">Giờ bắt đầu nhắc</div></span><select data-change="remindHour" style="border:0;background:transparent;font-size:15px;color:var(--muted)">${[12, 17, 18, 19, 20, 21, 22].map(h => `<option value="${h}" ${+s.remindHour === h ? 'selected' : ''}>${h}:00</option>`).join('')}</select></div>
      <div class="item">${icBox(ico('💾'), '#10b981')}<span class="mid"><div class="t">Nhắc sao lưu mỗi</div></span><select data-change="backupEvery" style="border:0;background:transparent;font-size:15px;color:var(--muted)">${[3, 7, 14, 30].map(h => `<option value="${h}" ${+s.backupEvery === h ? 'selected' : ''}>${h} ngày</option>`).join('')}</select></div>
      <button class="item chev" data-a="go" data-v="guide">${icBox(ico('🔔'), '#f59e0b')}<span class="mid"><div class="t">Nhắc bằng thông báo iPhone</div><div class="s">Thiết lập qua ứng dụng Phím tắt (Shortcuts)</div></span></button></div>`;
    out += `<div class="sec-t">Dữ liệu</div><div class="list">
      <button class="item chev" data-a="backup">${icBox(ico('💾'), '#10b981')}<span class="mid"><div class="t">Sao lưu ra file</div></span></button>
      <button class="item chev" data-a="restore">${icBox(ico('📥'), '#3b82f6')}<span class="mid"><div class="t">Khôi phục từ file</div></span></button>
      <button class="item chev" data-a="exportExcel">${icBox(ico('📊'), '#16a34a')}<span class="mid"><div class="t">Xuất Excel</div></span></button>
      ${!S.transactions.length ? `<button class="item chev" data-a="sampleData">${icBox(ico('🧪'), '#8b5cf6')}<span class="mid"><div class="t">Tạo dữ liệu mẫu để dùng thử</div></span></button>` : ''}
      <button class="item" data-a="resetAll">${icBox(ico('🗑️'), '#ef4444')}<span class="mid"><div class="t exp">Xoá toàn bộ dữ liệu</div></span></button></div>`;
    out += `<p class="note" id="storageInfo">Ví Thông Minh v${APP_VERSION} · ${S.transactions.length} giao dịch · ${S.wallets.length} ví</p>`;
    setTimeout(storageInfo, 0);
    return out;
  },
  guide() {
    return hdr('Hướng dẫn') + `
    <div class="card"><h3>📲 Cài lên màn hình chính iPhone</h3><ol class="steps">
      <li>Mở link ứng dụng bằng <b>Safari</b>.</li><li>Chạm nút <b>Chia sẻ</b> (ô vuông có mũi tên ↑) ở thanh dưới.</li>
      <li>Kéo xuống, chọn <b>Thêm vào MH chính</b> (Add to Home Screen).</li><li>Bật <b>Mở dưới dạng ứng dụng web</b> (nếu có) → <b>Thêm</b>.</li>
      <li>Từ nay mở app bằng biểu tượng <b>Ví Thông Minh</b> trên màn hình chính – chạy toàn màn hình và hoạt động offline.</li></ol>
      <p class="note">⚠️ Quan trọng: dữ liệu trong app cài trên màn hình chính <b>tách riêng</b> với dữ liệu khi mở bằng Safari. Hãy chỉ dùng bản đã cài.</p></div>
    <div class="card"><h3>💾 Sao lưu an toàn với iCloud Drive</h3><ol class="steps">
      <li>Vào <b>Tiện ích → Sao lưu mã hoá</b>, đặt mật khẩu (tối thiểu 8 ký tự) → <b>Mã hoá dữ liệu</b> → <b>Lưu file</b>.</li><li>Trong bảng chia sẻ, chọn <b>Lưu vào Tệp</b> → <b>iCloud Drive</b> → thư mục (ví dụ “Ví Thông Minh”).</li>
      <li>Khi đổi máy hoặc lỡ xoá app: cài lại, chọn <b>Khôi phục từ file</b> và nhập mật khẩu sao lưu.</li></ol>
      <p class="note">App sẽ tự nhắc khi quá số ngày chưa sao lưu (chỉnh trong Cài đặt).</p></div>
    <div class="card"><h3>🔔 Nhắc ghi chép bằng thông báo (Phím tắt)</h3>
      <p class="note" style="padding:0 0 6px">iOS chưa cho ứng dụng web tự đặt lịch thông báo khi không có máy chủ. Cách thay thế 1 phút:</p><ol class="steps">
      <li>Mở app <b>Phím tắt</b> → tab <b>Tự động hoá</b> → <b>+</b> → <b>Thời gian trong ngày</b>.</li>
      <li>Chọn giờ (vd 21:00), <b>Hằng ngày</b>, chọn <b>Chạy ngay lập tức</b>.</li>
      <li>Thêm tác vụ <b>Hiển thị thông báo</b>: “Ghi chép chi tiêu hôm nay 💸”. Hoặc tác vụ <b>Mở URL</b> với link của app.</li></ol></div>
    <div class="card"><h3>⚡ Mẹo dùng nhanh</h3><ul class="steps">
      <li>Nút <b>+</b> giữa thanh dưới: ghi khoản mới trong 5 giây. Danh mục tự sắp theo thói quen của bạn.</li>
      <li>Gõ số rồi chạm <b>000</b> để thêm nghìn nhanh.</li>
      <li>Ghi nhanh bằng một câu: gõ hoặc bấm micro trên bàn phím rồi đọc “ăn trưa 45k momo”, kiểm tra lại và bấm Lưu.</li>
      <li>Vuốt giao dịch sang trái để xoá; xoá nhầm thì bấm <b>Hoàn tác</b>. Kéo bảng xuống để đóng.</li>
      <li>Chạm vào giao dịch để sửa/xoá; chạm danh mục ở Báo cáo để lọc.</li>
      <li>Đổi phương pháp ngân sách (JARS / 50-30-20 / danh mục) bất cứ lúc nào – dữ liệu giữ nguyên.</li></ul></div>`;
  }
};
function monthlyEq(r) { const iv = Math.max(1, r.interval || 1); return r.amount * ({ daily: 30.4, weekly: 4.35, monthly: 1, yearly: 1 / 12 }[r.freq]) / iv; }
async function storageInfo() {
  const el = $('#storageInfo'); if (!el || !navigator.storage?.estimate) return;
  try {
    const e = await navigator.storage.estimate(), p = navigator.storage.persisted ? await navigator.storage.persisted() : false;
    el.innerHTML += `<br>Dung lượng dùng: ${(e.usage / 1024).toFixed(0)} KB · Lưu trữ bền vững: ${p ? '✅ Có' : '⚠️ Chưa (hãy cài lên MH chính)'}`;
  } catch (e) { }
}
// ================= Bottom sheet =================
const SH = [];
const F = () => SH[SH.length - 1]?.state;
function openSheet(renderFn, state = {}) {
  const root = $('#sheet-root');
  const bg = document.createElement('div'); bg.className = 'sheet-bg'; bg.dataset.a = 'closeSheet';
  const el = document.createElement('div'); el.className = 'sheet';
  root.append(bg, el);
  const sh = { render: renderFn, state, el, bg }; SH.push(sh);
  el.innerHTML = '<div class="grab"></div>' + renderFn(state);
  showPicked(el);
  requestAnimationFrame(() => { bg.classList.add('show'); el.classList.add('show'); });
  document.body.style.overflow = 'hidden';
  return sh;
}
// ví đang chọn luôn nằm trong tầm nhìn
function showPicked(el) { el.querySelectorAll('.walletpick').forEach(w => { const o = w.querySelector('.wp.on'); if (o) { const d = o.getBoundingClientRect().right - w.getBoundingClientRect().right; if (d > 0) w.scrollLeft = d + 16; } }); }
function rerenderSheet() {
  const sh = SH[SH.length - 1]; if (!sh) return;
  const st = sh.el.scrollTop; sh.el.innerHTML = '<div class="grab"></div>' + sh.render(sh.state); sh.el.scrollTop = st; showPicked(sh.el);
}
function closeSheet() {
  const sh = SH.pop(); if (!sh) return;
  sh.el.classList.remove('show'); sh.bg.classList.remove('show');
  setTimeout(() => { sh.el.remove(); sh.bg.remove(); }, 300);
  if (!SH.length) document.body.style.overflow = '';
}
function closeAllSheets() { while (SH.length) closeSheet(); }
function shHead(title, saveA, label = 'Lưu', cancel = 'Huỷ') { return `<div class="sh"><button class="l" data-a="closeSheet">${cancel}</button><h2>${title}</h2>${saveA ? `<button class="rgt" data-a="${saveA}">${label}</button>` : '<span style="min-width:60px"></span>'}</div>`; }
function frow(label, input) { return `<div class="frow"><label>${label}</label>${input}</div>`; }
function moneyInput(f, val, ph = '0') { return `<input data-f="${f}" data-money inputmode="numeric" value="${fmtInput(val)}" placeholder="${ph}">`; }
function walletPick(key, selected, opt = {}) {
  let h = `<div class="walletpick">`;
  if (opt.none) h += `<button class="wp ${!selected ? 'on' : ''}" data-a="pickW" data-k="${key}" data-v="">🚫 Không ghi ví<div class="s">Chỉ theo dõi</div></button>`;
  h += activeWallets().filter(w => w.id !== opt.exclude).map(w => `<button class="wp ${selected === w.id ? 'on' : ''}" data-a="pickW" data-k="${key}" data-v="${w.id}">${w.icon} ${esc(w.name)}<div class="s">${moneyText(walletBalance(w.id))}</div></button>`).join('');
  return h + `</div>`;
}
function iconColorPicker(st) {
  return `<div class="field"><div class="emojis">${EMOJIS.map(e => `<button class="${st.icon === e ? 'on' : ''}" data-a="pickIcon" data-v="${e}">${e}</button>`).join('')}</div></div>
    <div class="field"><div class="colors">${COLORS.map(c => `<button class="${st.color === c ? 'on' : ''}" style="background:${c}" data-a="pickColor" data-v="${c}"></button>`).join('')}</div></div>`;
}
function defaultWallet() { const id = S.settings.lastWalletId; return activeWallets().find(w => w.id === id)?.id || activeWallets()[0]?.id; }

// ---------- Form giao dịch (dùng chung cho định kỳ) ----------
function txFormBody(st, mode) {
  let h = st.holdId && mode !== 'rec' ? `<div class="banner info"><span class="e">🔗</span><div class="small">Giao dịch này gắn với một khoản đầu tư: chỉ đổi được ví, ngày, ghi chú. Muốn đổi số tiền, xoá rồi ghi lại ở <b>Đầu tư</b>.</div></div>` : (st.debtId || st.goalId) && mode !== 'rec' ? `<div class="banner info"><span class="e">🔗</span><div class="small">Giao dịch này gắn với ${st.debtId ? 'một khoản vay nợ' : 'một mục tiêu tiết kiệm'} nên không đổi loại được. Muốn đổi ví/số tiền, hãy sửa ngay tại ${st.debtId ? '<b>Vay nợ</b>' : '<b>Mục tiêu</b>'}.</div></div>` : `<div class="seg type">${[['expense', 'Khoản chi'], ['income', 'Khoản thu'], ['transfer', 'Chuyển ví']].map(([v, l]) => `<button class="${st.type === v ? 'on' : ''}" data-a="txType" data-v="${v}">${l}</button>`).join('')}</div>`;
  const canSay = mode !== 'rec' && !st.id && !st.debtId && !st.goalId;
  if (canSay && st.say) h += sayBox('VD: ăn trưa 45k momo hôm qua');
  h += `<div class="amount-box ${st.type}"><div class="lbl row-t">Số tiền (₫)${canSay ? '<button data-a="sayOpen">Ghi bằng một câu</button>' : ''}</div><input id="amt" data-f="amount" data-money inputmode="numeric" placeholder="0" value="${fmtInput(st.amount)}" autocomplete="off">
    <div class="quick">${['000', '+10k', '+50k', '+100k', '+500k', '+1tr'].map(q => `<button data-a="quick" data-v="${q}">${q}</button>`).join('')}<button data-a="quick" data-v="C">⌫</button></div></div>`;
  if (st.type === 'transfer') {
    h += `<div class="sec-t">Từ ví</div>${walletPick('walletId', st.walletId)}<div class="sec-t">Đến ví</div>${walletPick('toWalletId', st.toWalletId, { exclude: st.walletId })}`;
  } else {
    // 8 danh mục hay dùng nhất; danh mục đang chọn luôn hiện dù ít dùng
    const all = catsOf(st.type), top = all.slice(0, 8), sel = all.find(c => c.id === st.categoryId);
    if (sel && !top.includes(sel)) top[7] = sel;
    const open = st.allCats || all.length <= 8, cs = open ? all : top;
    h += `<div class="sec-t row-t">Danh mục${all.length > 8 ? `<button data-a="moreCats">${open ? 'Thu gọn' : `Xem thêm (${all.length - 8})`}</button>` : ''}</div><div class="catgrid">${cs.map(c => `<button class="cat ${st.categoryId === c.id ? 'on' : ''}" data-a="pickCat" data-v="${c.id}">${icBox(c.icon, c.color)}${esc(c.name)}</button>`).join('')}
      ${open ? `<button class="cat" data-a="quickNewCat">${icBox(ico('＋'), '#94a3b8')}Thêm mới</button>` : ''}</div>`;
    h += `<div class="sec-t">Ví</div>${walletPick('walletId', st.walletId)}`;
  }
  if (mode !== 'rec') {
    const notes = noteSuggestions(st);
    h += `<div class="field">${frow('Ngày', `<input type="date" data-f="date" value="${st.date}">`)}
      ${frow('Ghi chú', `<input data-f="note" value="${esc(st.note)}" placeholder="Ví dụ: Ăn trưa với đồng nghiệp" maxlength="120">`)}</div>
      <div class="chips"><button class="chip ${st.date === today() ? 'on' : ''}" data-a="setDate" data-v="0">Hôm nay</button><button class="chip ${st.date === addDays(today(), -1) ? 'on' : ''}" data-a="setDate" data-v="-1">Hôm qua</button><button class="chip ${st.date === addDays(today(), -2) ? 'on' : ''}" data-a="setDate" data-v="-2">Hôm kia</button>
      ${notes.map(n => `<button class="chip" data-a="noteSug" data-v="${esc(n.note)}" data-amt="${n.amount}">📝 ${esc(n.note)}</button>`).join('')}</div>`;
  }
  return h;
}
function noteSuggestions(st) {
  if (!st.categoryId || st.type === 'transfer') return [];
  const m = {};
  S.transactions.filter(t => t.categoryId === st.categoryId && t.note).slice(-200).forEach(t => { const k = t.note.trim(); m[k] = m[k] || { note: k, n: 0, amount: t.amount }; m[k].n++; m[k].amount = t.amount; });
  return Object.values(m).sort((a, b) => b.n - a.n).slice(0, 4);
}
function openTxForm(preset = {}) {
  const st = Object.assign({ type: 'expense', amount: 0, categoryId: null, walletId: defaultWallet(), toWalletId: null, date: today(), note: '' }, preset);
  if (st.type === 'transfer' && !st.toWalletId) st.toWalletId = activeWallets().find(w => w.id !== st.walletId)?.id;
  openSheet(s => shHead(s.id ? 'Sửa giao dịch' : 'Ghi giao dịch', 'saveTx') + `<div class="txform">${txFormBody(s)}</div>` +
    (s.id ? `<button class="btn" data-a="saveTx">${ico('💾')} Lưu</button><button class="btn sec" data-a="dupTx">${ico('📋')} Nhân bản</button><button class="btn danger" data-a="delTx">${ico('🗑️')} Xoá giao dịch</button>` : `<div class="savebar"><button class="btn sec" data-a="saveTx" data-v="more">Lưu & ghi tiếp</button><button class="btn" data-a="saveTx">${ico('💾')} Lưu</button></div>`)
    + (s.recurringId ? `<p class="note">🔁 Giao dịch tạo tự động từ lịch định kỳ.</p>` : '') + (s.goalId ? `<p class="note">🏆 Khoản góp vào mục tiêu tiết kiệm.</p>` : '') + (s.debtId ? `<p class="note">🤝 Liên kết với khoản vay nợ.</p>` : ''), st);
  if (!st.id && !st.amount) setTimeout(() => { const a = $('#amt'); a && a.focus(); }, 320);
}
async function saveTxFrom(st, more) {
  if (!(st.amount > 0)) return toast('Nhập số tiền');
  if (!st.walletId) return toast('Chọn ví');
  if (st.type === 'transfer') { if (!st.toWalletId || st.toWalletId === st.walletId) return toast('Chọn ví nhận khác ví chuyển'); }
  else if (!st.categoryId) return toast('Chọn danh mục');
  const dbt = st.id && st.debtId && S.debts.find(x => x.id === st.debtId);
  if (dbt) {
    const p = (dbt.payments || []).find(p => p.txId === st.id);
    if (p && st.amount > debtLeft(dbt) + p.amount) return toast(`Khoản này chỉ còn ${moneyText(debtLeft(dbt) + p.amount)}`, 3000);
    if (!p && dbt.txId === st.id && st.amount < debtPaid(dbt)) return toast(`Đã ${dbt.kind === 'borrow' ? 'trả' : 'thu'} ${moneyText(debtPaid(dbt))}, không thể sửa thấp hơn`, 3000);
  }
  const hold = st.id && st.holdId && S.holdings.find(x => x.id === st.holdId), lot = hold && hold.lots.find(l => l.txId === st.id);
  let hold2 = null;
  if (lot) {
    const o = S.transactions.find(t => t.id === st.id);
    if (st.amount !== o.amount || st.type !== o.type || st.categoryId !== o.categoryId) return toast('Số tiền và danh mục của giao dịch này sửa ở mục Đầu tư', 3500);
    hold2 = Object.assign({}, hold, { lots: hold.lots.map(l => l === lot ? Object.assign({}, l, { date: st.date, src: st.walletId }) : l) });
    if (st.date > today() || !holdPos(hold2, '').ok) return toast('Ngày này không khớp với lịch sử mua bán', 3500);
  }
  if ((st.type === 'expense' || st.type === 'transfer') && !(await walletWarnOk(st.walletId, st.amount, st.id))) return;
  const old = st.id ? S.transactions.find(t => t.id === st.id) : null;
  const tx = Object.assign({}, old || {}, { id: st.id || uid(), type: st.type, amount: st.amount, walletId: st.walletId, toWalletId: st.type === 'transfer' ? st.toWalletId : null,
    categoryId: st.type === 'transfer' ? null : st.categoryId, date: st.date || today(), note: (st.note || '').trim(), createdAt: old?.createdAt || Date.now() });
  await save('transactions', tx);
  // đồng bộ liên kết
  if (hold2) await save('holdings', hold2);
  if (tx.goalId) { const g = S.goals.find(x => x.id === tx.goalId); const c = g?.contributions.find(c => c.txId === tx.id); if (c) { c.amount = tx.categoryId === 'c_save_in' ? -tx.amount : tx.amount; c.date = tx.date; c.walletId = tx.walletId; await save('goals', g); } }
  if (tx.debtId) { const d = S.debts.find(x => x.id === tx.debtId); const p = d?.payments.find(p => p.txId === tx.id), pi = d?.payments.find(p => p.intTxId === tx.id); if (pi) { pi.interest = tx.amount; await save('debts', d); } else if (p) { p.amount = tx.amount; p.date = tx.date; p.walletId = tx.walletId; await save('debts', d); } else if (d && d.txId === tx.id) { d.amount = tx.amount; d.date = tx.date; d.walletId = tx.walletId; await save('debts', d); } }
  if (tx.incomeId) { const it = S.incomes.find(x => x.id === tx.incomeId); const r = it?.received.find(r => r.txId === tx.id); if (r) { r.amount = tx.amount; r.date = tx.date; r.walletId = tx.walletId; await save('incomes', it); } }
  S.settings.lastWalletId = tx.walletId; await saveSettings();
  haptic();
  if (more) { Object.assign(st, { id: null, amount: 0, note: '' }); rerenderSheet(); setTimeout(() => $('#amt')?.focus(), 50); toast('✅ Đã lưu – ghi tiếp'); }
  else { closeSheet(); toast(old ? '✅ Đã cập nhật' : '✅ Đã ghi giao dịch'); }
  render(); checkBudgetAfter(tx);
}
/* Xoá giao dịch gốc hoặc lãi của một lần trả: phần còn lại của lần trả đó vẫn giữ */
function unlinkPayTx(d, id) {
  for (const p of d.payments || []) {
    if (p.txId === id) { p.txId = null; p.amount = 0; p.k = null; }
    if (p.intTxId === id) { p.intTxId = null; p.interest = 0; }
  }
  d.payments = (d.payments || []).filter(p => p.amount > 0 || p.interest > 0);
}
async function deleteTx(id) {
  const t = S.transactions.find(x => x.id === id); if (!t) return;
  if (t.holdId) { const h = S.holdings.find(x => x.id === t.holdId), l = h?.lots.find(l => l.txId === id); if (l && !(await dropLot(h, l))) return; }
  if (t.goalId) { const g = S.goals.find(x => x.id === t.goalId); if (g) { g.contributions = g.contributions.filter(c => c.txId !== id); await save('goals', g); } }
  if (t.debtId) { const d = S.debts.find(x => x.id === t.debtId); if (d) { if (d.txId === id) d.txId = null; unlinkPayTx(d, id); await save('debts', d); } }
  if (t.incomeId) { const it = S.incomes.find(x => x.id === t.incomeId); if (it) { it.received = (it.received || []).filter(r => r.txId !== id); await save('incomes', it); } }
  await remove('transactions', id);
}

// ---------- Ví ----------
function openWalletForm(id) {
  const w = id ? Object.assign({}, wal(id)) : { type: 'bank', icon: '🏦', color: '#3b82f6', initial: 0, includeTotal: true, name: '' };
  const st = Object.assign(w, { initAbs: Math.abs(w.initial || 0), initNeg: (w.initial || 0) < 0 });
  openSheet(s => shHead(s.id ? 'Sửa ví' : 'Thêm ví', 'saveWallet') + `
    <div class="field">${frow('Tên ví', `<input data-f="name" value="${esc(s.name)}" placeholder="VD: Vietcombank, MoMo">`)}
    ${frow('Loại', `<select data-change="wType">${Object.entries(WTYPES).map(([k, t]) => `<option value="${k}" ${s.type === k ? 'selected' : ''}>${t.icon} ${t.name}</option>`).join('')}</select>`)}
    ${frow(s.type === 'credit' ? 'Dư nợ hiện tại' : (s.id ? 'Số dư ban đầu' : 'Số dư hiện có'), moneyInput('initAbs', s.initAbs))}
    ${s.type !== 'credit' ? frow('Số dư âm?', `<label class="switch"><input type="checkbox" data-f="initNeg" ${s.initNeg ? 'checked' : ''}><span></span></label>`) : ''}
    ${s.type === 'credit' ? frow('Hạn mức', moneyInput('limit', s.limit)) + frow('Ngày sao kê', `<input data-f="statementDay" inputmode="numeric" value="${s.statementDay || ''}" placeholder="1–31">`) : ''}
    ${frow('Tính vào tổng', `<label class="switch"><input type="checkbox" data-f="includeTotal" ${s.includeTotal !== false ? 'checked' : ''}><span></span></label>`)}</div>
    ${s.id ? '<p class="note">“Số dư ban đầu” là số dư trước giao dịch đầu tiên. Để khớp số dư thực tế, dùng <b>Điều chỉnh số dư</b>.</p>' : ''}
    <div class="sec-t">Biểu tượng & màu</div>${iconColorPicker(s)}
    <button class="btn" data-a="saveWallet">${ico('💾')} Lưu ví</button>
    ${s.id ? `<button class="btn sec" data-a="archiveWallet">${s.archived ? '♻️ Bỏ lưu trữ' : '📦 Lưu trữ (ẩn ví)'}</button><button class="btn danger" data-a="delWallet">${ico('🗑️')} Xoá ví</button>` : ''}`, st);
}
function openAdjust(id) {
  openSheet(s => shHead('Điều chỉnh số dư', 'saveAdjust') + `<div class="card"><div class="muted small">Số dư trong app</div><b>${money(walletBalance(s.wid))}</b></div>
    <div class="amount-box"><div class="lbl">Số dư thực tế hiện tại (₫)</div><input id="amt" data-f="amount" data-money inputmode="numeric" value="${fmtInput(Math.abs(s.amount))}"></div>
    <div class="field">${frow('Là số âm (nợ)', `<label class="switch"><input type="checkbox" data-f="neg" ${s.neg ? 'checked' : ''}><span></span></label>`)}</div>
    <p class="note">App sẽ tạo 1 giao dịch “Điều chỉnh số dư” (không tính vào báo cáo thu/chi) để số dư khớp thực tế.</p><button class="btn" data-a="saveAdjust">Cập nhật</button>`,
    { wid: id, amount: walletBalance(id), neg: walletBalance(id) < 0 });
}

// ---------- Danh mục ----------
function openCatForm(id, type, fromTx) {
  const st = id ? Object.assign({}, cat(id)) : { type: type || UI.catType, icon: '📦', color: '#8b5cf6', jar: 'NEC', group: 'needs', name: '' };
  st.fromTx = fromTx;
  openSheet(s => shHead(s.id ? 'Sửa danh mục' : 'Danh mục mới', 'saveCat') + `
    <div class="field">${frow('Tên', `<input data-f="name" value="${esc(s.name)}" placeholder="VD: Cà phê sáng">`)}
    ${!s.id ? frow('Loại', `<select data-f="type" data-change="rerender"><option value="expense" ${s.type === 'expense' ? 'selected' : ''}>Chi tiêu</option><option value="income" ${s.type === 'income' ? 'selected' : ''}>Thu nhập</option></select>`) : ''}
    ${s.type === 'expense' ? frow('Lọ JARS', `<select data-f="jar">${Object.entries(JARS).map(([k, j]) => `<option value="${k}" ${s.jar === k ? 'selected' : ''}>${j.icon} ${j.name}</option>`).join('')}</select>`)
      + frow('Nhóm 50/30/20', `<select data-f="group">${Object.entries(GROUPS).map(([k, g]) => `<option value="${k}" ${s.group === k ? 'selected' : ''}>${g.icon} ${g.name}</option>`).join('')}</select>`)
      + frow('Ngân sách/tháng', moneyInput('budget', s.budget ?? S.settings.catBudgets[s.id], 'Không giới hạn')) : ''}</div>
    <div class="sec-t">Biểu tượng & màu</div>${iconColorPicker(s)}
    <button class="btn" data-a="saveCat">${ico('💾')} Lưu danh mục</button>
    ${s.id ? `<button class="btn sec" data-a="hideCat">${s.hidden ? '👁️ Hiện lại' : '🙈 Ẩn danh mục'}</button><button class="btn danger" data-a="delCat">${ico('🗑️')} Xoá danh mục</button>` : ''}`, st);
}
function openCatBudgets() {
  const st = { b: Object.assign({}, S.settings.catBudgets) };
  openSheet(s => {
    const total = sum(Object.values(s.b), v => v || 0);
    return shHead('Ngân sách theo danh mục', 'saveCatBudgets') + `<div class="card grid2"><div><div class="muted small">Tổng hạn mức</div><b>${money(total)}</b></div><div style="text-align:right"><button class="btn sec sm" style="margin:0" data-a="suggestBudgets">${ico('✨')} Gợi ý từ 3 tháng</button></div></div>
      <div class="field">${catsOf('expense').map(c => frow(`${c.icon} ${esc(c.name)}`, `<input data-cb="${c.id}" data-money inputmode="numeric" value="${fmtInput(s.b[c.id])}" placeholder="—">`)).join('')}</div>
      <p class="note">Để trống = không giới hạn. App cảnh báo khi dùng 80% và khi vượt 100%.</p><button class="btn" data-a="saveCatBudgets">${ico('💾')} Lưu ngân sách</button>`;
  }, st);
}
function openIncome() {
  openSheet(s => shHead('Thu nhập dự kiến', 'saveIncome') + `<div class="amount-box income"><div class="lbl">Thu nhập dự kiến mỗi tháng (₫)</div><input id="amt" data-f="amount" data-money inputmode="numeric" value="${fmtInput(s.amount)}" placeholder="0"></div>
    <p class="note">Dùng làm cơ sở phân bổ JARS và 50/30/20. Nhập số thì ngân sách tính theo số này. Để 0 thì app tự tính từ thu nhập dự kiến và thu nhập thực tế.</p><button class="btn" data-a="saveIncome">${ico('💾')} Lưu</button>`, { amount: S.settings.expectedIncome || 0 });
}
function openRatios() {
  const m = S.settings.method === 'jars' ? 'jars' : 'rule';
  const st = { m, v: Object.assign({}, S.settings[m]) };
  openSheet(s => {
    const def = s.m === 'jars' ? JARS : GROUPS, tot = sum(Object.values(s.v), x => +x || 0);
    return shHead('Tỷ lệ phân bổ', 'saveRatios') + `<div class="field">${Object.entries(def).map(([k, d]) => frow(`${d.icon} ${d.name}`, `<input data-ratio="${k}" inputmode="numeric" value="${s.v[k]}" style="max-width:80px"> <span class="muted">%</span>`)).join('')}</div>
      <div class="card"><b>Tổng: <span id="ratioSum" class="${tot === 100 ? 'inc' : 'exp'}">${tot}%</span></b> <span class="muted small">(phải bằng 100%)</span></div>
      <button class="btn sec sm" data-a="resetRatios">Khôi phục mặc định (${s.m === 'jars' ? '55/10/10/10/10/5' : '50/30/20'})</button><button class="btn" data-a="saveRatios">${ico('💾')} Lưu</button>`;
  }, st);
}

// ---------- Mục tiêu ----------
function openGoalForm(id) {
  const st = id ? Object.assign({}, S.goals.find(g => g.id === id)) : { name: '', icon: '🎯', color: '#f59e0b', target: 0, deadline: '', initial: 0 };
  openSheet(s => shHead(s.id ? 'Sửa mục tiêu' : 'Mục tiêu mới', 'saveGoal') + `
    <div class="field">${frow('Tên mục tiêu', `<input data-f="name" value="${esc(s.name)}" placeholder="VD: Quỹ dự phòng 6 tháng">`)}
    ${frow('Số tiền cần', moneyInput('target', s.target))}
    ${frow('Hạn hoàn thành', `<input type="date" data-f="deadline" value="${s.deadline || ''}">`)}
    ${!s.id ? frow('Đã có sẵn', moneyInput('initial', s.initial)) : ''}</div>
    <div class="sec-t">Biểu tượng & màu</div>${iconColorPicker(s)}<button class="btn" data-a="saveGoal">${ico('💾')} Lưu mục tiêu</button>`, st);
}
function openGoal(id) {
  openSheet(s => {
    const g = S.goals.find(x => x.id === s.id); if (!g) return '';
    const saved = goalSaved(g), pct = g.target ? saved / g.target * 100 : 0;
    return shHead(`${g.icon} ${esc(g.name)}`, null, '', 'Đóng') + `<div class="card" style="text-align:center"><div class="donut-wrap" style="width:150px">${donut([{ v: Math.min(saved, g.target), color: g.color }, { v: Math.max(0, g.target - saved), color: 'var(--card2)' }], 150, 18)}<div class="donut-c"><b>${Math.round(pct)}%</b></div></div>
      <div style="margin-top:8px"><b>${money(saved)}</b> / ${money(g.target)}</div>${g.deadline ? `<div class="muted small">Hạn: ${dshort(g.deadline)}</div>` : ''}</div>
      <div class="sec-t">Góp thêm</div><div class="amount-box income"><input id="amt" data-f="amount" data-money inputmode="numeric" placeholder="0" value="${fmtInput(s.amount)}"></div>
      <div class="sec-t">Lấy tiền từ ví</div>${walletPick('walletId', s.walletId, { none: true })}
      <button class="btn" data-a="contribute">Góp vào mục tiêu</button>
      <p class="note">Khi chọn ví, app ghi 1 khoản chi danh mục “Tiết kiệm” (tính vào lọ Tiết kiệm dài hạn / nhóm 20%). Tiền này vẫn được tính trong Tài sản ròng.</p>
      ${(savedMap()['g:' + g.id] || 0) > 0 ? `<button class="btn sec sm" data-a="openSaved" data-v="g:${g.id}">${ico('↩️')} Rút tiền khỏi mục tiêu</button>` : ''}
      ${(g.contributions || []).length ? `<div class="sec-t">Lịch sử góp</div><div class="list">${[...g.contributions].sort((a, b) => a.date < b.date ? 1 : -1).map(c => `<div class="item"><span class="mid"><div class="t">${money(c.amount)}</div><div class="s">${dshort(c.date)}${c.walletId ? ' · ' + esc(wal(c.walletId).name) : ''}</div></span><button class="swipe-del" data-a="delContrib" data-v="${c.id}">Xoá</button></div>`).join('')}</div>` : ''}
      <div class="grid2"><button class="btn sec sm" data-a="editGoal" data-id="${g.id}">${ico('✏️')} Sửa</button><button class="btn sec sm" data-a="goalDone">${g.done ? '↩️ Mở lại' : '✅ Hoàn thành'}</button></div>
      <button class="btn danger sm" data-a="delGoal">${ico('🗑️')} Xoá mục tiêu</button>`;
  }, { id, amount: 0, walletId: defaultWallet() });
}

// ---------- Định kỳ ----------
function openRecForm(id) {
  const st = id ? Object.assign({}, S.recurring.find(r => r.id === id)) : { type: 'expense', amount: 0, categoryId: null, walletId: defaultWallet(), toWalletId: null, freq: 'monthly', interval: 1, startDate: today(), endDate: '', active: true, name: '' };
  if (st.type === 'transfer' && !st.toWalletId) st.toWalletId = activeWallets().find(w => w.id !== st.walletId)?.id;
  openSheet(s => shHead(s.id ? 'Sửa định kỳ' : 'Giao dịch định kỳ', 'saveRec') + txFormBody(s, 'rec') + `
    <div class="field">${frow('Tên', `<input data-f="name" value="${esc(s.name)}" placeholder="VD: Tiền nhà, Lương, Netflix">`)}
    ${frow('Lặp lại', `<select data-f="freq">${Object.entries(FREQ).map(([k, l]) => `<option value="${k}" ${s.freq === k ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}
    ${frow('Mỗi (lần)', `<input data-f="interval" inputmode="numeric" value="${s.interval || 1}">`)}
    ${frow(s.id ? 'Lần tới' : 'Bắt đầu từ', `<input type="date" data-f="${s.id ? 'nextDate' : 'startDate'}" value="${s.id ? s.nextDate : s.startDate}">`)}
    ${frow('Kết thúc', `<input type="date" data-f="endDate" value="${s.endDate || ''}">`)}
    ${frow('Đang bật', `<label class="switch"><input type="checkbox" data-f="active" ${s.active ? 'checked' : ''}><span></span></label>`)}</div>
    <p class="note">Nếu ngày bắt đầu là hôm nay hoặc đã qua, giao dịch sẽ được ghi ngay khi lưu.</p>
    <button class="btn" data-a="saveRec">${ico('💾')} Lưu</button>${s.id ? `<button class="btn danger" data-a="delRec">${ico('🗑️')} Xoá lịch định kỳ</button>` : ''}`, st);
}

// ---------- Vay nợ ----------
function openDebtForm(id) {
  const st = id ? Object.assign({}, S.debts.find(d => d.id === id)) : { kind: UI.debtTab === 'lend' ? 'lend' : 'borrow', person: '', amount: 0, date: today(), due: '', note: '', walletId: defaultWallet() };
  if (id) { const t = st.txId && S.transactions.find(x => x.id === st.txId); st.walletId = t ? t.walletId : null; }
  openSheet(s => shHead(s.id ? 'Sửa khoản nợ' : 'Thêm khoản vay/nợ', 'saveDebt') + `
    ${!s.id ? `<div class="seg"><button class="${s.kind === 'borrow' ? 'on' : ''}" data-a="debtKind" data-v="borrow">📥 Tôi đi vay</button><button class="${s.kind === 'lend' ? 'on' : ''}" data-a="debtKind" data-v="lend">📤 Tôi cho vay</button></div>` : ''}
    <div class="amount-box ${s.kind === 'borrow' ? 'expense' : 'income'}"><div class="lbl">Số tiền (₫)</div><input id="amt" data-f="amount" data-money inputmode="numeric" placeholder="0" value="${fmtInput(s.amount)}"></div>
    <div class="field">${frow(s.kind === 'borrow' ? 'Vay của' : 'Cho ai vay', `<input data-f="person" value="${esc(s.person)}" placeholder="Tên người / tổ chức">`)}
    ${frow('Ngày', `<input type="date" data-f="date" value="${s.date}">`)}${loanFormFields(s)}
    ${frow('Ghi chú', `<input data-f="note" value="${esc(s.note)}" placeholder="Điều kiện, thoả thuận...">`)}</div>
    <div class="sec-t">${s.kind === 'borrow' ? 'Tiền vay nhận vào ví' : 'Tiền cho vay lấy từ ví'}</div>${walletPick('walletId', s.walletId, { none: true })}
    <p class="note">💡 Khoản vay/cho vay <b>phát sinh trước khi dùng app</b> (tiền đã ra/vào từ trước, không nằm trong số dư ví hiện tại) → chọn <b>🚫 Không ghi ví</b>. Chọn ví chỉ khi tiền thật sự đi ra/vào ví đó, nếu không số dư ví sẽ bị trừ/cộng sai.</p>
    <button class="btn" data-a="saveDebt">${ico('💾')} Lưu</button>`, st);
}
function openDebt(id) {
  openSheet(s => {
    const d = S.debts.find(x => x.id === s.id); if (!d) return '';
    const left = debtLeft(d), b = d.kind === 'borrow';
    return shHead(esc(d.person), null, '', 'Đóng') + `<div class="card"><div class="stat"><span>${b ? 'Tôi vay' : 'Tôi cho vay'}</span><b>${money(d.amount)}</b></div><div class="stat"><span>Đã ${b ? 'trả' : 'thu về'}</span><b class="inc">${money(debtPaid(d))}</b></div>
      <div class="stat"><span>Còn lại</span><b class="exp">${money(left)}</b></div><div class="stat"><span>Ngày</span><span>${dshort(d.date)}</span></div>${d.due ? `<div class="stat"><span>Hạn</span><span>${dshort(d.due)}</span></div>` : ''}${d.note ? `<div class="stat"><span>Ghi chú</span><span>${esc(d.note)}</span></div>` : ''}</div>
      ${loanInfo(d)}
      <div class="grid2"><button class="btn sec sm" data-a="editDebt" data-id="${d.id}">${ico('✏️')} Sửa khoản này</button><button class="btn danger sm" data-a="delDebt">${ico('🗑️')} Xoá</button></div>
      ${left > 0 || interestDue(d) > 0 ? `<div class="sec-t">${b ? 'Ghi nhận trả nợ' : 'Ghi nhận thu nợ'} (chỉ khi thực sự đã ${b ? 'trả' : 'nhận tiền'})</div><div class="amount-box">${d.rate || isInstal(d) ? '<div class="lbl">Tiền gốc (₫)</div>' : ''}<input id="amt" data-f="amount" data-money inputmode="numeric" value="${fmtInput(s.amount)}"></div>${loanFill(d, s)}
      <div class="sec-t">${b ? 'Trả từ ví' : 'Nhận vào ví'}</div>${walletPick('walletId', s.walletId, { none: true })}<div class="field">${frow('Ngày', `<input type="date" data-f="date" value="${s.date}">`)}</div>
      <button class="btn" data-a="addPayment">${b ? '💸 Ghi trả nợ' : '💰 Ghi thu nợ'}</button>` : '<div class="banner info"><span class="e">🎉</span><div>Khoản này đã tất toán.</div></div>'}
      ${(d.payments || []).length ? `<div class="sec-t">Lịch sử</div><div class="list">${d.payments.map(p => `<div class="item"><span class="mid"><div class="t">${money(p.amount + (p.interest || 0))}</div><div class="s">${p.k ? `Kỳ ${p.k} · ` : ''}${p.interest ? `gốc ${money(p.amount)}, lãi ${money(p.interest)} · ` : ''}${dshort(p.date)}${p.walletId ? ' · ' + esc(wal(p.walletId).name) : ''}</div></span><button class="swipe-del" data-a="delPayment" data-v="${p.id}">Xoá</button></div>`).join('')}</div><p class="note">Ghi nhầm? Bấm <b>Xoá</b> ở lần trả tương ứng – giao dịch ví đi kèm cũng được xoá.</p>` : ''}
`;
  }, { id, amount: 0, walletId: null, date: today() });
}

// ---------- Chào mừng ----------
function openOnboarding() {
  openSheet(s => `<div style="text-align:center;padding:10px 0"><img src="icons/icon-192.png" width="76" height="76" style="border-radius:20px;box-shadow:var(--shadow)"><h2 style="margin:12px 0 4px">Chào mừng đến Ví Thông Minh</h2><p class="motto" style="margin:0 0 8px">${MOTTO}</p><div class="muted">Quản lý tiền bạc rõ ràng – dữ liệu chỉ nằm trên iPhone của bạn.</div></div>
    <div class="sec-t">Chọn phương pháp ngân sách</div><div class="list">${[['jars', '🫙', '6 chiếc lọ (JARS)', 'Chia thu nhập vào 6 lọ: Thiết yếu 55%, Tự do TC 10%, Tiết kiệm 10%, Giáo dục 10%, Hưởng thụ 10%, Cho đi 5%'],
      ['503020', '⚖️', 'Quy tắc 50/30/20', '50% thiết yếu, 30% mong muốn, 20% tiết kiệm & đầu tư'], ['category', '🏷️', 'Theo danh mục', 'Tự đặt hạn mức cho từng danh mục chi']]
      .map(([v, i, t, d]) => `<button class="item" data-a="onbMethod" data-v="${v}">${icBox(i, '#8b5cf6')}<span class="mid"><div class="t">${t}</div><div class="s" style="white-space:normal">${d}</div></span><span>${s.method === v ? '✅' : '⚪'}</span></button>`).join('')}</div>
    ${s.method !== 'category' ? `<div class="amount-box income"><div class="lbl">Thu nhập dự kiến mỗi tháng (có thể bỏ qua)</div><input id="amt" data-f="amount" data-money inputmode="numeric" placeholder="0" value="${fmtInput(s.amount)}"></div>` : ''}
    <button class="btn" data-a="onbStart">Bắt đầu</button><button class="btn sec" data-a="onbSample">${ico('🧪')} Dùng thử với dữ liệu mẫu</button>
    <p class="note" style="text-align:center">Bạn có thể đổi mọi thiết lập sau trong Cài đặt.</p>`, { method: 'jars', amount: 0 });
}

// ---------- Chi tiết tài sản ròng ----------
function openNetWorth() {
  openSheet(() => {
    const ws = activeWallets(), inc = ws.filter(w => w.includeTotal !== false), exc = ws.filter(w => w.includeTotal === false);
    const pos = inc.map(w => ({ w, b: walletBalance(w.id) })).filter(x => x.b > 0), neg = inc.map(w => ({ w, b: walletBalance(w.id) })).filter(x => x.b < 0);
    const lend = S.debts.filter(d => d.kind === 'lend' && debtNow(d) > 0), borrow = S.debts.filter(d => d.kind === 'borrow' && debtNow(d) > 0);
    const inv = S.holdings.map(h => ({ h, p: holdPos(h) })).filter(x => x.p.value > 0).sort((a, b) => b.p.value - a.p.value), invV = sum(inv, x => x.p.value);
    const saved = savedTotal(), assets = sum(pos, x => x.b) + sum(lend, debtNow) + saved + invV, liab = -sum(neg, x => x.b) + sum(borrow, debtNow), nw = assets - liab;
    const prevEnd = addDays(curMonth() + '-01', -1), delta = nw - netWorth(prevEnd);
    // nhóm tài sản theo loại ví
    const groups = {}; pos.forEach(x => (groups[x.w.type] = groups[x.w.type] || []).push(x));
    const gl = Object.entries(groups).map(([t, arr]) => ({ t, arr, v: sum(arr, x => x.b), color: arr[0].w.color })).sort((a, b) => b.v - a.v);
    if (lend.length) gl.push({ t: 'lend', v: sum(lend, debtNow), color: '#0ea5e9' });
    if (saved > 0) gl.push({ t: 'saved', v: saved });
    if (invV) gl.push({ t: 'hold', v: invV });
    const segColors = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#8b5cf6', '#0ea5e9'];
    gl.forEach((g, i) => g.c = segColors[i % segColors.length]);
    const gName = t => t === 'hold' ? '📈 Đầu tư' : t === 'saved' ? '🐷 Tiền để dành' : t === 'lend' ? '🤝 Cho vay chưa thu' : `${WTYPES[t]?.icon || ''} ${WTYPES[t]?.name || t}`;
    const row = (icon, color, name, sub, v, cls, act) => `<button class="item" ${act || ''}>${icBox(icon, color)}<span class="mid"><div class="t">${esc(name)}</div>${sub ? `<div class="s">${sub}</div>` : ''}</span><span class="r ${cls || ''}">${money(v)}</span></button>`;
    let h = shHead('Chi tiết tài sản ròng', null, '', 'Đóng');
    h += `<div class="hero"><div class="lbl">Tài sản ròng</div><div class="big" style="margin-bottom:4px">${money(nw)}</div><div class="lbl" style="margin-bottom:12px">${delta >= 0 ? '▲' : '▼'} ${money(Math.abs(delta))} so với cuối tháng trước</div>
      <div class="row"><div class="pill"><div class="lbl">Tổng tài sản</div><div class="v">${money(assets)}</div></div><div class="pill"><div class="lbl">Tổng nợ phải trả</div><div class="v">${money(-liab)}</div></div></div></div>`;
    if (assets) h += `<div class="card"><h3>🍩 Cơ cấu tài sản</h3><div class="donut-wrap" style="width:170px">${donut(gl.map(g => ({ v: g.v, color: g.c })), 170, 24)}<div class="donut-c"><div><span class="muted small">Tài sản</span><b>${short(assets)}</b></div></div></div>
      <div class="legend">${gl.map(g => `<div class="lg"><span class="dot" style="background:${g.c}"></span><span class="n">${gName(g.t)}</span><span class="p">${(g.v / assets * 100).toFixed(1)}%</span><span class="v">${money(g.v)}</span></div>`).join('')}</div></div>`;
    h += `<div class="sec-t">➕ Tài sản · ${money(assets)}</div>`;
    if (!pos.length && !lend.length && !saved && !invV) h += `<div class="list"><div class="item"><span class="mid muted">Chưa có tài sản dương</span></div></div>`;
    for (const g of gl.filter(g => g.arr)) h += `<div class="day-h"><span>${gName(g.t)}</span><span>${money(g.v)}</span></div><div class="list">${g.arr.sort((a, b) => b.b - a.b).map(x => row(x.w.icon, x.w.color, x.w.name, `${(x.b / assets * 100).toFixed(1)}% tổng tài sản`, x.b, '', `data-a="nwWallet" data-v="${x.w.id}"`)).join('')}</div>`;
    if (saved) h += `<div class="day-h"><span>🐷 Tiền để dành</span><span>${money(saved)}</span></div><div class="list">${savedList().map(x => row(x.icon, x.color, x.name, x.goal ? 'Góp mục tiêu' : 'Đã ghi chi vào danh mục này', x.v, '', 'data-a="openSaved"')).join('')}</div>`;
    if (invV) h += `<div class="day-h"><span>📈 Đầu tư</span><span>${money(invV)}</span></div><div class="list">${inv.map(x => row(hk(x.h)[1], hk(x.h)[2], x.h.name, `Theo giá ngày ${dshort(x.p.priceDate)}`, x.p.value, '', 'data-a="nwInvest"')).join('')}</div>`;
    if (lend.length) h += `<div class="day-h"><span>🤝 Cho vay chưa thu</span><span>${money(sum(lend, debtNow))}</span></div><div class="list">${lend.map(d => row('📤', '#10b981', d.person, d.due ? 'Hạn ' + dshort(d.due) : 'Khoản phải thu', debtNow(d), 'inc', `data-a="nwDebt" data-v="${d.id}"`)).join('')}</div>`;
    h += `<div class="sec-t">➖ Nợ phải trả · ${money(-liab)}</div>`;
    if (!neg.length && !borrow.length) h += `<div class="list"><div class="item"><span class="mid">🎉 Không có khoản nợ nào</span></div></div>`;
    if (neg.length) h += `<div class="list">${neg.map(x => row(x.w.icon, x.w.color, x.w.name, x.w.type === 'credit' ? 'Dư nợ thẻ' + (x.w.limit ? ` · hạn mức ${short(x.w.limit)}` : '') : '⚠️ Ví bị âm – chạm để kiểm tra', x.b, 'exp', `data-a="nwWallet" data-v="${x.w.id}"`)).join('')}</div>`;
    if (borrow.length) h += `<div class="day-h"><span>📥 Khoản đi vay chưa trả</span><span>${money(-sum(borrow, debtNow))}</span></div><div class="list">${borrow.map(d => row('📥', '#ef4444', d.person, d.due ? 'Hạn ' + dshort(d.due) : 'Khoản phải trả', -debtNow(d), 'exp', `data-a="nwDebt" data-v="${d.id}"`)).join('')}</div>`;
    const negW = neg.filter(x => x.w.type !== 'credit');
    if (negW.length) h += `<div class="banner warn" style="margin-top:12px"><span class="e">🔎</span><div><b>Chênh lệch giữa Tổng tài sản và Tài sản ròng đến từ ví bị âm:</b> ${negW.map(x => esc(x.w.name) + ' ' + moneyText(x.b)).join(', ')}.<div class="small">Ví tiền mặt/ngân hàng/ví điện tử không thể âm thật. Thường do chưa nhập đúng số dư ban đầu, hoặc đã ghi khoản chi/cho vay từ ví không đủ tiền. Vào ví → <b>Điều chỉnh số dư</b> cho khớp thực tế.</div></div></div>`;
    h += `<div class="card" style="margin-top:14px"><div class="stat"><span>Tổng tài sản</span><b>${money(assets)}</b></div><div class="stat"><span>− Tổng nợ phải trả</span><b class="exp">${money(liab)}</b></div>
      <div class="stat"><span><b>= Tài sản ròng</b></span><b class="${nw >= 0 ? 'inc' : 'exp'}">${money(nw)}</b></div><button class="stat" style="width:100%;color:inherit" data-a="nwInc"><span>📥 Tài sản ròng dự kiến (+ thu 3 tháng tới, thận trọng)</span><b>${money(nw + incomeSummary('3m').safeNew)}</b></button>${assets ? `<div class="stat"><span>Tỷ lệ nợ / tài sản</span><b class="${liab / assets > .4 ? 'exp' : ''}">${(liab / assets * 100).toFixed(1)}%</b></div>` : ''}</div>`;
    if (exc.length) h += `<div class="sec-t">Không tính vào tổng</div><div class="list">${exc.map(w => row(w.icon, '#94a3b8', w.name, 'Đã tắt “Tính vào tổng”', walletBalance(w.id), '', `data-a="nwWallet" data-v="${w.id}"`)).join('')}</div>`;
    h += `<p class="note">Tài sản ròng = số dư các ví + tiền để dành (tiết kiệm, đầu tư, góp mục tiêu) + khoản cho vay chưa thu − dư nợ thẻ/ví âm − khoản đi vay chưa trả. Chạm từng dòng để xem chi tiết.</p>`;
    return h;
  }, {});
}

// ---------- Sao lưu mã hoá ----------
function openBackupSheet() {
  const rem = S.settings.bkPass || '';
  openSheet(s => {
    let h = shHead('Sao lưu mã hoá', null, '', 'Đóng');
    if (s.blob) return h + `<div class="card" style="text-align:center"><div style="font-size:46px">🔒</div><h3 style="justify-content:center">Đã mã hoá xong</h3>
      <div class="muted small">AES-256-GCM · ${esc(s.name)}</div></div>
      <button class="btn" data-a="bkSave">${ico('💾')} Lưu file (chọn “Lưu vào Tệp” → iCloud Drive)</button>
      <p class="note">File này chỉ mở được bằng mật khẩu sao lưu của bạn, kể cả khi bị lộ ra ngoài.</p>`;
    if (s.useRem) h += `<div class="banner info"><span class="e">🔑</span><div>Dùng mật khẩu sao lưu đã ghi nhớ trên máy này.</div><button class="x" data-a="bkChange">Đổi</button></div>`;
    else h += `<div class="field">${frow('Mật khẩu', `<input type="password" data-f="p1" value="${esc(s.p1)}" placeholder="Tối thiểu 8 ký tự" autocomplete="new-password">`)}
      ${frow('Nhập lại', `<input type="password" data-f="p2" value="${esc(s.p2)}" placeholder="Nhập lại mật khẩu" autocomplete="new-password">`)}
      ${frow('Ghi nhớ trên máy', `<label class="switch"><input type="checkbox" data-f="remember" ${s.remember ? 'checked' : ''}><span></span></label>`)}</div>
      <p class="note">⚠️ <b>Quên mật khẩu = không khôi phục được file.</b> Hãy ghi mật khẩu ở nơi an toàn (ví dụ ứng dụng Mật khẩu của iPhone). Không dùng lại mật khẩu ngân hàng.<br>“Ghi nhớ trên máy” giúp lần sau sao lưu nhanh; mật khẩu chỉ lưu trong máy này, không nằm trong file sao lưu.</p>`;
    return h + `<button class="btn" data-a="bkEncrypt">${ico('🔒')} Mã hoá dữ liệu</button>`;
  }, { p1: '', p2: '', remember: true, useRem: !!rem, blob: null, name: '' });
}
function openRestoreSheet(obj) {
  openSheet(s => shHead('Mở file sao lưu', null, '', 'Huỷ') + `<div class="card"><div class="stat"><span>Ngày sao lưu</span><b>${new Date(s.obj.exportedAt).toLocaleString('vi-VN')}</b></div><div class="stat"><span>Mã hoá</span><b>${esc(s.obj.alg || 'AES-256-GCM')}</b></div></div>
    <div class="field">${frow('Mật khẩu', `<input type="password" data-f="p" value="${esc(s.p)}" placeholder="Mật khẩu sao lưu" autocomplete="current-password">`)}</div>
    <button class="btn" data-a="bkOpen">${ico('🔓')} Giải mã & khôi phục</button>`, { obj, p: S.settings.bkPass || '' });
}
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

// ================= Thu nhập dự kiến =================
const LEVELS = {
  sure: { name: 'Chắc chắn', short: 'Chắc', color: '#10b981', cls: 'green' },
  likely: { name: 'Khả năng cao', short: 'Khả năng cao', color: '#3b82f6', cls: '' },
  unsure: { name: 'Chưa chắc', short: 'Chưa chắc', color: '#f59e0b', cls: 'orange' }
};
const INC_RANGES = { month: 'Tháng này', '3m': '3 tháng', year: 'Cuối năm', '12m': '12 tháng' };
const isSafe = lv => lv === 'sure' || lv === 'likely';
function rangeEnd(r) {
  const mk = curMonth();
  if (r === 'month') return mk + '-' + pad2(daysInMonth(mk));
  if (r === '3m') { const m = addMonth(mk, 2); return m + '-' + pad2(daysInMonth(m)); }
  if (r === 'year') return mk.slice(0, 4) + '-12-31';
  const m = addMonth(mk, 11); return m + '-' + pad2(daysInMonth(m));
}
function itemDates(it, to) {
  // Các ngày đến hạn của 1 khoản (một lần hoặc lặp lại) cho tới ngày `to`
  if (it.kind !== 'repeat') return it.date && it.date <= to ? [it.date] : [];
  const out = []; let d = it.date, g = 0;
  while (d && d <= to && (!it.endDate || d <= it.endDate) && g++ < 600) { out.push(d); d = nextOccur({ freq: it.freq, interval: it.interval, startDate: it.date }, d); }
  return out;
}
/* Danh sách kỳ thu: {src:'item'|'rec'|'debt', id, name, icon, color, date, amount, level, status:'pending'|'overdue'|'received', actual, recv} */
function incomeOccurrences(to, from) {
  const t = today(), oldest = addDays(t, -120), out = [];
  for (const it of S.incomes) {
    if (it.active === false) continue;
    const c = cat(it.categoryId);
    for (const d of itemDates(it, to)) {
      const recv = (it.received || []).find(r => r.period === d);
      const skipped = (it.skipped || []).includes(d);
      if (skipped) continue;
      if (!recv && d < oldest) continue;
      if (from && d < from && !(!recv && d < t)) continue;
      out.push({ src: 'item', id: it.id, name: it.name, icon: c.icon, color: c.color, date: d, amount: it.amount, level: it.level || 'sure',
        status: recv ? 'received' : d < t ? 'overdue' : 'pending', actual: recv?.amount, recv });
    }
  }
  // Giao dịch định kỳ (thu) đang bật – sẽ tự ghi khi đến ngày
  for (const r of S.recurring) {
    if (!r.active || r.type !== 'income' || !r.nextDate) continue;
    const c = cat(r.categoryId); let d = r.nextDate, g = 0;
    while (d <= to && (!r.endDate || d <= r.endDate) && g++ < 600) {
      out.push({ src: 'rec', id: r.id, name: r.name || c.name, icon: c.icon, color: c.color, date: d, amount: r.amount, level: 'sure', status: 'pending' });
      d = nextOccur(r, d);
    }
  }
  // Khoản cho vay đến hạn thu
  for (const db of S.debts) {
    if (db.kind === 'lend' && isInstal(db)) { // trả góp: mỗi kỳ một khoản, gồm gốc và lãi
      for (const x of loanPlan(db)) if (!x.paid && x.date <= to) out.push({ src: 'debt', id: db.id, name: `Thu nợ kỳ ${x.k}: ` + db.person, icon: '🤝', color: '#0ea5e9', date: x.date, amount: x.principal + x.interest, level: db.level || 'likely', status: x.date < t ? 'overdue' : 'pending' });
      continue;
    }
    if (db.kind !== 'lend' || debtLeft(db) <= 0 || !db.due || db.due > to) continue;
    out.push({ src: 'debt', id: db.id, name: 'Thu nợ: ' + db.person, icon: '🤝', color: '#0ea5e9', date: db.due, amount: debtLeft(db), level: db.level || 'likely', status: db.due < t ? 'overdue' : 'pending' });
  }
  return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
}
function incomeSummary(range) {
  const from = curMonth() + '-01', to = rangeEnd(range);
  const occ = incomeOccurrences(to, from);
  const open = occ.filter(o => o.status !== 'received');
  const safe = sum(open.filter(o => isSafe(o.level)), o => o.amount), all = sum(open, o => o.amount);
  const received = sum(occ.filter(o => o.status === 'received' && o.date >= from), o => o.actual || 0);
  // Phần làm tăng tài sản ròng: bỏ khoản thu nợ vì khoản cho vay đã nằm trong tài sản ròng hiện tại
  const safeNew = sum(open.filter(o => o.src !== 'debt' && isSafe(o.level)), o => o.amount);
  return { from, to, occ, open, safe, safeNew, all, received, overdue: open.filter(o => o.status === 'overdue') };
}
// Cơ sở ngân sách tháng: đã nhận + còn chờ (chắc chắn/khả năng cao) + định kỳ; không gồm thu nợ
function forecastBase(mk) {
  const from = mk + '-01', to = mk + '-' + pad2(daysInMonth(mk));
  let v = 0;
  for (const it of S.incomes) {
    if (it.active === false) continue;
    for (const d of itemDates(it, to)) {
      if (d < from || (it.skipped || []).includes(d)) continue;
      const recv = (it.received || []).find(r => r.period === d);
      if (recv) v += recv.amount; else if (isSafe(it.level || 'sure')) v += it.amount;
    }
  }
  for (const r of S.recurring) {
    if (r.type !== 'income' || !r.startDate) continue;
    let d = r.startDate, g = 0;
    while (d <= to && (!r.endDate || d <= r.endDate) && g++ < 800) { if (d >= from && (r.active || d < (r.nextDate || ''))) v += r.amount; d = nextOccur(r, d); }
  }
  return v;
}
function stackBars(months) {
  const W = 340, H = 160, pb = 22, pt = 12, max = Math.max(1, ...months.map(m => m.sure + m.likely + m.unsure + m.recv));
  const gw = W / months.length, bw = Math.min(16, gw * .55); let g = '';
  for (let i = 1; i <= 2; i++) { const y = pt + (H - pb - pt) * (1 - i / 2); g += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="2" y="${y - 3}" font-size="9" fill="var(--muted)">${short(max * i / 2)}</text>`; }
  months.forEach((m, i) => {
    const x = gw * i + gw / 2 - bw / 2; let y = H - pb;
    for (const [k, c] of [['recv', '#94a3b8'], ['sure', LEVELS.sure.color], ['likely', LEVELS.likely.color], ['unsure', LEVELS.unsure.color]]) {
      const h = (H - pb - pt) * m[k] / max; if (h <= 0) continue; y -= h;
      g += `<rect x="${x}" y="${y}" width="${bw}" height="${Math.max(h, 1.5)}" fill="${c}"/>`;
    }
    g += `<text x="${x + bw / 2}" y="${H - 6}" font-size="10" text-anchor="middle" fill="var(--muted)">T${+m.mk.slice(5)}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;
}
function occRow(o) {
  const lv = LEVELS[o.level] || LEVELS.sure;
  const st = o.status === 'received' ? `<span class="badge green">Đã nhận</span>` : o.status === 'overdue' ? `<span class="badge red">Trễ ${daysBetween(o.date, today())} ngày</span>` : `<span class="badge ${lv.cls}">${lv.short}</span>`;
  const src = o.src === 'rec' ? ' · 🔁 tự ghi' : o.src === 'debt' ? ' · từ Vay nợ' : '';
  const amt = o.status === 'received' ? `${money(o.actual)}${o.actual !== o.amount ? `<div class="s ${o.actual < o.amount ? 'exp' : 'inc'}">${o.actual < o.amount ? 'thiếu ' : 'dư '}${short(Math.abs(o.actual - o.amount))}</div>` : ''}` : money(o.amount);
  return `<button class="item" data-a="openOcc" data-src="${o.src}" data-id="${o.id}" data-d="${o.date}" style="${o.status === 'received' ? 'opacity:.6' : ''}">${icBox(o.icon, o.color)}<span class="mid"><div class="t">${esc(o.name)}</div><div class="s">${st} ${dshort(o.date)}${src}</div></span><span class="r inc">${amt}</span></button>`;
}
PAGES.incomes = function () {
  const r = UI.incRange, sm = incomeSummary(r);
  let out = hdr('Expected Income', { right: `<button class="iconbtn" data-a="editInc" aria-label="Thêm mới">${ico('＋')}</button>` });
  out += `<div class="seg">${Object.entries(INC_RANGES).map(([k, l]) => `<button class="${r === k ? 'on' : ''}" data-a="incRange" data-v="${k}">${l}</button>`).join('')}</div>`;
  const nw = netWorth();
  out += `<div class="hero" style="background:linear-gradient(135deg,#059669,#0ea5e9 60%,#6366f1)"><div class="lbl">Sẽ về đến ${dshort(sm.to)} · mức thận trọng</div><div class="big">${money(sm.safe)}</div>
    <div class="row"><div class="pill"><div class="lbl">Lạc quan (gồm chưa chắc)</div><div class="v">${money(sm.all)}</div></div><div class="pill"><div class="lbl">Đã nhận từ đầu tháng</div><div class="v">${money(sm.received)}</div></div></div>
    <div class="lbl" style="margin-top:10px">Tài sản ròng dự kiến: <b>${money(nw + sm.safeNew)}</b> <span style="opacity:.8">(hiện tại ${short(nw)} + thận trọng${sm.safe > sm.safeNew ? ', không cộng lại thu nợ' : ''})</span></div></div>`;
  if (sm.overdue.length) out += `<div class="banner danger"><span class="e">⏰</span><div><b>${sm.overdue.length} khoản đã quá ngày dự kiến</b><div class="small">Tổng ${moneyText(sum(sm.overdue, o => o.amount))}. Chạm từng khoản để ghi Đã nhận, dời ngày hoặc bỏ qua.</div></div></div>`;
  // Biểu đồ theo tháng
  const nM = { month: 1, '3m': 3, year: 13 - (+curMonth().slice(5)), '12m': 12 }[r];
  const months = []; for (let i = 0; i < Math.max(nM, 3); i++) months.push({ mk: addMonth(curMonth(), i), sure: 0, likely: 0, unsure: 0, recv: 0 });
  const occAll = incomeOccurrences(rangeEnd(months.length > nM ? '3m' : r), curMonth() + '-01');
  for (const o of occAll) { const m = months.find(x => x.mk === (o.status === 'overdue' ? curMonth() : mkey(o.date))); if (!m) continue; if (o.status === 'received') m.recv += o.actual || 0; else m[o.level] += o.amount; }
  out += `<div class="card"><h3>📊 Dòng tiền vào theo tháng</h3>${stackBars(months)}<div class="legend" style="grid-template-columns:1fr 1fr">${[['Đã nhận', '#94a3b8'], ['Chắc chắn', LEVELS.sure.color], ['Khả năng cao', LEVELS.likely.color], ['Chưa chắc', LEVELS.unsure.color]].map(([l, c]) => `<div class="lg"><span class="dot" style="background:${c}"></span>${l}</div>`).join('')}</div></div>`;
  // Theo mức chắc chắn
  out += `<div class="card"><h3>🎯 Theo mức độ chắc chắn</h3>${Object.entries(LEVELS).map(([k, l]) => { const v = sum(sm.open.filter(o => o.level === k), o => o.amount); return `<div class="stat"><span><span class="dot" style="display:inline-block;width:10px;height:10px;border-radius:4px;background:${l.color}"></span> ${l.name}</span><b>${money(v)}</b></div>`; }).join('')}</div>`;
  // Danh sách theo tháng
  if (!sm.occ.length) out += emptyBox('📥', 'Chưa có khoản thu dự kiến nào.<br>Thêm lương, thưởng, tiền đề tài, hợp đồng...', `<button class="btn" data-a="editInc">${ico('＋')} Thêm khoản thu dự kiến</button>`);
  const groups = {}; sm.occ.forEach(o => { const k = o.status === 'overdue' ? 'overdue' : mkey(o.date); (groups[k] = groups[k] || []).push(o); });
  const keys = Object.keys(groups).sort((a, b) => a === 'overdue' ? -1 : b === 'overdue' ? 1 : a < b ? -1 : 1);
  for (const k of keys) {
    const arr = groups[k];
    out += `<div class="day-h"><span>${k === 'overdue' ? '⏰ Quá ngày dự kiến' : monthLabel(k)}</span><span>${money(sum(arr.filter(o => o.status !== 'received'), o => o.amount))}</span></div><div class="list">${arr.map(occRow).join('')}</div>`;
  }
  const noDue = S.debts.filter(d => d.kind === 'lend' && debtLeft(d) > 0 && !d.due);
  if (noDue.length) out += `<div class="sec-t">Cho vay chưa có hạn thu (không tính vào tổng)</div><div class="list">${noDue.map(d => `<button class="item chev" data-a="openDebtFromInc" data-id="${d.id}">${icBox(ico('🤝'), '#0ea5e9')}<span class="mid"><div class="t">${esc(d.person)}</div><div class="s">Đặt hạn trả để đưa vào dự báo</div></span><span class="r">${money(debtLeft(d))}</span></button>`).join('')}</div>`;
  const items = S.incomes;
  if (items.length) out += `<div class="sec-t">Tất cả khoản đã khai báo</div><div class="list">${items.map(it => { const c = cat(it.categoryId); return `<button class="item chev" data-a="editInc" data-id="${it.id}" style="${it.active === false ? 'opacity:.5' : ''}">${icBox(c.icon, c.color)}<span class="mid"><div class="t">${esc(it.name)}</div><div class="s">${it.kind === 'repeat' ? FREQ[it.freq] + ' từ ' + dshort(it.date) : 'Một lần · ' + dshort(it.date)} · ${LEVELS[it.level || 'sure'].name}</div></span><span class="r">${money(it.amount)}</span></button>`; }).join('')}</div>`;
  out += `<p class="note">Thận trọng = Chắc chắn + Khả năng cao. Lạc quan = cả 3 mức. Lương cài ở <b>Giao dịch định kỳ</b> tự được tính (🔁), không cần nhập lại. Khoản dự kiến <b>không</b> cộng vào Tổng tài sản.</p>`;
  return out;
};
function incomeHomeCard() {
  const sm = incomeSummary('month');
  if (!sm.occ.length && !S.incomes.length) return `<button class="card" style="display:block;width:100%;text-align:left" data-a="go" data-v="incomes"><h3>📥 Expected Income <span class="more">Thiết lập ›</span></h3><div class="muted small">Khai báo lương, thưởng, tiền đề tài... để biết trước tiền sẽ về và lập ngân sách chính xác.</div></button>`;
  return `<button class="card" style="display:block;width:100%;text-align:left" data-a="go" data-v="incomes"><h3>📥 Expected Income <span class="more">Chi tiết ›</span></h3>
    <div class="grid2"><div><div class="muted small">Tháng này · thận trọng</div><b class="inc">${money(sm.safe)}</b></div><div style="text-align:right"><div class="muted small">Lạc quan</div><b>${money(sm.all)}</b></div></div></button>`;
}

// ---------- Form khoản thu dự kiến ----------
function openIncForm(id) {
  const st = id ? JSON.parse(JSON.stringify(S.incomes.find(x => x.id === id))) : { name: '', amount: 0, categoryId: catsOf('income')[0]?.id, level: 'sure', kind: 'once', date: today(), freq: 'monthly', interval: 1, endDate: '', walletId: defaultWallet(), note: '', active: true };
  openSheet(s => shHead(s.id ? 'Sửa khoản dự kiến' : 'Khoản thu dự kiến', 'saveInc') + `
    <div class="amount-box income"><div class="lbl">Số tiền dự kiến (₫)</div><input id="amt" data-f="amount" data-money inputmode="numeric" placeholder="0" value="${fmtInput(s.amount)}"></div>
    <div class="field">${frow('Tên khoản', `<input data-f="name" value="${esc(s.name)}" placeholder="VD: Thưởng Tết, Tiền đề tài">`)}</div>
    <div class="sec-t">Mức độ chắc chắn</div><div class="seg">${Object.entries(LEVELS).map(([k, l]) => `<button class="${s.level === k ? 'on' : ''}" data-a="incLevel" data-v="${k}">${l.name}</button>`).join('')}</div>
    <div class="sec-t">Kiểu</div><div class="seg"><button class="${s.kind === 'once' ? 'on' : ''}" data-a="incKind" data-v="once">Một lần</button><button class="${s.kind === 'repeat' ? 'on' : ''}" data-a="incKind" data-v="repeat">Lặp lại</button></div>
    <div class="field">${frow(s.kind === 'repeat' ? 'Bắt đầu từ' : 'Ngày dự kiến', `<input type="date" data-f="date" value="${s.date}">`)}
    ${s.kind === 'repeat' ? frow('Lặp lại', `<select data-f="freq">${Object.entries(FREQ).map(([k, l]) => `<option value="${k}" ${s.freq === k ? 'selected' : ''}>${l}</option>`).join('')}</select>`) + frow('Mỗi (lần)', `<input data-f="interval" inputmode="numeric" value="${s.interval || 1}">`) + frow('Kết thúc', `<input type="date" data-f="endDate" value="${s.endDate || ''}">`) : ''}
    ${frow('Ghi chú', `<input data-f="note" value="${esc(s.note)}" placeholder="Nguồn, điều kiện...">`)}
    ${s.id ? frow('Đang theo dõi', `<label class="switch"><input type="checkbox" data-f="active" ${s.active !== false ? 'checked' : ''}><span></span></label>`) : ''}</div>
    <div class="sec-t">Danh mục thu</div><div class="catgrid">${catsOf('income').map(c => `<button class="cat ${s.categoryId === c.id ? 'on' : ''}" data-a="pickCat" data-v="${c.id}">${icBox(c.icon, c.color)}${esc(c.name)}</button>`).join('')}</div>
    <div class="sec-t">Ví nhận mặc định</div>${walletPick('walletId', s.walletId)}
    ${s.kind === 'repeat' ? '<p class="note">💡 Nếu khoản này đã cài ở <b>Giao dịch định kỳ</b> (tự ghi), đừng khai báo lại ở đây để tránh tính trùng.</p>' : ''}
    <button class="btn" data-a="saveInc">${ico('💾')} Lưu</button>${s.id ? `<button class="btn danger" data-a="delInc">${ico('🗑️')} Xoá khoản dự kiến</button>` : ''}`, st);
}
function openOccSheet(id, date) {
  openSheet(s => {
    const it = S.incomes.find(x => x.id === s.id); if (!it) return '';
    const recv = (it.received || []).find(r => r.period === s.date), c = cat(it.categoryId), lv = LEVELS[it.level || 'sure'];
    let h = shHead(`${c.icon} ${esc(it.name)}`, null, '', 'Đóng');
    h += `<div class="card"><div class="stat"><span>Kỳ dự kiến</span><b>${dshort(s.date)}</b></div><div class="stat"><span>Số dự kiến</span><b>${money(it.amount)}</b></div><div class="stat"><span>Mức độ</span><span class="badge ${lv.cls}">${lv.name}</span></div>${it.note ? `<div class="stat"><span>Ghi chú</span><span>${esc(it.note)}</span></div>` : ''}</div>`;
    if (recv) {
      const diff = recv.amount - it.amount, late = daysBetween(s.date, recv.date);
      h += `<div class="card"><h3>✅ Đã nhận</h3><div class="stat"><span>Thực nhận</span><b class="inc">${money(recv.amount)}</b></div><div class="stat"><span>So với dự kiến</span><b class="${diff < 0 ? 'exp' : 'inc'}">${diff === 0 ? 'Đủ' : money(diff, { sign: true })}</b></div>
        <div class="stat"><span>Ngày nhận</span><span>${dshort(recv.date)}${late > 0 ? ` <span class="badge orange">trễ ${late} ngày</span>` : late < 0 ? ` <span class="badge green">sớm ${-late} ngày</span>` : ''}</span></div>${recv.walletId ? `<div class="stat"><span>Vào ví</span><span>${esc(wal(recv.walletId).name)}</span></div>` : ''}</div>
        <button class="btn danger sm" data-a="undoRecv">${ico('↩️')} Huỷ ghi nhận (xoá giao dịch thu)</button>`;
    } else {
      h += `<div class="sec-t">Ghi nhận đã nhận tiền</div><div class="amount-box income"><div class="lbl">Số thực nhận (₫)</div><input id="amt" data-f="amount" data-money inputmode="numeric" value="${fmtInput(s.amount)}"></div>
        <div class="sec-t">Nhận vào ví</div>${walletPick('walletId', s.walletId)}<div class="field">${frow('Ngày nhận', `<input type="date" data-f="rdate" value="${s.rdate}">`)}</div>
        <button class="btn" data-a="recvInc">${ico('✅')} Đã nhận – ghi khoản thu</button>
        <div class="grid2"><button class="btn sec sm" data-a="skipOcc">${ico('⏭️')} Bỏ qua kỳ này</button><button class="btn sec sm" data-a="editInc" data-id="${it.id}">${ico('✏️')} Sửa / dời ngày</button></div>`;
    }
    return h;
  }, { id, date, amount: (S.incomes.find(x => x.id === id) || {}).amount || 0, walletId: (S.incomes.find(x => x.id === id) || {}).walletId || defaultWallet(), rdate: today() });
}

Object.assign(A, {
  incRange: d => { UI.incRange = d.v; render(); },
  editInc: d => openIncForm(d.id),
  incLevel: d => { F().level = d.v; rerenderSheet(); },
  incKind: d => { F().kind = d.v; rerenderSheet(); },
  openDebtFromInc: d => openDebt(d.id),
  openOcc: d => { if (d.src === 'item') openOccSheet(d.id, d.d); else if (d.src === 'rec') openRecForm(d.id); else openDebt(d.id); },
  saveInc: async () => {
    const s = F(); if (!(s.amount > 0) || !s.name?.trim()) return toast('Nhập tên và số tiền');
    if (!s.categoryId) return toast('Chọn danh mục thu');
    const it = { id: s.id || uid(), name: s.name.trim(), amount: s.amount, categoryId: s.categoryId, level: s.level, kind: s.kind, date: s.date || today(),
      freq: s.freq || 'monthly', interval: Math.max(1, +s.interval || 1), endDate: s.endDate || '', walletId: s.walletId || null, note: s.note || '',
      active: s.active !== false, received: s.received || [], skipped: s.skipped || [], createdAt: s.createdAt || Date.now() };
    await save('incomes', it); closeAllSheets(); render(); toast('✅ Đã lưu khoản thu dự kiến');
  },
  delInc: async () => { if (!confirm('Xoá khoản dự kiến này? Các khoản thu đã ghi vào ví vẫn được giữ.')) return; await remove('incomes', F().id); closeAllSheets(); render(); },
  recvInc: async () => {
    const s = F(), it = S.incomes.find(x => x.id === s.id);
    if (!(s.amount > 0)) return toast('Nhập số thực nhận'); if (!s.walletId) return toast('Chọn ví nhận');
    if (!confirm(`Ghi nhận đã nhận ${moneyText(s.amount)} vào ví ${wal(s.walletId).name}?`)) return;
    const tx = { id: uid(), type: 'income', amount: s.amount, walletId: s.walletId, categoryId: it.categoryId, date: s.rdate || today(), note: it.name, incomeId: it.id, createdAt: Date.now() };
    await save('transactions', tx);
    it.received = it.received || []; it.received.push({ id: uid(), period: s.date, date: tx.date, amount: s.amount, walletId: s.walletId, txId: tx.id });
    await save('incomes', it); rerenderSheet(); render();
    const diff = s.amount - it.amount; toast(diff === 0 ? '✅ Đã nhận đủ' : diff < 0 ? `✅ Đã ghi – thiếu ${moneyText(-diff)} so với dự kiến` : `✅ Đã ghi – dư ${moneyText(diff)} so với dự kiến`, 3000);
  },
  undoRecv: async () => {
    if (!confirm('Huỷ ghi nhận? Giao dịch thu tương ứng sẽ bị xoá.')) return;
    const s = F(), it = S.incomes.find(x => x.id === s.id), r = it.received.find(x => x.period === s.date);
    it.received = it.received.filter(x => x !== r); await save('incomes', it);
    if (r?.txId) await remove('transactions', r.txId); rerenderSheet(); render();
  },
  skipOcc: async () => {
    if (!confirm('Bỏ qua kỳ này (không còn tính vào dự báo)?')) return;
    const s = F(), it = S.incomes.find(x => x.id === s.id); it.skipped = it.skipped || []; it.skipped.push(s.date);
    await save('incomes', it); closeSheet(); render();
  }
});
// ================= Diễn giải số liệu ở Tổng quan =================
function catBreakdown(txs, total) {
  const m = {}; txs.forEach(t => m[t.categoryId] = (m[t.categoryId] || 0) + t.amount);
  const e = Object.entries(m).sort((a, b) => b[1] - a[1]);
  if (!e.length) return emptyBox('📭', 'Chưa có giao dịch.');
  return `<div class="donut-wrap" style="width:160px">${donut(e.map(([c, v]) => ({ v, color: cat(c).color })), 160, 22)}<div class="donut-c"><div><span class="muted small">Tổng</span><b>${short(total)}</b></div></div></div>
    <div class="legend">${e.map(([c, v]) => `<button class="lg" data-a="explainCat" data-v="${c}"><span class="dot" style="background:${cat(c).color}"></span><span class="n">${cat(c).icon} ${esc(cat(c).name)}</span><span class="p">${(v / total * 100).toFixed(1)}%</span><span class="v">${money(v)}</span></button>`).join('')}</div>`;
}
function walletBreakdown(txs) {
  const m = {}; txs.forEach(t => m[t.walletId] = (m[t.walletId] || 0) + t.amount);
  return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([w, v]) => `<div class="stat"><span>${wal(w).icon} ${esc(wal(w).name)}</span><b>${money(v)}</b></div>`).join('');
}
function txMini(txs, n = 30) {
  const arr = [...txs].sort(sortTx);
  return `<div class="list">${arr.slice(0, n).map(t => txItem(t, true)).join('')}</div>${arr.length > n ? `<p class="note">… và ${arr.length - n} giao dịch khác. Xem đủ ở <b>Sổ thu chi</b>.</p>` : ''}`;
}
function formula(rows) { return `<div class="card"><h3>🧮 Cách tính</h3>${rows.map(([l, v, c]) => `<div class="stat"><span>${l}</span><b class="${c || ''}">${v}</b></div>`).join('')}</div>`; }

const EXPLAIN = {
  inc: () => explainFlow('income'),
  exp: () => explainFlow('expense'),
  rate() {
    const mk = curMonth(), st = monthStats(mk), r = st.rate, kept = st.net + st.saved;
    let h = shHead('Tỷ lệ tiết kiệm', null, '', 'Đóng');
    h += formula([['Thu nhập tháng', money(st.inc), 'inc'], ['− Chi tiêu tháng', money(st.exp), 'exp'], ['+ Tiền để dành nằm trong chi', money(st.saved)], ['= Phần giữ lại được', money(kept, { sign: true }), kept >= 0 ? 'inc' : 'exp'], ['Tỷ lệ = Giữ lại ÷ Thu nhập', r == null ? 'Chưa có thu nhập' : r.toFixed(1) + '%']]);
    const verdict = r == null ? 'Chưa ghi khoản thu nào trong tháng nên chưa tính được.' : r >= 30 ? '🌟 Rất tốt – trên 30%.' : r >= 20 ? '✅ Đạt chuẩn 20% (quy tắc 50/30/20).' : r >= 10 ? '⚠️ Dưới chuẩn 20% – nên rà soát nhóm Hưởng thụ/Mong muốn.' : r >= 0 ? '⛔ Thấp – dưới 10%.' : '⛔ Chi vượt thu trong tháng.';
    h += `<div class="banner ${r != null && r >= 20 ? 'info' : 'warn'}"><span class="e">📌</span><div>${verdict}${mk === curMonth() ? '<div class="small">Tháng chưa kết thúc, tỷ lệ sẽ giảm dần khi phát sinh thêm chi tiêu.</div>' : ''}</div></div>`;
    const rows = []; for (let i = 5; i >= 0; i--) { const m = addMonth(mk, -i), s = monthStats(m); rows.push({ m, r: s.rate, s }); }
    h += `<div class="card"><h3>📈 6 tháng gần nhất</h3>${rows.map(x => `<div class="bud"><div class="top">${monthLabel(x.m)}<span class="amt ${x.r != null && x.r < 0 ? 'exp' : ''}">${x.r == null ? '—' : x.r.toFixed(0) + '%'}</span></div><div class="prog ${x.r != null && x.r < 10 ? 'over' : x.r != null && x.r < 20 ? 'warn' : ''}"><i style="width:${x.r == null ? 0 : clamp(x.r, 0, 100)}%"></i></div><div class="bot"><span>Thu ${short(x.s.inc)}</span><span>Chi ${short(x.s.exp)}</span></div></div>`).join('')}</div>`;
    h += `<p class="note">Chỉ tính thu/chi thật. Không gồm chuyển tiền giữa các ví, vay/cho vay, thu/trả nợ và điều chỉnh số dư. Tiền góp mục tiêu, tiết kiệm, đầu tư vẫn nằm trong tổng Chi nhưng được coi là tiền giữ lại khi tính tỷ lệ này.</p>`;
    return h;
  },
  avg() {
    const mk = curMonth(), st = monthStats(mk), n = new Date().getDate(), dim = daysInMonth(mk);
    const days = []; for (let d = 1; d <= n; d++) { const ds = `${mk}-${pad2(d)}`; days.push({ d: ds, v: sum(st.txs.filter(t => t.date === ds && t.type === 'expense'), t => t.amount) }); }
    const max = days.reduce((a, b) => b.v > a.v ? b : a, { v: 0 }), noSpend = days.filter(x => !x.v).length;
    const big = st.txs.filter(t => t.type === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 3), bigSum = sum(big, t => t.amount);
    let h = shHead('Chi trung bình/ngày', null, '', 'Đóng');
    h += formula([['Chi tiêu từ 01 đến hôm nay', money(st.exp), 'exp'], ['÷ Số ngày đã qua', n + ' ngày'], ['= Trung bình/ngày', money(st.exp / n)], ...(fc => [['Mức chi thường ngày (bỏ khoản lớn, định kỳ, để dành)', money(fc.perDay)], [`Dự báo cả tháng = đã chi + thường ngày × ${fc.left} ngày${fc.known ? ' + ' + short(fc.known) + ' đã biết trước' : ''}`, money(fc.total)]])(forecastMonth()), ['Bỏ 3 khoản lớn nhất, TB/ngày còn', money((st.exp - bigSum) / n)]]);
    h += `<div class="card"><h3>📅 Chi từng ngày trong tháng</h3>${barChart(days.map((x, i) => ({ label: (i + 1) % 5 === 0 || i === 0 ? String(i + 1) : '', b: x.v, hl: x.d === max.d })), { single: true, h: 140 })}
      <div class="stat"><span>Ngày chi nhiều nhất</span><b>${max.d ? dshort(max.d) + ' · ' + moneyText(max.v) : '—'}</b></div><div class="stat"><span>Số ngày không chi</span><b>${noSpend}/${n}</b></div></div>`;
    if (big.length) h += `<div class="sec-t">3 khoản lớn kéo trung bình lên</div>${txMini(big)}`;
    return h;
  },
  prev() {
    const mk = curMonth(), pm = addMonth(mk, -1), n = new Date().getDate();
    const cur = monthStats(mk), prev = monthStats(pm);
    const sameDay = `${pm}-${pad2(Math.min(n, daysInMonth(pm)))}`;
    const prevSame = prev.txs.filter(t => t.type === 'expense' && t.date <= sameDay);
    const ps = sum(prevSame, t => t.amount), d = cur.exp - ps;
    let h = shHead('So với tháng trước', null, '', 'Đóng');
    h += formula([['Chi cả ' + monthLabel(pm).toLowerCase(), money(prev.exp)], [`Chi tháng trước đến cùng ngày ${n}`, money(ps)], [`Chi tháng này đến ngày ${n}`, money(cur.exp)], ['Chênh lệch cùng kỳ', (d > 0 ? '▲ ' : '▼ ') + moneyText(Math.abs(d)) + (ps ? ` (${Math.round(Math.abs(d) / ps * 100)}%)` : ''), d > 0 ? 'exp' : 'inc']]);
    const cats = new Set([...cur.txs, ...prevSame].filter(t => t.type === 'expense').map(t => t.categoryId));
    const rows = [...cats].map(c => { const a = sum(cur.txs.filter(t => t.type === 'expense' && t.categoryId === c), t => t.amount), b = sum(prevSame.filter(t => t.categoryId === c), t => t.amount); return { c, a, b, d: a - b }; }).sort((x, y) => Math.abs(y.d) - Math.abs(x.d));
    h += `<div class="card"><h3>🔍 Danh mục thay đổi nhiều nhất (cùng kỳ)</h3>${rows.length ? rows.slice(0, 10).map(r => `<div class="stat"><span>${cat(r.c).icon} ${esc(cat(r.c).name)}<div class="small muted">${short(r.b)} → ${short(r.a)}</div></span><b class="${r.d > 0 ? 'exp' : 'inc'}">${r.d > 0 ? '▲' : '▼'} ${money(Math.abs(r.d))}</b></div>`).join('') : '<div class="muted small">Chưa có dữ liệu.</div>'}</div>`;
    h += `<p class="note">So sánh “cùng kỳ” (từ ngày 1 đến ngày ${n} của mỗi tháng) công bằng hơn so với cả tháng trước, vì tháng này chưa kết thúc.</p>`;
    return h;
  },
  delta() {
    const mk = curMonth(), from = mk + '-01', pe = addDays(from, -1), t = today();
    const now = netWorth(), before = netWorth(pe), delta = now - before;
    const txs = S.transactions.filter(x => x.date >= from && x.date <= t);
    const rep = txs.filter(isReport), inc = sum(rep.filter(x => x.type === 'income'), x => x.amount), exp = sum(rep.filter(x => x.type === 'expense'), x => x.amount);
    const adj = sum(txs.filter(x => x.categoryId === 'c_adj_in'), x => x.amount) - sum(txs.filter(x => x.categoryId === 'c_adj_out'), x => x.amount);
    const rec = d => sum(S.debts.filter(x => x.kind === 'lend'), x => debtLeftAt(x, d)) - sum(S.debts.filter(x => x.kind === 'borrow'), x => debtLeftAt(x, d));
    const debtTx = sum(txs.filter(x => x.categoryId === 'c_debt_in'), x => x.amount) - sum(txs.filter(x => x.categoryId === 'c_debt_out'), x => x.amount);
    const debtEff = rec(t) - rec(pe) + debtTx, 
      savedEff = savedTotal(t) - savedTotal(pe) + sum(txs.filter(x => x.categoryId === 'c_save_in' && x.walletId), x => x.amount),
      invEff = investTotal(t) - investTotal(pe) + sum(txs.filter(x => x.categoryId === 'c_inv_sell' && x.walletId), x => x.amount),
      other = delta - (inc - exp) - adj - debtEff - savedEff - invEff;
    let h = shHead('Biến động tài sản ròng', null, '', 'Đóng');
    h += formula([['Tài sản ròng cuối ' + monthLabel(addMonth(mk, -1)).toLowerCase(), money(before)], ['Tài sản ròng hiện tại', money(now)], ['= Thay đổi từ đầu tháng', money(delta, { sign: true }), delta >= 0 ? 'inc' : 'exp']]);
    const row = (l, v, sub, act) => `<button class="stat" style="width:100%;color:inherit;text-align:left" ${act || ''}><span>${l}${sub ? `<div class="small muted">${sub}</div>` : ''}</span><b class="${v > 0 ? 'inc' : v < 0 ? 'exp' : ''}">${money(v, { sign: true })}</b></button>`;
    h += `<div class="card"><h3>🧩 Thay đổi đến từ đâu</h3>
      ${row('⬇ Thu nhập', inc, 'Lương, thưởng, thu khác…', 'data-a="explain" data-v="inc"')}
      ${row('⬆ Chi tiêu', -exp, 'Mọi khoản chi thật trong tháng', 'data-a="explain" data-v="exp"')}
      ${savedEff ? row('🐷 Tiền để dành', savedEff, 'Tiết kiệm, đầu tư, góp mục tiêu: đã trừ ở Chi tiêu nhưng vẫn là tài sản', 'data-a="openSaved"') : ''}
      ${invEff ? row('📈 Đầu tư', invEff, 'Khoản mới mua (đã trừ ở Chi tiêu) và thay đổi giá') : ''}
      ${adj ? row('⚖️ Điều chỉnh số dư', adj, 'Chênh lệch khi bạn khớp số dư ví với thực tế') : ''}
      ${Math.abs(debtEff) > 0 ? row('🤝 Vay / cho vay không ghi ví', debtEff, 'Khoản phải thu/phải trả mới thêm hoặc xoá mà không qua ví') : ''}
      ${Math.abs(other) > 0 ? row('📦 Khác', other, 'Ví mới/sửa số dư ban đầu, chuyển sang ví không tính vào tổng') : ''}
      <div class="stat"><span><b>Tổng</b></span><b class="${delta >= 0 ? 'inc' : 'exp'}">${money(delta, { sign: true })}</b></div></div>`;
    h += `<p class="note">Chuyển tiền giữa các ví, cho vay hay thu nợ có ghi ví <b>không</b> làm tài sản ròng thay đổi: tiền chỉ đổi chỗ (từ ví sang khoản phải thu và ngược lại).</p>`;
    return h;
  },
  '7d'() {
    const t = today(), from = addDays(t, -6);
    const txs = S.transactions.filter(x => x.date >= from && x.date <= t && x.type === 'expense' && isReport(x)), total = sum(txs, x => x.amount);
    const prev = sum(S.transactions.filter(x => x.date >= addDays(from, -7) && x.date < from && x.type === 'expense' && isReport(x)), x => x.amount);
    let h = shHead('Chi tiêu 7 ngày qua', null, '', 'Đóng');
    h += formula([['Tổng 7 ngày (' + dshort(from) + ' – ' + dshort(t) + ')', money(total), 'exp'], ['Trung bình/ngày', money(total / 7)], ['7 ngày trước đó', money(prev)], ['Chênh lệch', prev ? (total > prev ? '▲ ' : '▼ ') + Math.round(Math.abs(total - prev) / prev * 100) + '%' : '—', total > prev ? 'exp' : 'inc']]);
    h += `<div class="card"><h3>🍩 Theo danh mục</h3>${catBreakdown(txs, total)}</div>`;
    if (txs.length) h += `<div class="sec-t">Các khoản chi</div>${txMini(txs, 50)}`;
    return h;
  }
};
function explainFlow(type) {
  const mk = curMonth(), st = monthStats(mk), all = txInMonth(mk).filter(t => t.type === type && t.date <= today());
  const rep = all.filter(isReport), total = sum(rep, t => t.amount), ex = all.filter(t => !isReport(t));
  const prev = monthStats(addMonth(mk, -1)), pv = type === 'income' ? prev.inc : prev.exp;
  const isI = type === 'income';
  let h = shHead(`${isI ? 'Thu nhập' : 'Chi tiêu'} ${monthLabel(mk).toLowerCase()}`, null, '', 'Đóng');
  h += formula([[`Tổng ${rep.length} khoản ${isI ? 'thu' : 'chi'} thật`, money(total), isI ? 'inc' : 'exp'],
    ...(ex.length ? [[`Không tính: ${ex.length} khoản vay/nợ, rút để dành, điều chỉnh`, money(sum(ex, t => t.amount)), 'muted']] : []),
    ['Tháng trước (cả tháng)', money(pv)], ...(isI ? [] : [['Trung bình/ngày', money(total / new Date().getDate())]])]);
  h += `<div class="card"><h3>🍩 Theo danh mục <span class="more small muted" style="font-weight:400">chạm để lọc</span></h3>${catBreakdown(rep, total)}</div>`;
  if (rep.length) h += `<div class="card"><h3>👛 Theo ví</h3>${walletBreakdown(rep)}</div>`;
  if (isI && S.incomes.length) { const sm = incomeSummary('month'); h += `<button class="card" style="display:block;width:100%;text-align:left" data-a="nwInc2"><h3>📥 Expected Income tháng này <span class="more">›</span></h3><div class="stat"><span>Còn sẽ về (thận trọng)</span><b class="inc">${money(sm.safe)}</b></div></button>`; }
  if (rep.length) h += `<div class="sec-t">Các khoản ${isI ? 'thu' : 'chi'} (mới nhất trước)</div>${txMini(rep)}`;
  if (ex.length) h += `<div class="sec-t">Không tính vào ${isI ? 'thu nhập' : 'chi tiêu'}</div>${txMini(ex, 10)}<p class="note">Vay/thu nợ, cho vay/trả nợ và điều chỉnh số dư chỉ làm tiền đổi chỗ, không phải thu/chi thật, nên được loại khỏi báo cáo.</p>`;
  return h;
}
function openExplain(k) { if (EXPLAIN[k]) openSheet(() => EXPLAIN[k](), {}); }
Object.assign(A, {
  explain: d => { const had = SH.length; closeAllSheets(); setTimeout(() => openExplain(d.v), had ? 320 : 0); },
  explainCat: d => { closeAllSheets(); UI.month = curMonth(); UI.txCat = d.v; UI.txFilter = 'all'; setTab('tx'); },
  nwInc2: () => { closeAllSheets(); UI.incRange = 'month'; go('incomes'); }
});
// ================= Phân tích chi theo thời gian =================
UI.repMode = 'month';
UI.an = { unit: 'month', anchor: null, from: '', to: '', dim: 'cat', consume: false, gran: 'auto', cmp: 'prev', cmpFrom: '', cmpTo: '', sort: 'amt' };
const AN_UNITS = { day: 'Ngày', week: 'Tuần', month: 'Tháng', quarter: 'Quý', year: 'Năm', custom: 'Tùy chọn' };
const AN_DIMS = { cat: 'Danh mục', jar: 'Lọ JARS', group: '50/30/20', wallet: 'Ví' };
const AN_GRANS = { auto: 'Tự động', day: 'Ngày', week: 'Tuần', month: 'Tháng', quarter: 'Quý', year: 'Năm' };
const AN_CMPS = { prev: 'Kỳ trước', yoy: 'Cùng kỳ năm trước', custom: 'Tự chọn' };
const AN_PALETTE = ['#4f46e5', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ef4444', '#84cc16', '#f97316', '#3b82f6'];

// ---------- Khoảng thời gian ----------
function mondayOf(s) { const d = parseD(s), w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return dstr(d); }
function quarterOf(s) { return Math.floor((+s.slice(5, 7) - 1) / 3); }
function unitRange(unit, anchor) {
  const y = +anchor.slice(0, 4);
  if (unit === 'day') return [anchor, anchor];
  if (unit === 'week') { const m = mondayOf(anchor); return [m, addDays(m, 6)]; }
  if (unit === 'month') { const mk = anchor.slice(0, 7); return [mk + '-01', mk + '-' + pad2(daysInMonth(mk))]; }
  if (unit === 'quarter') { const q = quarterOf(anchor), m1 = `${y}-${pad2(q * 3 + 1)}`, m3 = `${y}-${pad2(q * 3 + 3)}`; return [m1 + '-01', m3 + '-' + pad2(daysInMonth(m3))]; }
  return [`${y}-01-01`, `${y}-12-31`];
}
function shiftAnchor(unit, anchor, n) {
  if (unit === 'day') return addDays(anchor, n);
  if (unit === 'week') return addDays(anchor, 7 * n);
  if (unit === 'month') return addMonth(anchor.slice(0, 7), n) + '-01';
  if (unit === 'quarter') return addMonth(anchor.slice(0, 7), 3 * n) + '-01';
  return (+anchor.slice(0, 4) + n) + '-01-01';
}
function anRange() {
  const a = UI.an;
  if (a.unit === 'custom') { const f = a.from || addDays(today(), -29), t = a.to || today(); return f <= t ? [f, t] : [t, f]; }
  return unitRange(a.unit, a.anchor || today());
}
function rangeLabel(f, t) {
  const a = UI.an;
  if (a.unit === 'day' && a.unit !== 'custom' && f === t) return dateLabel(f);
  if (a.unit === 'month') return monthLabel(f.slice(0, 7));
  if (a.unit === 'quarter') return `Quý ${quarterOf(f) + 1}/${f.slice(0, 4)}`;
  if (a.unit === 'year') return `Năm ${f.slice(0, 4)}`;
  return `${dshort(f)} – ${dshort(t)}`;
}
const nDays = (f, t) => daysBetween(f, t) + 1;
// Kỳ so sánh. Nếu kỳ hiện tại chưa kết thúc → so sánh cùng số ngày đã qua.
function cmpRange(f, t) {
  const a = UI.an, effT = t > today() && f <= today() ? today() : t, len = nDays(f, effT);
  let cf, ce;
  if (a.cmp === 'custom' && a.cmpFrom && a.cmpTo) { cf = a.cmpFrom <= a.cmpTo ? a.cmpFrom : a.cmpTo; ce = a.cmpFrom <= a.cmpTo ? a.cmpTo : a.cmpFrom; return { f: cf, t: ce, partial: false, effT }; }
  const cal = ['month', 'quarter', 'year'].includes(a.unit); // kỳ theo lịch → so với nguyên kỳ lịch tương ứng
  if (a.cmp === 'yoy') { cf = (+f.slice(0, 4) - 1) + f.slice(4); if (cf.endsWith('02-29')) cf = cf.slice(0, 8) + '28'; ce = cal ? unitRange(a.unit, cf)[1] : addDays(cf, nDays(f, t) - 1); }
  else if (cal) [cf, ce] = unitRange(a.unit, shiftAnchor(a.unit, f, -1));
  else { cf = addDays(f, -nDays(f, t)); ce = addDays(cf, nDays(f, t) - 1); }
  const partial = effT !== t, pt = addDays(cf, len - 1);
  return { f: cf, t: partial && pt < ce ? pt : ce, partial, effT };
}

// ---------- Tổng hợp (1 lượt duyệt dữ liệu) ----------
function anKeyFn(dim) {
  if (dim === 'wallet') return t => t.walletId;
  if (dim === 'jar') return t => cat(t.categoryId).jar || 'NEC';
  if (dim === 'group') return t => cat(t.categoryId).group || 'wants';
  return t => t.categoryId;
}
function anMeta(dim, k) {
  if (dim === 'wallet') { const w = wal(k); return { name: w.name, icon: w.icon, color: w.color }; }
  if (dim === 'jar') { const j = JARS[k] || { name: k, icon: '❔', color: '#94a3b8' }; return j; }
  if (dim === 'group') { const g = GROUPS[k] || { name: k, icon: '❔', color: '#94a3b8' }; return g; }
  const c = cat(k); return { name: c.name, icon: c.icon, color: c.color };
}
function anTx(f, t) {
  const consume = UI.an.consume, out = [];
  if (t > today()) t = today(); // khoản ghi trước chưa tính là đã chi
  for (const x of S.transactions) {
    if (x.type !== 'expense' || x.date < f || x.date > t || !isReport(x)) continue;
    if (consume && cat(x.categoryId).group === 'savings') continue;
    out.push(x);
  }
  return out;
}
function anGroup(txs, dim) {
  const kf = anKeyFn(dim), m = new Map();
  for (const x of txs) { const k = kf(x); const g = m.get(k) || { k, v: 0, n: 0 }; g.v += x.amount; g.n++; m.set(k, g); }
  return m;
}
function anGran(f, t) {
  let g = UI.an.gran; const n = nDays(f, t);
  if (g === 'auto') g = n <= 31 ? 'day' : n <= 124 ? 'week' : n <= 731 ? 'month' : 'quarter';
  const est = { day: n, week: n / 7, month: n / 30, quarter: n / 91, year: n / 365 }[g];
  if (est > 120) g = n / 30 <= 120 ? 'month' : 'quarter';
  return g;
}
function bucketKey(g, s) {
  if (g === 'day') return s; if (g === 'week') return mondayOf(s); if (g === 'month') return s.slice(0, 7);
  if (g === 'quarter') return s.slice(0, 4) + '-Q' + (quarterOf(s) + 1); return s.slice(0, 4);
}
function bucketList(g, f, t) {
  const out = []; let d = f, guard = 0;
  while (d <= t && guard++ < 1000) {
    const k = bucketKey(g, d); if (out[out.length - 1] !== k) out.push(k);
    d = g === 'day' ? addDays(d, 1) : g === 'week' ? addDays(mondayOf(d), 7) : g === 'month' ? addMonth(d.slice(0, 7), 1) + '-01' : g === 'quarter' ? addMonth(unitRange('quarter', d)[0].slice(0, 7), 3) + '-01' : (+d.slice(0, 4) + 1) + '-01-01';
  }
  return out;
}
function bucketLabel(g, k) {
  if (g === 'day') return +k.slice(8) + '/' + +k.slice(5, 7);
  if (g === 'week') return +k.slice(8) + '/' + +k.slice(5, 7);
  if (g === 'month') return 'T' + +k.slice(5) + (k.slice(5) === '01' ? '/' + k.slice(2, 4) : '');
  if (g === 'quarter') return k.slice(5) + '/' + k.slice(2, 4); return k;
}
function bucketRange(g, k) {
  if (g === 'day') return [k, k]; if (g === 'week') return [k, addDays(k, 6)];
  if (g === 'month') return [k + '-01', k + '-' + pad2(daysInMonth(k))];
  if (g === 'quarter') { const q = +k.slice(6) - 1; return unitRange('quarter', `${k.slice(0, 4)}-${pad2(q * 3 + 1)}-01`); }
  return [k + '-01-01', k + '-12-31'];
}
function analyze() {
  const [f, t] = anRange(), dim = UI.an.dim, txs = anTx(f, t), total = sum(txs, x => x.amount);
  const groups = [...anGroup(txs, dim).values()].sort((a, b) => b.v - a.v);
  const c = cmpRange(f, t), effT = c.effT;
  const txA = c.partial ? txs.filter(x => x.date <= effT) : txs, totA = c.partial ? sum(txA, x => x.amount) : total;
  const txB = anTx(c.f, c.t), totB = sum(txB, x => x.amount), gA = anGroup(txA, dim), gB = anGroup(txB, dim);
  const g = anGran(f, t), buckets = bucketList(g, f, t), kf = anKeyFn(dim);
  const top = groups.slice(0, 6).map(x => x.k), series = new Map(buckets.map(b => [b, { tot: 0, parts: {} }]));
  for (const x of txs) { const s = series.get(bucketKey(g, x.date)); if (!s) continue; s.tot += x.amount; const k = top.includes(kf(x)) ? kf(x) : '_other'; s.parts[k] = (s.parts[k] || 0) + x.amount; }
  // đường so sánh: dồn kỳ B theo cùng số thứ tự mốc
  const bB = bucketList(g, c.f, c.t), sB = new Map(bB.map(b => [b, 0]));
  for (const x of txB) { const k = bucketKey(g, x.date); if (sB.has(k)) sB.set(k, sB.get(k) + x.amount); }
  const days = nDays(f, effT < f ? f : effT);
  return { f, t, dim, txs, total, groups, cmp: c, totA, totB, gA, gB, g, buckets, series, top, cmpLine: bB.map(b => sB.get(b)), days, txB };
}
const pctChg = (a, b) => b ? (a - b) / b * 100 : null;
function chgBadge(a, b) {
  const p = pctChg(a, b); if (p == null) return a ? '<span class="badge">mới</span>' : '';
  return `<span class="badge ${p > 0 ? 'red' : 'green'}">${p > 0 ? '▲' : '▼'} ${Math.abs(p).toFixed(p && Math.abs(p) < 10 ? 1 : 0)}%</span>`;
}
function anColor(R, k, i) { const m = anMeta(R.dim, k); return R.dim === 'cat' || R.dim === 'wallet' ? (m.color || AN_PALETTE[i % 10]) : m.color; }

// ---------- Biểu đồ ----------
function anStackChart(R) {
  const W = 340, H = 180, pb = 22, pt = 12, n = R.buckets.length;
  const max = Math.max(1, ...R.buckets.map(b => R.series.get(b).tot), ...R.cmpLine);
  const gw = W / n, bw = Math.max(2, Math.min(22, gw * .7)); let g = '';
  for (let i = 1; i <= 3; i++) { const y = pt + (H - pb - pt) * (1 - i / 3); g += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="2" y="${y - 3}" font-size="9" fill="var(--muted)">${short(max * i / 3)}</text>`; }
  const keys = [...R.top, '_other'], step = Math.ceil(n / 8);
  R.buckets.forEach((b, i) => {
    const s = R.series.get(b), x = gw * i + gw / 2 - bw / 2; let y = H - pb;
    keys.forEach((k, ki) => { const v = s.parts[k]; if (!v) return; const h = (H - pb - pt) * v / max; y -= h; g += `<rect x="${x}" y="${y}" width="${bw}" height="${Math.max(h, 1)}" fill="${k === '_other' ? '#94a3b8' : anColor(R, k, ki)}"/>`; });
    g += `<rect data-a="anBucket" data-v="${b}" x="${gw * i}" y="${pt}" width="${gw}" height="${H - pt}" fill="transparent"/>`;
    if (i % step === 0) g += `<text x="${x + bw / 2}" y="${H - 6}" font-size="9.5" text-anchor="middle" fill="var(--muted)">${bucketLabel(R.g, b)}</text>`;
  });
  const pts = R.cmpLine.slice(0, n).map((v, i) => `${(gw * i + gw / 2).toFixed(1)},${(pt + (H - pb - pt) * (1 - v / max)).toFixed(1)}`);
  if (pts.length > 1 && R.totB) g += `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--text)" stroke-width="1.8" stroke-dasharray="4 4" opacity=".55" pointer-events="none"/>`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>`;
}
function anDonut(R) {
  if (!R.total) return emptyBox('📭', 'Không có khoản chi nào trong kỳ.');
  const segs = R.groups.map((x, i) => ({ v: x.v, color: anColor(R, x.k, i) }));
  return `<div class="donut-wrap" style="width:180px">${donut(segs, 180, 26)}<div class="donut-c"><div><span class="muted small">Tổng chi</span><b>${short(R.total)}</b></div></div></div>
    <div class="legend">${R.groups.map((x, i) => { const m = anMeta(R.dim, x.k); return `<button class="lg" data-a="anItem" data-v="${esc(x.k)}"><span class="dot" style="background:${anColor(R, x.k, i)}"></span><span class="n">${m.icon || ''} ${esc(m.name)}</span><span class="p">${(x.v / R.total * 100).toFixed(1)}%</span><span class="v">${money(x.v)}</span></button>`; }).join('')}</div>`;
}
function anCompareBars(R) {
  const keys = new Set([...R.gA.keys(), ...R.gB.keys()]);
  const rows = [...keys].map(k => ({ k, a: R.gA.get(k)?.v || 0, b: R.gB.get(k)?.v || 0 })).sort((x, y) => Math.abs(y.a - y.b) - Math.abs(x.a - x.b));
  const max = Math.max(1, ...rows.map(r => Math.max(r.a, r.b)));
  return rows.slice(0, 12).map(r => { const m = anMeta(R.dim, r.k), d = r.a - r.b; return `<button class="bud" style="display:block;width:100%;text-align:left;color:inherit" data-a="anItem" data-v="${esc(r.k)}">
    <div class="top">${m.icon || ''} ${esc(m.name)}<span class="amt ${d > 0 ? 'exp' : 'inc'}">${d > 0 ? '+' : d < 0 ? '−' : ''}${short(Math.abs(d))}</span></div>
    <div class="prog" style="height:7px;margin:4px 0 2px"><i style="width:${r.a / max * 100}%"></i></div><div class="prog" style="height:7px;margin:2px 0"><i style="width:${r.b / max * 100}%;background:#94a3b8"></i></div>
    <div class="bot"><span>Kỳ này ${short(r.a)}</span><span>So sánh ${short(r.b)}</span></div></button>`; }).join('');
}

// ---------- Màn hình ----------
function viewAnalytics() {
  const a = UI.an; if (!a.anchor) a.anchor = today();
  const R = analyze(); UI._an = R;
  const chip = (act, v, l, on) => `<button class="chip ${on ? 'on' : ''}" data-a="${act}" data-v="${v}">${l}</button>`;
  let h = `<div class="chips">${Object.entries(AN_UNITS).map(([k, l]) => chip('anUnit', k, l, a.unit === k)).join('')}</div>`;
  if (a.unit === 'custom') h += `<div class="field">${frow('Từ ngày', `<input type="date" data-change="anField" data-k="from" value="${R.f}">`)}${frow('Đến ngày', `<input type="date" data-change="anField" data-k="to" value="${R.t}">`)}</div>`;
  else h += `<div class="monthbar"><button data-a="anShift" data-v="-1">‹</button><span class="m">${rangeLabel(R.f, R.t)}</span><button data-a="anShift" data-v="1" ${R.t >= today() ? 'style="opacity:.3"' : ''}>›</button></div>`;
  h += `<div class="seg">${Object.entries(AN_DIMS).map(([k, l]) => `<button class="${a.dim === k ? 'on' : ''}" data-a="anDim" data-v="${k}">${l}</button>`).join('')}</div>`;
  h += `<div class="list"><div class="item">${icBox(ico('🛒'), '#ec4899')}<span class="mid"><div class="t">Chỉ chi tiêu dùng</div><div class="s">Bỏ Tiết kiệm & Đầu tư khỏi phân tích</div></span><label class="switch"><input type="checkbox" data-change="anField" data-k="consume" ${a.consume ? 'checked' : ''}><span></span></label></div></div>`;
  // KPI
  const big = R.txs.reduce((m, x) => x.amount > (m?.amount || 0) ? x : m, null);
  h += `<div class="hero" style="background:linear-gradient(135deg,#0f172a,#4f46e5 60%,#db2777)"><div class="lbl">Tổng chi · ${rangeLabel(R.f, R.t)}</div><div class="big">${money(R.total)}</div>
    <div class="row"><div class="pill"><div class="lbl">Số khoản</div><div class="v">${R.txs.length}</div></div><div class="pill"><div class="lbl">TB/ngày</div><div class="v">${short(R.totA / R.days)}</div></div><div class="pill"><div class="lbl">Lớn nhất</div><div class="v">${big ? short(big.amount) : '—'}</div></div></div>
    <div class="lbl" style="margin-top:10px">So với ${AN_CMPS[a.cmp].toLowerCase()} (${dshort(R.cmp.f)} – ${dshort(R.cmp.t)}${R.cmp.partial ? ', cùng số ngày' : ''}): <b>${short(R.totB)}</b> ${chgBadge(R.totA, R.totB)}</div></div>`;
  // Biến động
  h += `<div class="card"><h3>📈 Biến động chi theo thời gian</h3><div class="chips" style="margin-bottom:6px">${Object.entries(AN_GRANS).map(([k, l]) => chip('anGran', k, l + (k === 'auto' && a.gran === 'auto' ? ' (' + AN_GRANS[R.g].toLowerCase() + ')' : ''), a.gran === k)).join('')}</div>
    ${R.total || R.totB ? anStackChart(R) : emptyBox('📭', 'Chưa có dữ liệu.')}
    <div class="legend" style="grid-template-columns:1fr 1fr">${R.top.map((k, i) => `<div class="lg"><span class="dot" style="background:${anColor(R, k, i)}"></span><span class="n">${esc(anMeta(R.dim, k).name)}</span></div>`).join('')}${R.groups.length > R.top.length ? '<div class="lg"><span class="dot" style="background:#94a3b8"></span>Khác</div>' : ''}<div class="lg"><span class="dot" style="background:transparent;border:1.5px dashed var(--muted)"></span>Kỳ so sánh</div></div>
    <p class="note" style="padding:6px 0 0">Chạm vào một cột để xem các khoản chi trong mốc đó.</p></div>`;
  // Cơ cấu
  h += `<div class="card"><h3>🍩 Cơ cấu & tỷ trọng</h3>${anDonut(R)}</div>`;
  // So sánh
  h += `<div class="card"><h3>⚖️ So sánh kỳ</h3><div class="chips">${Object.entries(AN_CMPS).map(([k, l]) => chip('anCmp', k, l, a.cmp === k)).join('')}</div>
    ${a.cmp === 'custom' ? `<div class="field">${frow('Từ ngày', `<input type="date" data-change="anField" data-k="cmpFrom" value="${a.cmpFrom || R.cmp.f}">`)}${frow('Đến ngày', `<input type="date" data-change="anField" data-k="cmpTo" value="${a.cmpTo || R.cmp.t}">`)}</div>` : ''}
    <div class="grid2" style="margin:6px 0 10px"><div><div class="muted small">Kỳ này${R.cmp.partial ? ' (đến hôm nay)' : ''}</div><b>${money(R.totA)}</b></div><div style="text-align:right"><div class="muted small">${dshort(R.cmp.f)} – ${dshort(R.cmp.t)}</div><b>${money(R.totB)}</b></div></div>
    ${R.totA || R.totB ? anCompareBars(R) : ''}</div>`;
  // Bảng
  h += `<div class="card" style="padding:12px"><h3>📋 Bảng thống kê</h3><div style="overflow-x:auto"><table class="antable"><thead><tr><th>Hạng mục</th><th>Số tiền</th><th>%</th><th>Số khoản</th><th>So sánh</th></tr></thead><tbody>
    ${R.groups.map(x => { const m = anMeta(R.dim, x.k), b = R.gB.get(x.k)?.v || 0, aV = R.gA.get(x.k)?.v || 0; return `<tr data-a="anItem" data-v="${esc(x.k)}"><td>${m.icon || ''} ${esc(m.name)}</td><td class="num">${fmtN(x.v)}</td><td class="num">${(x.v / R.total * 100).toFixed(1)}</td><td class="num">${x.n}</td><td class="num">${chgBadge(aV, b)}</td></tr>`; }).join('')}
    <tr class="tot"><td>Tổng cộng</td><td class="num">${fmtN(R.total)}</td><td class="num">100</td><td class="num">${R.txs.length}</td><td class="num">${chgBadge(R.totA, R.totB)}</td></tr></tbody></table></div></div>`;
  h += `<div class="grid2"><button class="btn sec sm" data-a="anExcel">${ico('📊')} Xuất Excel</button><button class="btn sec sm" data-a="anPdf">${ico('📄')} Xuất PDF</button></div>`;
  h += `<p class="note">Chỉ tính chi thật (như Sổ thu chi & Báo cáo): không gồm chuyển ví, vay/cho vay, trả nợ, điều chỉnh số dư.${a.consume ? ' Đang loại Tiết kiệm & Đầu tư.' : ''} Đơn vị bảng: ₫.</p>`;
  return h;
}

// ---------- Chi tiết ----------
function openAnDetail(title, txs, opt = {}) {
  openSheet(s => {
    const R = UI._an, tot = sum(txs, x => x.amount), shown = [...txs].sort(sortTx).slice(0, s.n);
    let h = shHead(title, null, '', 'Đóng');
    h += `<div class="card"><div class="stat"><span>Tổng chi</span><b class="exp">${money(tot)}</b></div>${opt.share != null ? `<div class="stat"><span>Tỷ trọng trong tổng</span><b>${opt.share.toFixed(1)}%</b></div>` : ''}
      <div class="stat"><span>Số khoản</span><b>${txs.length}</b></div><div class="stat"><span>TB/khoản</span><b>${money(txs.length ? tot / txs.length : 0)}</b></div>${opt.cmp != null ? `<div class="stat"><span>Kỳ so sánh</span><b>${money(opt.cmp)} ${chgBadge(opt.cmpA, opt.cmp)}</b></div>` : ''}</div>`;
    if (opt.trend && R) { const g = R.g; const m = new Map(R.buckets.map(b => [b, 0])); txs.forEach(x => { const k = bucketKey(g, x.date); if (m.has(k)) m.set(k, m.get(k) + x.amount); }); const step = Math.ceil(R.buckets.length / 8); h += `<div class="card"><h3>📈 Diễn biến</h3>${barChart(R.buckets.map((b, i) => ({ label: i % step === 0 ? bucketLabel(g, b) : '', b: m.get(b) })), { single: true, h: 120 })}</div>`; }
    if (opt.sub) h += `<div class="card"><h3>🧩 Cấu thành</h3>${opt.sub}</div>`;
    h += `<div class="sec-t">Các khoản chi (${txs.length})</div><div class="list">${shown.map(x => txItem(x, true)).join('') || '<div class="item muted">Không có khoản nào</div>'}</div>`;
    if (txs.length > s.n) h += `<button class="btn sec sm" data-a="anMore">Xem thêm ${Math.min(100, txs.length - s.n)} khoản</button>`;
    return h;
  }, { n: 100 });
}
function subBreakdown(txs, dim) {
  const g = [...anGroup(txs, dim).values()].sort((a, b) => b.v - a.v), tot = sum(g, x => x.v);
  return g.map(x => { const m = anMeta(dim, x.k); return `<div class="stat"><span>${m.icon || ''} ${esc(m.name)} <span class="muted small">${(x.v / tot * 100).toFixed(0)}%</span></span><b>${money(x.v)}</b></div>`; }).join('');
}

// ---------- Xuất Excel / PDF ----------
function anExportExcel() {
  const R = UI._an || analyze(), dimName = AN_DIMS[R.dim];
  const s1 = { name: 'Tổng hợp', widths: [34, 22], rows: [['Chỉ tiêu', 'Giá trị'], ['Kỳ báo cáo', `${dshort(R.f)} – ${dshort(R.t)}`], ['Phân theo', dimName], ['Chỉ chi tiêu dùng', UI.an.consume ? 'Có' : 'Không'],
    ['Tổng chi (VND)', R.total], ['Số khoản chi', R.txs.length], ['Chi TB/ngày (VND)', Math.round(R.totA / R.days)], [`Kỳ so sánh (${AN_CMPS[UI.an.cmp]})`, `${dshort(R.cmp.f)} – ${dshort(R.cmp.t)}`],
    ['Tổng chi kỳ so sánh (VND)', R.totB], ['Thay đổi (%)', R.totB ? +(pctChg(R.totA, R.totB)).toFixed(1) : '']] };
  const s2 = { name: 'Theo hạng mục', widths: [28, 18, 10, 10, 18, 12], rows: [[dimName, 'Số tiền (VND)', 'Tỷ trọng %', 'Số khoản', 'Kỳ so sánh (VND)', 'Thay đổi %']] };
  R.groups.forEach(x => { const b = R.gB.get(x.k)?.v || 0, a = R.gA.get(x.k)?.v || 0; s2.rows.push([anMeta(R.dim, x.k).name, x.v, +(x.v / R.total * 100).toFixed(2), x.n, b, b ? +(pctChg(a, b)).toFixed(1) : '']); });
  s2.rows.push(['Tổng cộng', R.total, 100, R.txs.length, R.totB, R.totB ? +(pctChg(R.totA, R.totB)).toFixed(1) : '']);
  const all = R.groups.map(x => x.k), kf = anKeyFn(R.dim), piv = new Map(R.buckets.map(b => [b, {}]));
  R.txs.forEach(x => { const p = piv.get(bucketKey(R.g, x.date)); if (p) p[kf(x)] = (p[kf(x)] || 0) + x.amount; });
  const s3 = { name: 'Theo thời gian', widths: [14, ...all.map(() => 14), 16], rows: [[`Mốc (${AN_GRANS[R.g]})`, ...all.map(k => anMeta(R.dim, k).name), 'Tổng']] };
  R.buckets.forEach(b => { const p = piv.get(b); s3.rows.push([bucketLabel(R.g, b) + (R.g === 'day' || R.g === 'week' ? '/' + b.slice(0, 4) : ''), ...all.map(k => p[k] || 0), sum(all, k => p[k] || 0)]); });
  const s4 = { name: 'Chi tiết giao dịch', widths: [12, 16, 24, 18, 36], rows: [['Ngày', 'Số tiền (VND)', 'Danh mục', 'Ví', 'Ghi chú']] };
  [...R.txs].sort((a, b) => a.date < b.date ? -1 : 1).forEach(x => s4.rows.push([{ date: x.date }, x.amount, cat(x.categoryId).name, wal(x.walletId).name, x.note || '']));
  shareFile(buildXlsx([s1, s2, s3, s4]), `PhanTichChi_${R.f.replace(/-/g, '')}-${R.t.replace(/-/g, '')}.xlsx`, 'Phân tích chi');
}
function anPrint() {
  const R = UI._an || analyze();
  let el = document.getElementById('print'); if (!el) { el = document.createElement('div'); el.id = 'print'; document.body.appendChild(el); }
  const big = [...R.txs].sort((a, b) => b.amount - a.amount).slice(0, 15);
  el.innerHTML = `<h1>Báo cáo phân tích chi tiêu</h1><div class="pm">Kỳ: <b>${rangeLabel(R.f, R.t)}</b> (${dshort(R.f)} – ${dshort(R.t)}) · Phân theo: ${AN_DIMS[R.dim]}${UI.an.consume ? ' · Chỉ chi tiêu dùng' : ''} · Lập ngày ${dshort(today())}</div>
    <div class="pk"><div><span>Tổng chi</span><b>${moneyText(R.total)}</b></div><div><span>Số khoản</span><b>${R.txs.length}</b></div><div><span>TB/ngày</span><b>${moneyText(R.totA / R.days)}</b></div><div><span>Kỳ so sánh (${dshort(R.cmp.f)} – ${dshort(R.cmp.t)})</span><b>${moneyText(R.totB)} ${R.totB ? '(' + (pctChg(R.totA, R.totB) > 0 ? '+' : '') + pctChg(R.totA, R.totB).toFixed(1) + '%)' : ''}</b></div></div>
    <div class="pc"><div><h2>Biến động theo thời gian (${AN_GRANS[R.g].toLowerCase()})</h2>${anStackChart(R)}</div><div><h2>Cơ cấu chi</h2><div style="width:170px;margin:auto">${donut(R.groups.map((x, i) => ({ v: x.v, color: anColor(R, x.k, i) })), 170, 26)}</div></div></div>
    <h2>Bảng thống kê theo ${AN_DIMS[R.dim].toLowerCase()}</h2><table><thead><tr><th></th><th>Hạng mục</th><th>Số tiền (₫)</th><th>Tỷ trọng</th><th>Số khoản</th><th>Kỳ so sánh (₫)</th><th>Thay đổi</th></tr></thead><tbody>
    ${R.groups.map((x, i) => { const b = R.gB.get(x.k)?.v || 0, a = R.gA.get(x.k)?.v || 0, p = pctChg(a, b); return `<tr><td><i style="background:${anColor(R, x.k, i)}"></i></td><td>${esc(anMeta(R.dim, x.k).name)}</td><td class="n">${fmtN(x.v)}</td><td class="n">${(x.v / R.total * 100).toFixed(1)}%</td><td class="n">${x.n}</td><td class="n">${fmtN(b)}</td><td class="n">${p == null ? '—' : (p > 0 ? '+' : '') + p.toFixed(1) + '%'}</td></tr>`; }).join('')}
    <tr class="t"><td></td><td>Tổng cộng</td><td class="n">${fmtN(R.total)}</td><td class="n">100%</td><td class="n">${R.txs.length}</td><td class="n">${fmtN(R.totB)}</td><td class="n">${R.totB ? ((pctChg(R.totA, R.totB) > 0 ? '+' : '') + pctChg(R.totA, R.totB).toFixed(1) + '%') : '—'}</td></tr></tbody></table>
    <h2>15 khoản chi lớn nhất</h2><table><thead><tr><th>Ngày</th><th>Danh mục</th><th>Ví</th><th>Ghi chú</th><th>Số tiền (₫)</th></tr></thead><tbody>${big.map(x => `<tr><td>${dshort(x.date)}</td><td>${esc(cat(x.categoryId).name)}</td><td>${esc(wal(x.walletId).name)}</td><td>${esc(x.note || '')}</td><td class="n">${fmtN(x.amount)}</td></tr>`).join('')}</tbody></table>
    <div class="pf">Ví Thông Minh · Chỉ tính chi thật (không gồm chuyển ví, vay/nợ, điều chỉnh số dư)${R.cmp.partial ? ' · Kỳ so sánh lấy cùng số ngày vì kỳ hiện tại chưa kết thúc' : ''}</div>`;
  setTimeout(() => { try { window.print(); } catch (e) { toast('Thiết bị không hỗ trợ In'); } }, 120);
}

Object.assign(A, {
  repMode: d => { UI.repMode = d.v; render(); },
  anUnit: d => { UI.an.unit = d.v; UI.an.anchor = today(); UI.an.gran = 'auto'; render(); },
  anShift: d => { const a = UI.an, n = shiftAnchor(a.unit, a.anchor || today(), +d.v); if (+d.v > 0 && unitRange(a.unit, n)[0] > today()) return; a.anchor = n; render(); },
  anDim: d => { UI.an.dim = d.v; render(); },
  anGran: d => { UI.an.gran = d.v; render(); },
  anCmp: d => { UI.an.cmp = d.v; render(); },
  anItem: d => {
    const R = UI._an; if (!R) return; const kf = anKeyFn(R.dim), k = d.v, txs = R.txs.filter(x => kf(x) === k), m = anMeta(R.dim, k);
    const a = R.gA.get(k)?.v || 0, b = R.gB.get(k)?.v || 0;
    openAnDetail(`${m.icon || ''} ${esc(m.name)}`, txs, { share: R.total ? sum(txs, x => x.amount) / R.total * 100 : 0, cmp: b, cmpA: a, trend: true, sub: R.dim !== 'cat' ? subBreakdown(txs, 'cat') : '' });
  },
  anBucket: d => {
    const R = UI._an; if (!R) return; const [f, t] = bucketRange(R.g, d.v), txs = R.txs.filter(x => x.date >= f && x.date <= t);
    openAnDetail(f === t ? dateLabel(f) : `${dshort(f)} – ${dshort(t)}`, txs, { share: R.total ? sum(txs, x => x.amount) / R.total * 100 : 0, sub: subBreakdown(txs, R.dim) });
  },
  anMore: () => { F().n += 100; rerenderSheet(); },
  anExcel: () => anExportExcel(),
  anPdf: () => anPrint()
});
C.anField = el => { const k = el.dataset.k; UI.an[k] = el.type === 'checkbox' ? el.checked : el.value; render(); };
// ================= Tiền để dành (tiết kiệm, đầu tư, góp mục tiêu) =================
const savedList = () => Object.entries(savedMap()).filter(([, v]) => v).map(([k, v]) => ({ k, v, ...savedMeta(k) })).sort((a, b) => b.v - a.v);
function openSaved(src) {
  const first = savedList().find(x => x.v > 0);
  openSheet(s => {
    const list = savedList(), can = list.filter(x => x.v > 0), cur = can.find(x => x.k === s.src);
    let h = shHead('Tiền để dành', null, '', 'Đóng');
    h += `<div class="card"><div class="muted small">Tổng đang để dành</div><b style="font-size:22px">${money(savedTotal())}</b></div>`;
    h += `<div class="list">${list.map(x => `<div class="item">${icBox(x.icon, x.color)}<span class="mid"><div class="t">${esc(x.name)}</div></span><span class="r">${money(x.v)}</span></div>`).join('') || '<div class="item muted">Chưa có khoản nào</div>'}</div>`;
    if (!can.length) return h;
    h += `<div class="sec-t">Rút từ khoản</div><div class="walletpick">${can.map(x => `<button class="wp ${s.src === x.k ? 'on' : ''}" data-a="savedSrc" data-v="${x.k}">${x.icon} ${esc(x.name)}<div class="s">${moneyText(x.v)}</div></button>`).join('')}</div>
      <div class="amount-box income"><div class="lbl">Số tiền rút (₫)</div><input id="amt" data-f="amount" data-money inputmode="numeric" placeholder="0" value="${fmtInput(s.amount)}"></div>
      <div class="sec-t">Tiền về ví</div>${walletPick('walletId', s.walletId, { none: true })}
      <div class="field">${frow('Ngày', `<input type="date" data-f="date" value="${s.date}">`)}</div>
      <button class="btn" data-a="savedOut" ${cur ? '' : 'disabled'}>${ico('↩️')} Rút tiền để dành</button>
      <p class="note">Rút về ví không tính là thu nhập. Khi tiêu số tiền đó, bạn ghi khoản chi như bình thường.<br>Chọn <b>Không ghi ví</b> để giảm số để dành khi đầu tư bị lỗ, hoặc khi khoản này đã được theo dõi ở một ví Sổ tiết kiệm / Đầu tư riêng (tránh tính 2 lần).</p>`;
    return h;
  }, { src: src || first?.k, amount: 0, walletId: defaultWallet(), date: today() });
}
Object.assign(A, {
  openSaved: d => openSaved(d.v),
  savedSrc: d => { F().src = d.v; rerenderSheet(); },
  savedOut: async () => {
    const s = F(), left = savedMap()[s.src] || 0, m = savedMeta(s.src || 'c:');
    if (!(s.amount > 0)) return toast('Nhập số tiền rút');
    if (s.amount > left) return toast(`"${m.name}" chỉ còn ${moneyText(left)}`);
    if (!confirm(`Rút ${moneyText(s.amount)} từ "${m.name}" ${s.walletId ? 'về ví ' + wal(s.walletId).name : '(không ghi ví)'}?`)) return;
    const goalId = s.src[0] === 'g' ? s.src.slice(2) : null, g = goalId && S.goals.find(x => x.id === goalId);
    const tx = { id: uid(), type: 'income', amount: s.amount, walletId: s.walletId || null, categoryId: 'c_save_in', srcCat: goalId ? 'c_saving' : s.src.slice(2), goalId, date: s.date || today(), note: 'Rút: ' + m.name, createdAt: Date.now() };
    await save('transactions', tx);
    if (g) { g.contributions = g.contributions || []; g.contributions.push({ id: uid(), date: tx.date, amount: -tx.amount, walletId: tx.walletId, txId: tx.id }); await save('goals', g); }
    s.amount = 0; if (!savedMap()[s.src]) s.src = savedList().find(x => x.v > 0)?.k;
    rerenderSheet(); render(); toast('✅ Đã rút tiền để dành');
  }
});
// ================= Hoàn tác sau khi xoá =================
UI.lastDel = null;
async function withUndo(label, fn) {
  const before = {}; for (const s of DATA_STORES) before[s] = new Map(S[s].map(o => [o.id, JSON.stringify(o)]));
  await fn();
  // chỉ nhớ các mục bị xoá hoặc bị đổi theo; khoản ghi thêm sau đó không bị ảnh hưởng khi hoàn tác
  const old = [];
  for (const s of DATA_STORES) { const now = new Map(S[s].map(o => [o.id, o])); for (const [id, j] of before[s]) if (!now.has(id) || JSON.stringify(now.get(id)) !== j) old.push([s, j]); }
  if (!old.length) return; // người dùng bấm Huỷ
  UI.lastDel = old; toast(label, 6000, { a: 'undoDel', label: 'Hoàn tác' });
}
A.undoDel = async () => {
  const old = UI.lastDel; if (!old) return; UI.lastDel = null;
  for (const [s, j] of old) await save(s, JSON.parse(j));
  if (SH.length) rerenderSheet(); render(); toast('↩️ Đã hoàn tác');
};
for (const [k, label] of Object.entries({ delTx: '🗑️ Đã xoá giao dịch', delGoal: '🗑️ Đã xoá mục tiêu', delContrib: '🗑️ Đã xoá lần góp', delRec: '🗑️ Đã xoá lịch định kỳ', delDebt: '🗑️ Đã xoá khoản vay nợ', delPayment: '🗑️ Đã xoá lần thanh toán', delInc: '🗑️ Đã xoá khoản dự kiến', delWallet: '🗑️ Đã xoá ví' })) {
  const run = A[k]; A[k] = d => withUndo(label, () => run(d));
}
// ================= Trang chủ: gộp nhắc nhở, tuỳ chỉnh thẻ =================
const HOME_CARDS = { say: ['✍️', 'Ghi nhanh bằng một câu'], quick: ['🔗', 'Lối tắt'], budget: ['🎯', 'Ngân sách'], recent: ['🧾', 'Giao dịch gần đây'], week: ['📉', 'Chi tiêu 7 ngày'], wallets: ['👛', 'Ví của tôi'], goals: ['🏆', 'Mục tiêu tiết kiệm'], debts: ['🤝', 'Vay nợ'], income: ['📥', 'Expected Income'] };
function homeLayout() {
  const h = S.settings.home || {}, ids = Object.keys(HOME_CARDS), order = (h.order || []).filter(id => HOME_CARDS[id]), hidden = h.hidden || [];
  return [...order, ...ids.filter(id => !order.includes(id))].map(id => ({ id, on: !hidden.includes(id) }));
}
async function setHome(lay) { S.settings.home = { order: lay.map(c => c.id), hidden: lay.filter(c => !c.on).map(c => c.id) }; await saveSettings(); rerenderSheet(); render(); }
function openHomeEdit() {
  openSheet(() => { const lay = homeLayout(); return shHead('Tuỳ chỉnh trang chủ', null, '', 'Xong') + `<p class="note">Tài sản ròng và nhắc nhở luôn ở đầu trang.</p>
    <div class="list">${lay.map((c, i) => `<div class="item" style="${c.on ? '' : 'opacity:.55'}">${icBox(ico(HOME_CARDS[c.id][0]), '#8b5cf6')}<span class="mid"><div class="t" style="white-space:normal;font-size:15px">${HOME_CARDS[c.id][1]}</div></span>
      <button class="mv" data-a="homeMove" data-v="${c.id}" data-n="-1" aria-label="Đưa ${HOME_CARDS[c.id][1]} lên" ${i ? '' : 'disabled'}>↑</button><button class="mv" data-a="homeMove" data-v="${c.id}" data-n="1" aria-label="Đưa ${HOME_CARDS[c.id][1]} xuống" ${i < lay.length - 1 ? '' : 'disabled'}>↓</button>
      <label class="switch" style="margin-left:4px"><input type="checkbox" data-change="homeShow" data-k="${c.id}" ${c.on ? 'checked' : ''}><span></span></label></div>`).join('')}</div>
    <button class="btn sec sm" data-a="homeReset">Khôi phục mặc định</button>`; });
}
function reminderBar() {
  const b = homeBanners(); if (b.length < 2) return b.join('');
  const danger = b.some(x => x.includes('banner danger')), first = (b.find(x => x.includes('banner danger')) || b[0]).match(/<b>(.*?)<\/b>/)?.[1] || '';
  return `<button class="banner ${danger ? 'danger' : 'warn'} remind" data-a="reminders"><span class="e">🔔</span><span class="mid"><b>${b.length} nhắc nhở</b><div class="small">${first}</div></span><span class="x">Xem ›</span></button>`;
}
Object.assign(A, {
  homeEdit: () => openHomeEdit(),
  homeMove: d => { const l = homeLayout(), i = l.findIndex(c => c.id === d.v), j = i + +d.n; if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; return setHome(l); },
  homeReset: async () => { S.settings.home = null; await saveSettings(); rerenderSheet(); render(); },
  reminders: () => openSheet(() => shHead('Nhắc nhở', null, '', 'Đóng') + homeBanners().join('').replace(/ data-a="(\w+)"/g, ' data-a="remGo" data-n="$1"')),
  remGo: d => { closeAllSheets(); setTimeout(() => A[d.n](d), 320); }
});
C.homeShow = el => { const l = homeLayout(); l.find(c => c.id === el.dataset.k).on = el.checked; setHome(l); };
// ================= Cử chỉ: vuốt trái để xoá giao dịch, kéo xuống để đóng bảng =================
const GS = { el: null };
A.swipeDel = d => withUndo('🗑️ Đã xoá giao dịch', async () => { await deleteTx(d.id); if (SH.length) rerenderSheet(); render(); });
document.addEventListener('touchstart', e => {
  GS.el = null; if (e.touches.length !== 1 || LK.mode) return;
  const t = e.touches[0], item = e.target.closest?.('.list .item[data-a="editTx"]'), sheet = e.target.closest?.('.sheet');
  if (!item && !sheet) return;
  Object.assign(GS, { el: e.target, item, sheet, x: t.clientX, y: t.clientY, dx: 0, dy: 0, axis: '', at: Date.now(), top: sheet ? sheet.scrollTop <= 0 : false });
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (!GS.el) return; const t = e.touches[0]; GS.dx = t.clientX - GS.x; GS.dy = t.clientY - GS.y;
  if (!GS.axis) {
    if (Math.abs(GS.dx) < 10 && Math.abs(GS.dy) < 10) return;
    if (GS.item && GS.dx < 0 && Math.abs(GS.dx) > Math.abs(GS.dy) * 1.5) { GS.axis = 'x'; GS.item.classList.add('swiping'); }
    else if (GS.sheet && GS.top && GS.dy > 0 && GS.dy > Math.abs(GS.dx) * 1.5) { GS.axis = 'y'; GS.sheet.style.transition = 'none'; document.activeElement?.blur?.(); }
    else { GS.el = null; return; } // cuộn bình thường
  }
  e.preventDefault();
  if (GS.axis === 'x') { GS.item.style.transform = `translateX(${Math.min(0, GS.dx)}px)`; GS.item.classList.toggle('willdel', GS.dx < -110); }
  else GS.sheet.style.transform = `translateY(${Math.max(0, GS.dy)}px)`;
}, { passive: false });
function gestureEnd(cancel) {
  if (!GS.el || !GS.axis) { GS.el = null; return; }
  GS.el = null; GS.endAt = Date.now();
  if (GS.axis === 'x') {
    const it = GS.item, del = !cancel && GS.dx < -110;
    it.style.transition = 'transform .2s'; it.style.transform = del ? 'translateX(-100%)' : '';
    setTimeout(() => { it.classList.remove('swiping', 'willdel'); it.style.transition = ''; if (del) A.swipeDel({ id: it.dataset.id }); }, 200);
  } else {
    const fast = GS.dy > 50 && GS.dy / (Date.now() - GS.at) > .6;
    GS.sheet.style.transition = ''; GS.sheet.style.transform = '';
    if (!cancel && (GS.dy > 120 || fast) && SH[SH.length - 1]?.el === GS.sheet) closeSheet();
  }
}
document.addEventListener('touchend', () => gestureEnd(false)); document.addEventListener('touchcancel', () => gestureEnd(true));
document.addEventListener('click', e => { if (GS.endAt && Date.now() - GS.endAt < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
// ================= Khoản vay / cho vay có lãi =================
// d.rate (%), d.ratePer 'year'|'month', d.method 'free'|'equal'|'declining'|'bullet', d.term (số kỳ), d.first (ngày kỳ đầu)
// Mỗi lần trả: { amount: phần gốc, interest: phần lãi, k: số kỳ, txId, intTxId }
const LOAN_METHODS = { free: 'Linh hoạt', equal: 'Góp đều hằng tháng', declining: 'Gốc đều, lãi giảm dần', bullet: 'Lãi hằng tháng, gốc cuối kỳ' };
const isInstal = d => !!d.method && d.method !== 'free' && d.term > 0;
const rateYear = d => (d.rate || 0) * (d.ratePer === 'month' ? 12 : 1) / 100;
const intPaid = d => sum(d.payments || [], p => p.interest || 0);
const rateText = d => d.rate ? `${String(d.rate).replace('.', ',')}%/${d.ratePer === 'month' ? 'tháng' : 'năm'}` : 'Không lãi';
function monthStep(ds, n) {
  const d = parseD(ds), nd = new Date(d.getFullYear(), d.getMonth() + n, 1), dim = new Date(nd.getFullYear(), nd.getMonth() + 1, 0).getDate();
  nd.setDate(Math.min(d.getDate(), dim)); return dstr(nd);
}
/* Lịch trả: kỳ đã ghi lấy số thật; các kỳ còn lại tính trên dư nợ gốc hiện tại nên trả thêm gốc thì lãi tự giảm */
function loanPlan(d) {
  if (!isInstal(d)) return [];
  const first = d.first || monthStep(d.date, 1), r = rateYear(d) / 12, rows = [], open = [];
  for (let k = 1; k <= d.term; k++) {
    const ps = (d.payments || []).filter(p => p.k === k), row = { k, date: monthStep(first, k - 1) };
    if (ps.length) Object.assign(row, { paid: true, principal: sum(ps, p => p.amount), interest: sum(ps, p => p.interest || 0) }); else open.push(row);
    rows.push(row);
  }
  let bal = debtLeft(d);
  if (!open.length && bal > 0) { const x = { k: d.term + 1, date: rows[rows.length - 1].date }; open.push(x); rows.push(x); }
  open.forEach((row, i) => {
    const m = open.length - i, int = Math.round(bal * r);
    let g = m === 1 ? bal : d.method === 'bullet' ? 0 : d.method === 'declining' ? Math.round(bal / m) : Math.round(r ? bal * r / (1 - Math.pow(1 + r, -m)) : bal / m) - int;
    g = clamp(g, 0, bal); row.interest = int; row.principal = g; bal -= g;
  });
  return debtLeft(d) > 0 ? rows : rows.filter(x => x.paid);
}
const loanNext = d => loanPlan(d).find(x => !x.paid);
const debtDue = d => isInstal(d) ? (loanNext(d)?.date || d.due) : d.due;
/* Lãi phát sinh đến ngày `upto` mà chưa trả */
function interestDue(d, upto = today()) {
  if (!d.rate) return 0;
  if (isInstal(d)) {
    let v = 0, prev = d.date;
    for (const x of loanPlan(d)) {
      if (!x.paid) { const n = daysBetween(prev, x.date); v += x.interest * (x.date <= upto ? 1 : n > 0 ? clamp(daysBetween(prev, upto) / n, 0, 1) : 0); }
      prev = x.date;
    }
    return Math.round(v);
  }
  // linh hoạt: dư nợ gốc × lãi suất năm ÷ 365 × số ngày, đổi theo từng lần trả gốc
  let bal = d.amount, from = d.date, v = 0;
  for (const p of (d.payments || []).filter(p => p.date <= upto).sort((a, b) => a.date < b.date ? -1 : 1)) {
    const n = Math.max(0, daysBetween(from, p.date)); v += bal * n; bal = Math.max(0, bal - p.amount); if (p.date > from) from = p.date;
  }
  v += bal * Math.max(0, daysBetween(from, upto));
  return Math.max(0, Math.round(v * rateYear(d) / 365) - sum((d.payments || []).filter(p => p.date <= upto), p => p.interest || 0));
}
function loanFormFields(s) {
  const m = s.method || 'free';
  return `${frow('Lãi suất (%)', `<input data-f="rate" inputmode="decimal" value="${s.rate ? esc(String(s.rate).replace('.', ',')) : ''}" placeholder="Để trống nếu không lãi">`)}
    ${frow('Lãi tính theo', `<select data-f="ratePer"><option value="year" ${s.ratePer !== 'month' ? 'selected' : ''}>Năm</option><option value="month" ${s.ratePer === 'month' ? 'selected' : ''}>Tháng</option></select>`)}
    ${frow('Cách trả', `<select data-f="method" data-change="loanMethod">${Object.entries(LOAN_METHODS).map(([k, l]) => `<option value="${k}" ${m === k ? 'selected' : ''}>${l}</option>`).join('')}</select>`)}
    ${m === 'free' ? frow('Hạn trả', `<input type="date" data-f="due" value="${s.due || ''}">`)
      : frow('Số tháng', `<input data-f="term" inputmode="numeric" value="${s.term || ''}" placeholder="VD: 12">`) + frow('Kỳ đầu', `<input type="date" data-f="first" value="${s.first || monthStep(s.date || today(), 1)}">`)}`;
}
C.loanMethod = () => rerenderSheet();
/* Đọc phần lãi từ form; trả về chuỗi lỗi hoặc '' */
function loanFromForm(s, d) {
  const rate = Number(String(s.rate || '').trim().replace(',', '.') || 0), method = s.method || 'free', term = Number(s.term || 0);
  if (!Number.isFinite(rate) || rate < 0 || rate > 100) return 'Lãi suất phải là số từ 0 đến 100';
  Object.assign(d, { rate, ratePer: s.ratePer === 'month' ? 'month' : 'year', method, term: 0, first: '' });
  if (method === 'free') return '';
  if (!Number.isInteger(term) || term < 1 || term > 480) return 'Nhập số tháng trả từ 1 đến 480';
  const top = Math.max(0, ...(d.payments || []).map(p => p.k || 0));
  if (term < top) return `Đã ghi đến kỳ ${top}, số tháng không thể ít hơn`;
  d.term = term; d.first = s.first || monthStep(d.date, 1);
  if (d.first < d.date) return 'Kỳ đầu phải sau ngày vay';
  d.due = monthStep(d.first, term - 1);
  return '';
}
function loanInfo(d) {
  const plan = loanPlan(d), nx = plan.find(x => !x.paid), due = interestDue(d), b = d.kind === 'borrow';
  if (!d.rate && !isInstal(d) && !intPaid(d)) return '';
  const st = (l, v, c) => `<div class="stat"><span>${l}</span><b class="${c || ''}">${v}</b></div>`;
  return `<div class="card"><h3>📐 Lãi và lịch trả</h3>${st('Lãi suất', rateText(d))}${isInstal(d) ? st('Cách trả', LOAN_METHODS[d.method]) : ''}
    ${st(`Lãi chưa ${b ? 'trả' : 'thu'} đến nay`, money(due), b ? 'exp' : 'inc')}${st(`Lãi đã ${b ? 'trả' : 'thu'}`, money(intPaid(d)))}
    ${nx ? st(`Kỳ ${nx.k}/${Math.max(d.term, nx.k)} · ${dshort(nx.date)}${nx.date < today() ? ' <span class="badge red">Quá hạn</span>' : ''}`, money(nx.principal + nx.interest)) + st(`Lãi còn phải ${b ? 'trả' : 'thu'} nếu đúng lịch`, money(sum(plan.filter(x => !x.paid), x => x.interest))) : ''}
    ${isInstal(d) ? `<button class="btn sec sm" data-a="openPlan" data-id="${d.id}">Xem lịch ${d.term} kỳ</button>` : ''}
    <p class="note">Lãi chưa ${b ? 'trả' : 'thu'} chỉ để theo dõi, chưa tính vào tài sản ròng. ${isInstal(d) ? 'Lãi mỗi kỳ = dư nợ gốc × lãi năm ÷ 12; ngân hàng có thể tính theo số ngày thực tế nên lệch chút ít.' : 'Lãi = dư nợ gốc × lãi năm ÷ 365 × số ngày.'}</p></div>`;
}
/* Nút điền nhanh số tiền kỳ tới hoặc lãi đến nay */
function loanFill(d, s) {
  const nx = loanNext(d), due = interestDue(d);
  if (!d.rate && !isInstal(d)) return '';
  return `<div class="field">${frow('Tiền lãi', `<input data-f="interest" data-money inputmode="numeric" placeholder="0" value="${fmtInput(s.interest)}">`)}</div>
    <div class="chips" style="margin-bottom:10px">${nx ? `<button class="chip ${s.k === nx.k ? 'on' : ''}" data-a="fillLoan" data-v="k">Kỳ ${nx.k}: ${short(nx.principal + nx.interest)}</button>` : ''}${!isInstal(d) && due ? `<button class="chip" data-a="fillLoan" data-v="i">Lãi đến nay: ${short(due)}</button>` : ''}</div>
    ${isInstal(d) ? `<p class="note">${s.k ? `Đang ghi cho <b>kỳ ${s.k}</b>. Chạm lại để bỏ.` : `Chạm nút kỳ để điền sẵn gốc và lãi. Không chọn kỳ thì phần gốc được tính là <b>trả thêm ngoài lịch</b>.`}</p>` : ''}`;
}
A.fillLoan = d => {
  const s = F(), db = S.debts.find(x => x.id === s.id), nx = loanNext(db);
  if (d.v === 'i') s.interest = interestDue(db);
  else if (s.k) Object.assign(s, { k: null, amount: 0, interest: 0 });
  else Object.assign(s, { k: nx.k, amount: nx.principal, interest: nx.interest });
  rerenderSheet();
};
A.openPlan = x => openSheet(s => {
  const d = S.debts.find(y => y.id === s.id); if (!d) return '';
  const plan = loanPlan(d), t = today();
  return shHead('Lịch trả góp', null, '', 'Đóng') + `<div class="card"><div class="stat"><span>Tổng gốc</span><b>${money(sum(plan, r => r.principal))}</b></div><div class="stat"><span>Tổng lãi</span><b>${money(sum(plan, r => r.interest))}</b></div></div>
    <div class="list">${plan.map(r => `<div class="item"><span class="mid"><div class="t">Kỳ ${r.k} · ${dshort(r.date)} ${r.paid ? '<span class="badge green">Đã ghi</span>' : r.date < t ? '<span class="badge red">Quá hạn</span>' : ''}</div><div class="s">Gốc ${money(r.principal)} · Lãi ${money(r.interest)}</div></span><span class="r">${money(r.principal + r.interest)}</span></div>`).join('')}</div>
    <p class="note">Chưa gồm phí và phạt trả chậm.</p>`;
}, { id: x.id });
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
// ================= Khởi động =================
(async function init() {
  try {
    await DB.open(); await loadAll();
  } catch (e) {
    document.body.innerHTML = `<div style="padding:40px 20px;text-align:center;font-family:sans-serif"><h2>Không mở được bộ nhớ</h2><p>${esc(e.message || e)}</p><p>Hãy tắt chế độ Duyệt web riêng tư và thử lại.</p></div>`; return;
  }
  A._lastMonth = curMonth();
  applyTheme(); UI.hide = !!S.settings.hideAmounts;
  if (S.settings.pinHash) showLock('unlock');
  await processRecurring();
  render();
  if (!S.settings.onboarded) openOnboarding();
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => { });
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const hadCtrl = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadCtrl || reloaded) return; reloaded = true;
      if (SH.length) toast('🆕 Đã có bản mới – đóng mở lại app để dùng', 4000); else location.reload();
    });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => { }); });
    }).catch(() => { });
  }
})();
