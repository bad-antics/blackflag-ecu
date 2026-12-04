/* verify live-parts behaviour in the running app */
const PORT = 9444;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

(async () => {
  let list = [];
  for (let i = 0; i < 40; i++) {
    try { list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); if (list.some(t => t.type === 'page')) break; } catch (e) {}
    await sleep(500);
  }
  const page = list.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  let id = 0; const pending = new Map();
  ws.addEventListener('message', ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  });
  const send = (m, p = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
  const ev = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    return r.result && r.result.result ? r.result.result.value : (r.result || {}).exceptionDetails;
  };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Page.reload', { ignoreCache: true });
  await sleep(3500);

  console.log('tiles:', await ev("document.querySelectorAll('.sim-part').length"));
  console.log('groups:', await ev("[...document.querySelectorAll('.sim-grp-name')].map(e=>e.textContent).join(' | ')"));

  /* live values move */
  const a = await ev("document.querySelector('#spV1_eng').textContent + '/' + document.querySelector('#spV2_inj').textContent");
  await sleep(1200);
  const b = await ev("document.querySelector('#spV1_eng').textContent + '/' + document.querySelector('#spV2_inj').textContent");
  console.log('live values:', a, '->', b, '| changing:', a !== b);

  /* engine-off dimming */
  await ev("BF.sim.engine(false); 'off'");
  await sleep(1400);
  console.log('engine OFF → opacity inj:', await ev("document.querySelector('#spBox_inj').parentNode.getAttribute('opacity')"),
              '| batt:', await ev("document.querySelector('#spBox_batt').parentNode.getAttribute('opacity')"),
              '| inj value:', await ev("document.querySelector('#spV1_inj').textContent"));
  await ev("BF.sim.engine(true); 'on'");
  await sleep(1400);
  console.log('engine ON  → opacity inj:', await ev("document.querySelector('#spBox_inj').parentNode.getAttribute('opacity')"),
              '| inj value:', await ev("document.querySelector('#spV1_inj').textContent"));

  /* navigation targets */
  console.log('targets:', await ev("[...new Set([...document.querySelectorAll('.sim-part')].map(g=>g.dataset.go))].sort().join(',')"));
  /* every tile shows a real value (no '—') */
  console.log('empty tiles:', await ev("[...document.querySelectorAll('.sim-part')].filter(g=>g.querySelector('.sim-val').textContent.trim()==='—').map(g=>g.dataset.go).join(',')||'none'"));
  ws.close(); process.exit(0);
})();
