// ================= Khởi động =================
(async function init() {
  try {
    await DB.open(); await loadAll();
  } catch (e) {
    document.body.innerHTML = `<div style="padding:40px 20px;text-align:center;font-family:sans-serif"><h2>Không mở được bộ nhớ</h2><p>${esc(e.message || e)}</p><p>Hãy tắt chế độ Duyệt web riêng tư và thử lại.</p></div>`; return;
  }
  A._lastMonth = curMonth();
  applyTheme(); UI.hide = !!S.settings.hideAmounts;
  if (S.settings.pinHash) showLock('unlock');
  await processRecurring();
  render();
  if (!S.settings.onboarded) openOnboarding();
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => { });
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const hadCtrl = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadCtrl || reloaded) return; reloaded = true;
      if (SH.length) toast('🆕 Đã có bản mới – đóng mở lại app để dùng', 4000); else location.reload();
    });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => { }); });
    }).catch(() => { });
  }
})();
