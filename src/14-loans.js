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
