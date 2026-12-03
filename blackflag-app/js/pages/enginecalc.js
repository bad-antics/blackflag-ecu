/* ============ Engine Calculator ============ */
function page_engine(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(320px,1fr) 1.4fr';
  wrap.style.gap = '14px';

  // inputs
  const left = card(t('eng.title'), '🔧');
  left.appendChild(el('div','muted mb',t('eng.subtitle')));

  const mk = (id,label,val,min,max,step=1,unit='') => {
    const d = el('div','form-row');
    d.innerHTML = `<label class="fld">${label} <span class="muted">(${unit})</span></label>`;
    const inp = document.createElement('input');
    inp.type='number'; inp.id=id; inp.value=val; inp.min=min; inp.max=max; inp.step=step;
    d.appendChild(inp); left.appendChild(d); return inp;
  };

  mk('ec_bore','Bore',86,50,120,0.1,'mm');
  mk('ec_stroke','Stroke',92,50,120,0.1,'mm');
  mk('ec_cyl','Cylinders',4,1,12,1,'');
  mk('ec_chamber','Combustion Chamber',50,5,200,1,'cc');
  mk('ec_ve','Volumetric Efficiency',85,50,110,1,'%');
  mk('ec_rpm','RPM',6000,1000,10000,100,'');
  mk('ec_boost','Boost Pressure',0,0,50,0.5,'psi');
  mk('ec_afr','Target AFR',12.5,10,16,0.1,'λ');
  mk('ec_bsfc','BSFC',0.45,0.3,0.8,0.01,'lb/hp·h');

  // preset buttons
  const presets = el('div','flex gap8 wrap mb');
  const preDefs = [
    ['2.0L I4','eng.preset.2l'], ['3.5L V6','eng.preset.35l'], ['5.0L V8','eng.preset.5l'], ['2.0L Turbo','eng.preset.2lt'],
  ];
  preDefs.forEach(([label,key])=>{
    const b = el('button','btn sm',label);
    b.onclick = () => {
      const vals = {'2.0L I4':[82,92,4],'3.5L V6':[92,86,6],'5.0L V8':[99,92,8],'2.0L Turbo':[86,86,4]};
      const [bo,st,cy]=vals[label];
      document.getElementById('ec_bore').value=bo;
      document.getElementById('ec_stroke').value=st;
      document.getElementById('ec_cyl').value=cy;
      calc();
    };
    presets.appendChild(b);
  });
  left.appendChild(el('div','muted','Presets:')); left.appendChild(presets);

  // outputs
  const out = el('div','grid cols-2 gap8'); out.id='engOut';
  left.appendChild(out);

  // live readout: estimated power at the sim's current RPM
  const liveCard = card('', '⚡');
  liveCard.style.padding = '10px';
  liveCard.innerHTML = `<div class="muted" style="font-size:11px">${t('eng.liveAt') || 'Live estimate'}</div><div id="engLive" class="mono" style="font-size:15px;color:var(--accent)">—</div>`;
  left.appendChild(liveCard);
  wrap.appendChild(left);

  const right = card(t('eng.results'), '📊');
  right.id='engChartCard';
  const cv = document.createElement('canvas'); cv.className='chart'; cv.style.height='240px';
  right.appendChild(cv);
  wrap.appendChild(right);
  root.appendChild(wrap);

  const fields = ['ec_bore','ec_stroke','ec_cyl','ec_chamber','ec_ve','ec_rpm','ec_boost','ec_afr','ec_bsfc'];
  fields.forEach(id => document.getElementById(id).addEventListener('input', calc));

  function calc() {
    const bore=+document.getElementById('ec_bore').value||0;
    const stroke=+document.getElementById('ec_stroke').value||0;
    const cyl=+document.getElementById('ec_cyl').value||0;
    const chamber=+document.getElementById('ec_chamber').value||0;
    const ve=+document.getElementById('ec_ve').value||0;
    const rpm=+document.getElementById('ec_rpm').value||0;
    const boost=+document.getElementById('ec_boost').value||0;
    const afr=+document.getElementById('ec_afr').value||0;
    const bsfc=+document.getElementById('ec_bsfc').value||0;
    if(!bore||!stroke||!cyl||!rpm) return;

    // displacement
    const ccPerCyl = Math.PI/4 * bore*bore * stroke; // mm³
    const totalCc = ccPerCyl*cyl/1000;
    const cid = totalCc/16.387;

    // compression ratio
    const sweptCc = ccPerCyl/1000;
    const cr = chamber>0 ? (sweptCc+chamber)/chamber : 0;

    // air mass & power (simplified)
    const map = 14.696 + boost*6.894757; // psi→kPa
    const airKgMin = (ve/100) * (totalCc/1e6) * (rpm/2) * (map/101.325) * 1.184;
    const airLbMin = airKgMin * 2.20462;
    const hp = airLbMin * 778 * 0.32 / (rpm/2 * 12 * 550 / 33000 * 12) ; // rough
    // simpler: HP ≈ air_lbmin * 10.5 * (14.7/AFR effective)/ (bsfc factor)
    // use practical approximation:
    const hpEst = airLbMin * 12.5 * (bsfc>0 ? (0.45/bsfc) : 1);
    const tqEst = hpEst * 5252 / rpm;

    // fuel flow
    const fuelLbH = hpEst * bsfc;
    const fuelLph = fuelLbH * 0.453592 / 0.745;

    const res = [
      [t('eng.displacement'), `<b>${totalCc.toFixed(0)} cc</b> <span class="muted">(${cid.toFixed(2)} CID)</span>`],
      [t('eng.compression'), `<b>${cr.toFixed(2)}:1</b>`],
      [t('eng.airmass'), `<b>${airKgMin.toFixed(2)} kg/min</b>`],
      [t('eng.hp'), `<b style="color:var(--green)">${hpEst.toFixed(0)} hp</b>`],
      [t('eng.tq'), `<b style="color:var(--green)">${tqEst.toFixed(0)} lb-ft</b>`],
      [t('eng.fuelflow'), `<b>${fuelLph.toFixed(1)} L/h</b>`],
      [t('eng.afr'), `<b>${afr.toFixed(1)} λ</b>`],
      [t('eng.powerband'), `<b>${(rpm*0.6).toFixed(0)}–${(rpm*1.1).toFixed(0)} rpm</b>`],
    ];
    document.getElementById('engOut').innerHTML = res.map(([k,v]) =>
      `<div class="card" style="padding:10px"><div class="muted" style="font-size:11px">${k}</div><div style="margin-top:3px">${v}</div></div>`).join('');

    // chart: HP/TQ vs RPM sweep
    drawChart(cv, totalCc, ve, boost, afr, bsfc);
  }

  function drawChart(canvas, cc, ve, boostPsi, afr, bsfc) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio||1;
    const W = canvas.clientWidth||600, H = canvas.clientHeight||240;
    canvas.width=W*dpr; canvas.height=H*dpr; ctx.scale(dpr,dpr); ctx.clearRect(0,0,W,H);
    const rpms=[2000,3000,4000,5000,6000,7000,8000];
    const hp=[],tq=[];
    rpms.forEach(r=>{
      const map=14.696+boostPsi*6.894757;
      const air=(ve/100)*(cc/1e6)*(r/2)*(map/101.325)*1.184*2.20462;
      const h=air*12.5*(0.45/bsfc);
      hp.push(h); tq.push(h*5252/r);
    });
    const maxH=Math.max(...hp)*1.15||1, maxT=Math.max(...tq)*1.15||1;
    const pad=30;
    // grid
    ctx.strokeStyle='rgba(128,128,128,.15)'; ctx.fillStyle='#9aa7b4'; ctx.font='10px sans-serif';
    for(let g=0;g<=4;g++){
      const y=pad+g*(H-pad-20)/4;
      ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(W-pad,y);ctx.stroke();
      ctx.fillText((maxH*(1-g/4)).toFixed(0)+'hp',2,y+3);
    }
    // HP line
    ctx.beginPath();
    hp.forEach((v,i)=>{const x=pad+i*(W-2*pad)/(rpms.length-1),y=H-20-(v/maxH)*(H-pad-20);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});
    ctx.strokeStyle='#3fb950';ctx.lineWidth=2;ctx.stroke();
    // TQ line
    ctx.beginPath();
    tq.forEach((v,i)=>{const x=pad+i*(W-2*pad)/(rpms.length-1),y=H-20-(v/maxT)*(H-pad-20);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});
    ctx.strokeStyle=accentColor();ctx.lineWidth=2;ctx.stroke();
    // labels
    rpms.forEach((r,i)=>{const x=pad+i*(W-2*pad)/(rpms.length-1);ctx.fillText(r,x-10,H-4);});
    ctx.fillStyle='#3fb950';ctx.fillText('HP',W-pad-30,12);
    ctx.fillStyle=accentColor();ctx.fillText('TQ',W-pad-30,26);
  }

  // live estimate at sim RPM (reuses same airflow model as calc)
  function liveTick() {
    const el = document.getElementById('engLive');
    if (!el) return;
    const s = BF.sim && BF.sim.snapshot ? BF.sim.snapshot() : null;
    if (!s || !s.engineOn || !s.rpm) { el.textContent = '—'; el.style.color = 'var(--muted)'; return; }
    const bore=+document.getElementById('ec_bore').value||0;
    const stroke=+document.getElementById('ec_stroke').value||0;
    const cyl=+document.getElementById('ec_cyl').value||0;
    const ve=+document.getElementById('ec_ve').value||85;
    const boost=+document.getElementById('ec_boost').value||0;
    const bsfc=+document.getElementById('ec_bsfc').value||0.45;
    if(!bore||!stroke||!cyl){el.textContent='—';return;}
    const totalCc=Math.PI/4*bore*bore*stroke*cyl/1000;
    const map=14.696+boost*6.894757;
    const airLbMin=(ve/100)*(totalCc/1e6)*(s.rpm/2)*(map/101.325)*1.184*2.20462;
    const hp=airLbMin*12.5*(0.45/bsfc);
    const tq=hp*5252/s.rpm;
    el.style.color='var(--accent)';
    el.textContent=`⚡ ${s.rpm} rpm → ~${hp.toFixed(0)} hp · ${tq.toFixed(0)} lb-ft`;
  }
  liveTick();
  if (window.BFApp && BFApp.timers) BFApp.timers.push(setInterval(liveTick, 1000));

  calc();
}
