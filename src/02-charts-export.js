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
