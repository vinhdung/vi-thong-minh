// ================= Hoàn tác sau khi xoá =================
UI.lastDel = null;
async function withUndo(label, fn) {
  const before = {}; for (const s of DATA_STORES) before[s] = new Map(S[s].map(o => [o.id, JSON.stringify(o)]));
  await fn();
  // chỉ nhớ các mục bị xoá hoặc bị đổi theo; khoản ghi thêm sau đó không bị ảnh hưởng khi hoàn tác
  const old = [];
  for (const s of DATA_STORES) { const now = new Map(S[s].map(o => [o.id, o])); for (const [id, j] of before[s]) if (!now.has(id) || JSON.stringify(now.get(id)) !== j) old.push([s, j]); }
  if (!old.length) return; // người dùng bấm Huỷ
  UI.lastDel = old; toast(label, 6000, { a: 'undoDel', label: 'Hoàn tác' });
}
A.undoDel = async () => {
  const old = UI.lastDel; if (!old) return; UI.lastDel = null;
  for (const [s, j] of old) await save(s, JSON.parse(j));
  if (SH.length) rerenderSheet(); render(); toast('↩️ Đã hoàn tác');
};
for (const [k, label] of Object.entries({ delTx: '🗑️ Đã xoá giao dịch', delGoal: '🗑️ Đã xoá mục tiêu', delContrib: '🗑️ Đã xoá lần góp', delRec: '🗑️ Đã xoá lịch định kỳ', delDebt: '🗑️ Đã xoá khoản vay nợ', delPayment: '🗑️ Đã xoá lần thanh toán', delInc: '🗑️ Đã xoá khoản dự kiến', delWallet: '🗑️ Đã xoá ví' })) {
  const run = A[k]; A[k] = d => withUndo(label, () => run(d));
}
