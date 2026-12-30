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
