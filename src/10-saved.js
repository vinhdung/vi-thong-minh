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
