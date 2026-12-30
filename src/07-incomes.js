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
