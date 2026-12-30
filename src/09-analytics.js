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
