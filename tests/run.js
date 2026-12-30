// Bộ kiểm thử: node tests/run.js [từ khoá]. Mỗi bài chạy trong một trình duyệt sạch, dữ liệu mẫu tự sinh.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict');
const ROOT = path.join(__dirname, '..'), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const tests = [], test = (name, fn, opt = {}) => tests.push({ name, fn, opt });

// ---------- Mã nguồn ----------
test('app.js khớp với src/ và số phiên bản khớp nhau', async () => {
  const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
  const src = fs.readdirSync(path.join(ROOT, 'src')).filter(f => f.endsWith('.js')).sort().map(f => read('src/' + f)).join('');
  assert.ok(src === read('app.js'), 'Chạy ./build.sh rồi commit lại app.js');
  assert.equal(read('sw.js').match(/vtm-v([\d.]+)/)[1], src.match(/APP_VERSION = '([\d.]+)'/)[1]);
}, { noPage: true });

// ---------- Số liệu ----------
test('tài sản − nợ = tài sản ròng qua mọi loại giao dịch', async p => {
  const r = await p.evaluate(async () => {
    const out = [], chk = l => { const a = assetsLiab(); if (a.assets - a.liab !== netWorth()) out.push(l); };
    chk('mẫu'); const g = S.goals[0], n0 = netWorth();
    openGoal(g.id); F().amount = 1e6; F().walletId = 'w_vcb'; await A.contribute(); closeAllSheets(); chk('góp'); if (netWorth() !== n0) out.push('góp mục tiêu làm đổi tài sản ròng');
    openSaved('g:' + g.id); F().amount = 4e5; F().walletId = 'w_vcb'; const inc = monthStats(curMonth()).inc; await A.savedOut(); closeAllSheets(); chk('rút');
    if (netWorth() !== n0) out.push('rút để dành làm đổi tài sản ròng'); if (monthStats(curMonth()).inc !== inc) out.push('rút để dành bị tính là thu');
    return out;
  });
  assert.deepEqual(r, []);
});
test('thu nợ không bị cộng hai lần vào tài sản dự kiến', async p => {
  const [a, b] = await p.evaluate(async () => { S.debts = [{ id: 'd', kind: 'lend', person: 'P', amount: 2e6, date: today(), due: today(), payments: [] }]; const s = incomeSummary('month'); return [s.safe - s.safeNew, 2e6]; });
  assert.equal(a, b);
});
test('giao dịch ngày tương lai chưa đổi số dư', async p => {
  assert.equal(await p.evaluate(async () => { const a = netWorth(); await save('transactions', { id: 'f', type: 'expense', amount: 5e5, walletId: 'w_cash', categoryId: 'c_food', date: addDays(today(), 3), note: '' }); return netWorth() - a; }), 0);
});
test('lịch định kỳ ngày 31 tự lùi về cuối tháng ngắn', async p => {
  assert.deepEqual(await p.evaluate(() => { const r = { freq: 'monthly', interval: 1, startDate: '2027-01-31' }; return [nextOccur(r, '2027-01-31'), nextOccur(r, '2027-02-28')]; }), ['2027-02-28', '2027-03-31']);
});

// ---------- Vay nợ ----------
test('không cho trả quá số nợ còn lại', async p => {
  const r = await p.evaluate(async () => {
    openDebtForm(); Object.assign(F(), { kind: 'lend', person: 'P', amount: 5e5, walletId: null }); await A.saveDebt(); const id = S.debts.find(d => d.person === 'P').id;
    openDebt(id); F().amount = 2e5; F().walletId = 'w_vcb'; await A.addPayment(); closeAllSheets();
    const d = S.debts.find(x => x.id === id), t = S.transactions.find(t => t.id === d.payments[0].txId); await saveTxFrom({ ...t, amount: 9e6 }); return [debtPaid(d), debtLeft(d)];
  });
  assert.deepEqual(r, [2e5, 3e5]);
});
test('lãi vay và lịch trả góp', async p => {
  const r = await p.evaluate(() => {
    const mk = x => ({ kind: 'borrow', amount: 120e6, date: '2026-01-31', payments: [], rate: 12, ratePer: 'year', method: 'equal', term: 12, first: '2026-02-28', ...x });
    const eq = loanPlan(mk()), de = loanPlan(mk({ method: 'declining' })), s = (a, k) => sum(a, x => x[k]);
    return { eq0: eq[0].principal + eq[0].interest, g: s(eq, 'principal'), li: s(de, 'interest'), old: interestDue({ kind: 'lend', amount: 5e6, date: '2026-01-01', payments: [] }),
      free: interestDue(mk({ method: 'free', date: '2025-12-30', amount: 100e6, payments: [{ date: '2026-07-01', amount: 50e6 }] }), '2026-12-30') };
  });
  assert.deepEqual(r, { eq0: 10661855, g: 120e6, li: 7.8e6, old: 0, free: 9008219 });
});
test('trả góp: lãi tính vào chi, gốc thì không; xoá thì trả lại nguyên vẹn', async p => {
  const r = await p.evaluate(async () => {
    openDebtForm(); Object.assign(F(), { person: 'NH', amount: 12e6, rate: '12', method: 'equal', term: '12', walletId: 'w_vcb' }); await A.saveDebt(); const id = S.debts.find(d => d.person === 'NH').id;
    const n = netWorth(), e = monthStats(curMonth()).exp; openDebt(id); await A.fillLoan({ v: 'k' }); F().walletId = 'w_vcb'; await A.addPayment();
    const a = [netWorth() - n, monthStats(curMonth()).exp - e, loanNext(S.debts.find(d => d.id === id)).k]; await A.delPayment({ v: S.debts.find(d => d.id === id).payments[0].id }); return [...a, netWorth() - n];
  });
  assert.deepEqual(r, [-120000, 120000, 2, 0]);
});

// ---------- Đầu tư ----------
test('đầu tư: giá vốn bình quân, lãi lỗ, không bán quá số đang có', async p => {
  const r = await p.evaluate(async () => {
    const n = netWorth(), buy = async (side, qty, price, fee, src) => { if (S.holdings.length) openLot(S.holdings[0].id, side); else { openHoldForm(); F().name = 'FPT'; } Object.assign(F(), { qty, price, fee, src }); S.holdings.length ? await A.saveLot() : await A.saveHold(); closeAllSheets(); };
    await buy('buy', '100', 20000, 5000, 'w_vcb'); const a = netWorth() - n; await buy('sell', '40', 25000, 0, 'w_vcb'); const h = holdPos(S.holdings[0]); await buy('sell', '100', 25000, 0, 'w_vcb');
    const al = assetsLiab(); return [a, h.cost, h.realized, h.value, S.holdings[0].lots.length, al.assets - al.liab === netWorth()];
  });
  assert.deepEqual(r, [-5000, 1203000, 198000, 1500000, 2, true]);
});
test('đầu tư: mua bằng tiền Đầu tư đã ghi thì không tính hai lần', async p => {
  assert.equal(await p.evaluate(async () => { const n = netWorth(); openHoldForm(); Object.assign(F(), { name: 'Vàng', qty: '0,5', price: 6e6, src: 'saved' }); await A.saveHold(); return netWorth() - n; }), 0);
});

// ---------- Ghi nhanh ----------
test('ghi nhanh bằng một câu', async p => {
  const T = [['ăn trưa 45k momo', 'expense', 45e3, 'c_food', 'w_momo'], ['đổ xăng 80 nghìn hôm qua', 'expense', 80e3, 'c_move'], ['nhận lương 25tr vcb', 'income', 25e6, 'c_salary', 'w_vcb'], ['tiền điện thoại 1tr2', 'expense', 1.2e6, 'c_phone'],
    ['tiền điện 1 triệu 250 nghìn', 'expense', 1.25e6, 'c_bill'], ['mua giày 2 triệu rưỡi', 'expense', 2.5e6, 'c_shop'], ['chuyển 2tr từ vcb sang momo', 'transfer', 2e6, null, 'w_vcb'], ['taxi 1.250.000đ', 'expense', 1.25e6, 'c_move'], ['cà phê với bạn 120.000', 'expense', 120e3, 'c_coffee'], ['trả lương giúp việc 4tr', 'expense', 4e6, null]];
  const out = await p.evaluate(T => T.map(([s]) => { const r = sayParse(s); return [r.type, r.amount, r.categoryId || null, r.walletId]; }), T);
  T.forEach(([s, ty, am, c, w], i) => assert.deepEqual(out[i].slice(0, w ? 4 : 3), w ? [ty, am, c, w] : [ty, am, c], s));
});

// ---------- An toàn dữ liệu ----------
test('khôi phục: file hỏng hoặc lỗi giữa chừng không làm mất dữ liệu', async p => {
  const r = await p.evaluate(async () => {
    const cnt = async () => (await DB.all('transactions')).length, n = await cnt(), good = JSON.parse(JSON.stringify(backupData())), out = [], nw = netWorth(); good.data.transactions = good.data.transactions.slice(0, 10); delete good.data.holdings;
    const mut = async f => { const x = JSON.parse(JSON.stringify(good)); f(x.data); await applyBackup(x); return await cnt() === n; };
    out.push(await mut(d => delete d.wallets[0].id), await mut(d => delete d.transactions), await mut(d => { d.transactions[3].amount = '1'; }));
    const op = IDBObjectStore.prototype.put; let k = 0; IDBObjectStore.prototype.put = function (v) { if (++k > 20) throw new Error('quota'); return op.call(this, v); }; out.push(await mut(() => { })); IDBObjectStore.prototype.put = op;
    await applyBackup(good); out.push(await cnt() === 10); await undoRestore(); out.push(await cnt() === n && netWorth() === nw); return out;
  });
  assert.deepEqual(r, [true, true, true, true, true, true]);
});
test('sao lưu mã hoá giữ đủ mọi mục, sai mật khẩu thì không mở được', async p => {
  const r = await p.evaluate(async () => {
    await save('holdings', { id: 'h', name: 'X', kind: 'gold', unit: 'chỉ', prices: [], lots: [] }); const enc = await encryptBackup('matkhau12'), d = (await decryptBackup(enc, 'matkhau12')).data;
    let bad = false; try { bad = !await decryptBackup(enc, 'sai-mat-khau'); } catch (e) { bad = true; } return [DATA_STORES.filter(s => (d[s] || []).length !== S[s].length), bad];
  });
  assert.deepEqual(r, [[], true]);
});
test('nâng cấp cơ sở dữ liệu cũ giữ nguyên dữ liệu', async p => {
  assert.deepEqual(await p.evaluate(() => [S.wallets.map(w => w.initial), S.holdings.length, S.transactions.length]), [[777], 0, 0]);
}, { sample: false, before: async p => {
  await p.goto(p.base + 'styles.css');
  await p.evaluate(() => new Promise(r => { const q = indexedDB.open('vi-thong-minh', 2); q.onupgradeneeded = () => ['wallets', 'categories', 'transactions', 'goals', 'recurring', 'debts', 'incomes', 'kv'].forEach(s => q.result.createObjectStore(s, { keyPath: 'id' }));
    q.onsuccess = () => { const t = q.result.transaction(['wallets', 'kv'], 'readwrite'); t.objectStore('wallets').put({ id: 'w_old', name: 'Ví cũ', type: 'cash', icon: '💵', color: '#000', initial: 777, includeTotal: true, order: 0 }); t.objectStore('kv').put({ id: 'settings', onboarded: true }); t.oncomplete = () => { q.result.close(); r(); }; }; }));
} });
test('xoá rồi hoàn tác trả lại đúng như cũ', async p => {
  assert.deepEqual(await p.evaluate(async () => { const n = S.transactions.length, w = netWorth(), id = S.transactions.find(t => t.type === 'expense').id; await A.swipeDel({ id }); const a = n - S.transactions.length; await A.undoDel(); return [a, S.transactions.length - n, netWorth() - w]; }), [1, 0, 0]);
});

// ---------- Giao diện ----------
for (const [w, h] of [[390, 844], [320, 568]]) test(`mọi màn hình hiển thị đúng ở ${w}×${h}`, async p => {
  const bad = await p.evaluate(async () => {
    const bad = [], look = (k, el) => { const t = el.innerText; if (/undefined|NaN|\$\{|\[object/.test(t)) bad.push(k + ': chữ lỗi'); if (el.scrollWidth > el.clientWidth + 1) bad.push(k + ': tràn ngang'); };
    openHoldForm(); Object.assign(F(), { name: 'FPT', qty: '10', price: 1e5 }); await A.saveHold(); closeAllSheets();
    for (const t of ['home', 'tx', 'report', 'more']) { setTab(t); look(t, $('#app')); }
    for (const k of [...Object.keys(PAGES).filter(k => k !== 'wallet'), 'wallet:w_cash']) { UI.stack = []; go(k); look(k, $('#app')); }
    const f = { tx: () => openTxForm(), txEdit: () => openTxForm({ ...S.transactions[0] }), goal: () => openGoal(S.goals[0].id), debt: () => openDebt(S.debts[0].id), debtForm: () => openDebtForm(), rec: () => openRecForm(), wallet: () => openWalletForm('w_cash'), cat: () => openCatForm('c_food'), inc: () => openIncForm(), backup: () => openBackupSheet(), nw: () => openNetWorth(), saved: () => openSaved(), home: () => openHomeEdit(), hold: () => openHold(S.holdings[0].id), holdForm: () => openHoldForm(), prices: () => openPrices() };
    for (const k in f) { f[k](); look('bảng ' + k, SH.at(-1).el); closeAllSheets(); }
    return bad;
  });
  assert.deepEqual(bad, []);
}, { viewport: { width: w, height: h } });
test('ghi một khoản chi bằng thao tác chạm và còn nguyên sau khi mở lại', async p => {
  const n = await p.evaluate(() => S.transactions.length);
  await p.fill('#app [data-say]', 'ăn trưa 45k momo'); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => S.transactions.length), n, 'chưa bấm Lưu thì chưa được ghi');
  await p.click('.savebar [data-a=saveTx] >> nth=1'); await p.waitForFunction(n => S.transactions.length === n + 1, n); await p.waitForTimeout(200); await p.reload(); await p.waitForFunction(() => window.S !== 0 && typeof S !== 'undefined' && S.transactions.length > 0);
  assert.equal(await p.evaluate(() => S.transactions.length), n + 1);
});
test('mở được khi mất mạng', async (p, ctx) => {
  await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; }); // trên localhost app không tự đăng ký await p.reload(); await p.waitForTimeout(500); await ctx.setOffline(true); await p.reload(); await p.waitForFunction(() => document.querySelector('#app')?.innerText.includes('Tổng tài sản'));
}, { sw: true });

(async () => {
  const srv = http.createServer((q, s) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = `http://127.0.0.1:${srv.address().port}/`, b = await chromium.launch();
  const list = tests.filter(t => !process.argv[2] || t.name.includes(process.argv[2])), queue = [...list]; let fail = 0;
  const work = async () => {
    for (let t; (t = queue.shift());) {
      let ctx; const errs = [];
      try {
        if (t.opt.noPage) await t.fn();
        else {
          ctx = await b.newContext({ viewport: t.opt.viewport || { width: 390, height: 844 }, timezoneId: 'Asia/Ho_Chi_Minh', locale: 'vi-VN', serviceWorkers: t.opt.sw ? 'allow' : 'block' });
          const p = await ctx.newPage(); p.base = base; p.setDefaultTimeout(15000); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
          if (t.opt.before) await t.opt.before(p);
          await p.goto(base); await p.waitForFunction(() => typeof S !== 'undefined' && S.settings && document.querySelector('#app').innerText.length > 50);
          if (t.opt.sample !== false) await p.evaluate(async () => { closeAllSheets(); await sampleData(); await new Promise(r => setTimeout(r, 350)); });
          await Promise.race([t.fn(p, ctx), new Promise((_, no) => setTimeout(() => no(new Error('quá 40 giây')), 40000).unref())]); assert.deepEqual(errs, [], 'lỗi JavaScript');
        }
        console.log('✓', t.name);
      } catch (e) { fail++; console.log('✗', t.name, '\n   ', String(e.message).split('\n').slice(0, 12).join('\n    '), errs.join(' | ')); }
      finally { await ctx?.close().catch(() => { }); }
    }
  };
  await Promise.all([work(), work(), work()]); await b.close(); srv.close();
  console.log(`\n${list.length - fail}/${list.length} bài đạt`); process.exit(fail || !list.length ? 1 : 0);
})();
