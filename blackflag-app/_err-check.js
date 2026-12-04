/* capture console errors + exceptions from the running app page */
const PORT = 9333;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

(async () => {
  let list = [];
  for (let i = 0; i < 40; i++) {
    try { list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); if (list.some(t => t.type === 'page')) break; } catch (e) {}
    await sleep(500);
  }
  const page = list.find(t => t.type === 'page');
  if (!page) { console.log('NO TARGET'); process.exit(2); }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  let id = 0; const pending = new Map();
  ws.addEventListener('message', ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      console.log('EXCEPTION:', d.exception && d.exception.description ? d.exception.description.split('\n').slice(0, 4).join('\n') : d.text);
    }
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) {
      console.log('CONSOLE.' + m.params.type + ':', m.params.args.map(a => a.value || a.description || '').join(' ').slice(0, 400));
    }
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
      console.log('LOG.error:', (m.params.entry.text || '').slice(0, 300), '|', (m.params.entry.url || '').split('/').pop());
    }
  });
  const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Page.enable');
  await send('Page.reload', { ignoreCache: true });
  await sleep(4000);
  const r = await send('Runtime.evaluate', {
    expression: `(() => {
      const main = document.querySelector('main') || document.body;
      return {
        bodyLen: main.innerHTML.length,
        simSvg: !!document.querySelector('.sim-svg'),
        tiles: document.querySelectorAll('.sim-part').length,
        groups: document.querySelectorAll('.sim-grp').length,
        firstTile: (document.querySelector('.sim-part') || {}).outerHTML ? document.querySelector('.sim-part').outerHTML.slice(0, 200) : null
      };
    })()`, returnByValue: true,
  });
  console.log('DOM:', JSON.stringify(r.result && r.result.result ? r.result.result.value : r.result, null, 1));
  ws.close();
  process.exit(0);
})();
