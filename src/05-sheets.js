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
