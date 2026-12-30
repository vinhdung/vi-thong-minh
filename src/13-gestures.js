// ================= Cử chỉ: vuốt trái để xoá giao dịch, kéo xuống để đóng bảng =================
const GS = { el: null };
A.swipeDel = d => withUndo('🗑️ Đã xoá giao dịch', async () => { await deleteTx(d.id); if (SH.length) rerenderSheet(); render(); });
document.addEventListener('touchstart', e => {
  GS.el = null; if (e.touches.length !== 1 || LK.mode) return;
  const t = e.touches[0], item = e.target.closest?.('.list .item[data-a="editTx"]'), sheet = e.target.closest?.('.sheet');
  if (!item && !sheet) return;
  Object.assign(GS, { el: e.target, item, sheet, x: t.clientX, y: t.clientY, dx: 0, dy: 0, axis: '', at: Date.now(), top: sheet ? sheet.scrollTop <= 0 : false });
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (!GS.el) return; const t = e.touches[0]; GS.dx = t.clientX - GS.x; GS.dy = t.clientY - GS.y;
  if (!GS.axis) {
    if (Math.abs(GS.dx) < 10 && Math.abs(GS.dy) < 10) return;
    if (GS.item && GS.dx < 0 && Math.abs(GS.dx) > Math.abs(GS.dy) * 1.5) { GS.axis = 'x'; GS.item.classList.add('swiping'); }
    else if (GS.sheet && GS.top && GS.dy > 0 && GS.dy > Math.abs(GS.dx) * 1.5) { GS.axis = 'y'; GS.sheet.style.transition = 'none'; document.activeElement?.blur?.(); }
    else { GS.el = null; return; } // cuộn bình thường
  }
  e.preventDefault();
  if (GS.axis === 'x') { GS.item.style.transform = `translateX(${Math.min(0, GS.dx)}px)`; GS.item.classList.toggle('willdel', GS.dx < -110); }
  else GS.sheet.style.transform = `translateY(${Math.max(0, GS.dy)}px)`;
}, { passive: false });
function gestureEnd(cancel) {
  if (!GS.el || !GS.axis) { GS.el = null; return; }
  GS.el = null; GS.endAt = Date.now();
  if (GS.axis === 'x') {
    const it = GS.item, del = !cancel && GS.dx < -110;
    it.style.transition = 'transform .2s'; it.style.transform = del ? 'translateX(-100%)' : '';
    setTimeout(() => { it.classList.remove('swiping', 'willdel'); it.style.transition = ''; if (del) A.swipeDel({ id: it.dataset.id }); }, 200);
  } else {
    const fast = GS.dy > 50 && GS.dy / (Date.now() - GS.at) > .6;
    GS.sheet.style.transition = ''; GS.sheet.style.transform = '';
    if (!cancel && (GS.dy > 120 || fast) && SH[SH.length - 1]?.el === GS.sheet) closeSheet();
  }
}
document.addEventListener('touchend', () => gestureEnd(false)); document.addEventListener('touchcancel', () => gestureEnd(true));
document.addEventListener('click', e => { if (GS.endAt && Date.now() - GS.endAt < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
