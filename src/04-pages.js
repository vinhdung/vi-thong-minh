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
