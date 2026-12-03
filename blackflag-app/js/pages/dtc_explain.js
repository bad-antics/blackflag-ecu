/* ============ DTC Offline Explanation (ported from obdium explain.rs) ============ */
/* SAE J2012 structural analysis — no network needed */
/* i18n keys: dtx.* expected */

function dtcOfflineExplain(code) {
  const c = String(code || '').trim().toUpperCase();
  const chars = c.split('');
  if (chars.length !== 5 || !/^[0-9A-F]{4}$/.test(chars.slice(1).join(''))) return null;

  const system = { P: 'Powertrain', C: 'Chassis', B: 'Body', U: 'Network' }[chars[0]];
  if (!system) return null;

  // Manufacturer-specific ranges: P1xxx, P30xx-P33xx, B/C/U 1xxx-2xxx (per SAE J2012 / obdium)
  const [s, d2, d3] = [chars[0], chars[1], chars[2]];
  let generic;
  if (s === 'P' && d2 === '1') generic = false;
  else if (s === 'P' && d2 === '3') generic = !'0123'.includes(d3);
  else if ((s === 'B' || s === 'C' || s === 'U') && (d2 === '1' || d2 === '2')) generic = false;
  else if ('0123'.includes(d2)) generic = true;
  else generic = false;

  let area = null;
  if (s === 'P') {
    if (d2 === '0' && d3 === '0') area = 'fuel and air metering, auxiliary emission controls';
    else if ((d2 === '0' || d2 === '2') && (d3 === '1' || d3 === '2')) area = 'fuel and air metering';
    else if ((d2 === '0' || d2 === '2') && d3 === '3') area = 'ignition system or misfire';
    else if ((d2 === '0' || d2 === '2') && d3 === '4') area = 'auxiliary emission controls';
    else if (d2 === '0' && d3 === '5') area = 'vehicle speed, idle control and auxiliary inputs';
    else if (d2 === '2' && d3 === '5') area = 'auxiliary inputs';
    else if ((d2 === '0' || d2 === '2') && d3 === '6') area = 'computer and output circuits';
    else if ((d2 === '0' && '789'.includes(d3)) || (d2 === '2' && d3 === '7')) area = 'transmission';
    else if (d2 === '0' && d3 === 'A') area = 'hybrid propulsion';
    else if (d2 === '2' && d3 === '0') area = 'fuel and air metering, auxiliary emission controls';
  }
  return { code: c, system, generic, area };
}

/* what a code's status means, in plain words */
function dtcStatusMeaning(status) {
  const s = String(status || '').toUpperCase();
  if (s.includes('STORED') || s.startsWith('03')) return 'Confirmed fault. For emissions faults it turns on the check engine light, and it stays stored until it is fixed and cleared.';
  if (s.includes('PENDING') || s.startsWith('07')) return 'Seen once but not confirmed yet. If the fault comes back on a later drive it becomes a stored code; if not, it usually clears itself.';
  if (s.includes('PERMANENT') || s.startsWith('0A')) return 'Cannot be erased with a scan tool. It clears itself once the car re-runs the test and passes, which can take a few drives.';
  return '';
}

/* ---- AI explanation via OpenAI-compatible endpoint (ported concept from obdium) ---- */
const AI_PROVIDERS = {
  openai:  { base: 'https://api.openai.com/v1',            model: 'gpt-4o-mini' },
  gemini:  { base: 'https://generativelanguage.googleapis.com/v1beta/openai', model: 'gemini-2.0-flash' },
  ollama:  { base: 'http://localhost:11434/v1',            model: 'llama3.1' },
  custom:  { base: '', model: '' },
};

function aiConfig() {
  const p = BF.store.get('aiProvider', 'openai');
  const def = AI_PROVIDERS[p] || AI_PROVIDERS.openai;
  return {
    base: (BF.store.get('aiBase', '') || def.base).replace(/\/+$/, ''),
    model: BF.store.get('aiModel', '') || def.model,
    key: BF.store.get('aiKey', ''),
    provider: p,
  };
}

/* builds the same small-context prompt obdium uses for AI explanations */
function dtcAiPrompt(d, veh) {
  const ex = dtcOfflineExplain(d.code);
  const lines = [
    `Trouble code: ${d.code} (${d.sev || 'unknown'} severity)`,
    `Description: ${d.desc || 'not found'}`,
  ];
  if (d.causes && d.causes.length) lines.push(`Known causes: ${d.causes.join('; ')}`);
  if (ex) {
    lines.push(`Code type: ${ex.generic ? 'generic SAE code (same meaning on every vehicle)' : 'manufacturer-specific code (meaning depends on the make)'}`);
    lines.push(`System: ${ex.system}${ex.area ? ', ' + ex.area : ''}`);
  }
  if (veh && (veh.make || veh.model)) {
    lines.push(`Vehicle: ${[veh.year, veh.make, veh.model].filter(Boolean).join(' ')}`);
  }
  const hist = BF.store.get('dtcHistory', []);
  const others = hist.length && hist[0].codes ? hist[0].codes.map(c => c.code).filter(c => c !== d.code).slice(0, 5) : [];
  lines.push(`Other current codes: ${others.length ? others.join(', ') : 'none'}`);
  lines.push('',
    'Explain this OBD-II trouble code for this vehicle in plain language, short sentences, no filler.',
    'Do not invent part numbers, service bulletin numbers or prices.',
    'If it could affect safety (brakes, airbags, steering), say to see a professional.');
  return lines.join('\n');
}

async function aiExplainCode(d, veh, onToken) {
  const cfg = aiConfig();
  if (!cfg.base || !cfg.model) throw new Error('no_ai_config');
  const headers = { 'Content-Type': 'application/json' };
  if (cfg.key && cfg.provider !== 'ollama') headers['Authorization'] = 'Bearer ' + cfg.key;
  const res = await fetch(cfg.base + '/chat/completions', {
    method: 'POST', headers,
    body: JSON.stringify({
      model: cfg.model,
      messages: [
        { role: 'system', content: 'You are an expert automotive diagnostic assistant explaining OBD-II trouble codes to a technician.' },
        { role: 'user', content: dtcAiPrompt(d, veh) },
      ],
      temperature: 0.3,
      max_tokens: 600,
    }),
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data = await res.json();
  const msg = data.choices && data.choices[0] && data.choices[0].message;
  return (msg && (msg.content || '')).trim() || '(empty response)';
}

/* obdium parity: explanations are saved per vehicle — reopening a code
   doesn't ask the AI again. Cached in BF.store 'aiExplainCache'. */
function aiCacheKey(d, veh) {
  const v = veh && (veh.make || veh.model || veh.vin) ? [veh.year, veh.make, veh.model].filter(Boolean).join(' ') : 'generic';
  return v + '|' + String(d.code || '').toUpperCase();
}
async function aiExplainCached(d, veh) {
  const cache = BF.store.get('aiExplainCache', {});
  const k = aiCacheKey(d, veh);
  if (cache[k]) return cache[k];
  const txt = await aiExplainCode(d, veh);
  cache[k] = txt;
  BF.store.set('aiExplainCache', cache);
  return txt;
}
