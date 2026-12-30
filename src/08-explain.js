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
