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
    ['debts', '🤝', 'Vay nợ', '#ec4899'], ['incomes', '📥', 'Expected Income', '#059669'], ['categories', '🏷️', 'Danh mục', '#06b6d4'], ['settings', '⚙️', 'Cài đặt', '#64748b'], ['guide', '📖', 'Hướng dẫn', '#ef4444']];
  out += `<div class="grid4" style="margin-bottom:14px">${tiles.map(([p, i, l, c]) => `<button class="tile" data-a="go" data-v="${p}">${icBox(ico(i), c)}${l}</button>`).join('')}</div>`;
  out += `<div class="sec-t">Dữ liệu</div><div class="list">
    <button class="item chev" data-a="backup">${icBox(ico('💾'), '#10b981')}<span class="mid"><div class="t">Sao lưu mã hoá (iCloud Drive)</div><div class="s">${S.settings.lastBackup ? 'Lần cuối: ' + new Date(S.settings.lastBackup).toLocaleString('vi-VN') : 'Chưa sao lưu lần nào'}</div></span></button>
    <button class="item chev" data-a="restore">${icBox(ico('📥'), '#3b82f6')}<span class="mid"><div class="t">Khôi phục từ file sao lưu</div><div class="s">Chọn file .json đã lưu</div></span></button>
    ${UI.undo ? `<button class="item chev" data-a="undoRestore">${icBox(ico('↩️'), '#f59e0b')}<span class="mid"><div class="t">Quay lại trước khi khôi phục</div><div class="s">${UI.undo.data.transactions.length} giao dịch · ${new Date(UI.undo.at).toLocaleString('vi-VN')}</div></span></button>` : ''}
    <button class="item chev" data-a="exportExcel">${icBox(ico('📊'), '#16a34a')}<span class="mid"><div class="t">Xuất báo cáo Excel</div><div class="s">⚠️ File Excel không mã hoá – chỉ xuất khi cần, xoá sau khi dùng</div></span></button></div>`;
  out += `<div class="sec-t">Sắp ra mắt</div><div class="list">
    <div class="item">${icBox(ico('📈'), '#94a3b8')}<span class="mid"><div class="t">Danh mục đầu tư</div><div class="s">Cổ phiếu, vàng, chứng chỉ quỹ</div></span><span class="badge">Sau MVP</span></div>
    <div class="item">${icBox(ico('🏦'), '#94a3b8')}<span class="mid"><div class="t">Nhập sao kê ngân hàng</div><div class="s">Nhập file CSV/Excel từ ngân hàng</div></span><span class="badge">Sau MVP</span></div></div>`;
  out += `<p class="note" style="text-align:center">Ví Thông Minh v${APP_VERSION} · Dữ liệu chỉ lưu trên thiết bị này, không gửi đi đâu.</p>`;
  return out;
}
