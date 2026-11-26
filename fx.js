/* Combo Table shared FX: squeeze-peel, juice effects, rules sheet */
(function(){
const FX=window.FX={};
const css=`
.fxlayer{position:fixed;inset:0;pointer-events:none;z-index:120;overflow:hidden}
.conf{position:absolute;width:8px;height:12px;border-radius:2px;will-change:transform,opacity}
.shake{animation:fxshake .45s cubic-bezier(.36,.07,.19,.97) both}
@keyframes fxshake{10%,90%{transform:translate3d(-2px,0,0)}20%,80%{transform:translate3d(4px,0,0)}30%,50%,70%{transform:translate3d(-7px,2px,0)}40%,60%{transform:translate3d(7px,-2px,0)}}
.fxflash{position:fixed;inset:0;pointer-events:none;z-index:119;animation:fxfl .6s ease both}
@keyframes fxfl{0%{opacity:.55}100%{opacity:0}}
.bigtxt{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:121;font-family:Georgia,serif;font-style:italic;font-weight:900;font-size:44px;color:#ffd76a;text-shadow:0 3px 0 #6b4b1c,0 0 24px #ffb300;pointer-events:none;animation:fxbig 1.6s cubic-bezier(.2,1.4,.4,1) both;white-space:nowrap}
.bigtxt small{display:block;text-align:center;font-size:20px;font-style:normal;font-family:-apple-system,sans-serif;color:#fff;text-shadow:0 2px 6px #000}
.bigtxt.lose{color:#ff8a80;text-shadow:0 3px 0 #5a1d1d,0 0 20px #ff5252}
@keyframes fxbig{0%{transform:translate(-50%,-50%) scale(.2) rotate(-8deg);opacity:0}20%{transform:translate(-50%,-50%) scale(1.15) rotate(2deg);opacity:1}35%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{transform:translate(-50%,-70%) scale(1);opacity:0}}
/* squeeze peel */
.cd.sq{transform:none!important;transition:none!important}
.cd.sq .fc{transform:none!important;z-index:1}
.cd.sq .bc{z-index:2;clip-path:polygon(0 0,100% 0,100% var(--py,100%),var(--px,100%) 100%,0 100%);transition:none}
.cd.sq::after{content:"";position:absolute;inset:0;z-index:3;border-radius:inherit;pointer-events:none;background:linear-gradient(135deg,transparent calc(var(--fold,100%) - 6%),rgba(0,0,0,.35) var(--fold,100%),rgba(255,255,255,.55) calc(var(--fold,100%) + 1%),transparent calc(var(--fold,100%) + 6%))}
.cd.sqhint .bc{animation:sqwig 1.6s ease-in-out infinite}
@keyframes sqwig{0%,70%,100%{clip-path:polygon(0 0,100% 0,100% 100%,100% 100%,0 100%)}80%{clip-path:polygon(0 0,100% 0,100% 82%,82% 100%,0 100%)}}
.peeltip{position:absolute;left:50%;bottom:-20px;transform:translateX(-50%);font-size:11px;color:#9fd3ff;white-space:nowrap;pointer-events:none}
/* rules sheet */
.rules{position:fixed;inset:0;background:#000b;z-index:130;display:flex;align-items:flex-end;justify-content:center}
.rules .rin{background:#151a17;border-top:2px solid #b8892c;border-radius:20px 20px 0 0;width:100%;max-width:480px;max-height:90vh;overflow:auto;padding:16px 16px calc(20px + env(safe-area-inset-bottom));color:#eef;animation:up .3s ease both}
.rules h2{font-family:Georgia,serif;font-style:italic;color:#e9c46a;margin:0 0 6px;font-size:26px}
.rules h3{color:#e9c46a;margin:14px 0 4px;font-size:16px}
.rules p,.rules li{font-size:13.5px;line-height:1.45;color:#dfe9e3}
.rules ul{margin:4px 0;padding-left:18px}
.rules table{width:100%;border-collapse:collapse;font-size:13px;margin:4px 0}
.rules td{padding:4px 2px;border-bottom:1px solid #2b2418}.rules td:last-child{text-align:right;color:#e9c46a;font-weight:800}
.rules .x{position:sticky;top:0;float:right;background:#26302b;color:#fff;border:0;border-radius:10px;padding:6px 12px;font-size:14px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
let layer=null;const L=()=>{if(!layer){layer=document.createElement('div');layer.className='fxlayer';document.body.appendChild(layer)}return layer};
FX.confetti=(x,y,n=60)=>{const l=L(),cols=['#ffd76a','#e74c3c','#2ecc71','#3b82f6','#fff','#f39c12'];
 for(let i=0;i<n;i++){const c=document.createElement('div');c.className='conf';c.style.left=x+'px';c.style.top=y+'px';c.style.background=cols[i%cols.length];l.appendChild(c);
  const a=Math.random()*Math.PI*2,v=6+Math.random()*9,vx=Math.cos(a)*v,vy=Math.sin(a)*v-9,r=Math.random()*720;
  c.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${vx*22}px,${vy*14+260}px) rotate(${r}deg)`,opacity:0}],{duration:1300+Math.random()*700,easing:'cubic-bezier(.2,.6,.4,1)'}).onfinish=()=>c.remove()}};
FX.shake=(el=document.body)=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),500)};
FX.flash=(color='#ffd76a')=>{const f=document.createElement('div');f.className='fxflash';f.style.background=color;document.body.appendChild(f);setTimeout(()=>f.remove(),650)};
FX.big=(txt,sub,lose)=>{const d=document.createElement('div');d.className='bigtxt'+(lose?' lose':'');d.innerHTML=txt+(sub?`<small>${sub}</small>`:'');document.body.appendChild(d);setTimeout(()=>d.remove(),1650)};
FX.vibe=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
/* iPhone haptics (iOS 18+): toggling a hidden 'switch' checkbox fires the system haptic tick */
FX.isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
FX.tap1=()=>{try{const l=document.createElement('label');l.ariaHidden='true';l.style.display='none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');l.appendChild(i);document.head.appendChild(l);l.click();l.remove()}catch(e){}};
FX.haptic=(n=1,gap=70)=>{if(navigator.vibrate&&!FX.isIOS)return;for(let k=0;k<n;k++)setTimeout(FX.tap1,k*gap)};
/* sounds (use host's AudioContext helpers if available) */
FX.tick=(f)=>{try{const a=(window.ac&&window.ac())||null;if(!a||window._fxMute&&window._fxMute())return;const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.04,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.05);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.06)}catch(e){}};
FX.drum=(ms=900)=>{try{const a=(window.ac&&window.ac())||null;if(!a||window._fxMute&&window._fxMute())return;const n=Math.floor(ms/45);for(let i=0;i<n;i++){const t=a.currentTime+i*0.045,b=a.createBuffer(1,800,a.sampleRate),ch=b.getChannelData(0);for(let k=0;k<800;k++)ch[k]=(Math.random()*2-1)*(1-k/800);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type='lowpass';f.frequency.value=420;g.gain.value=.05+.25*(i/n);s.buffer=b;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}}catch(e){}};
FX.celebrate=(m,amt,anchor)=>{const r=(anchor||document.body).getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/3;
 if(m>=5){FX.big(m>=7?'MASSIVE!':'BIG WIN!',`+${m}× ${amt||''}`);FX.confetti(x,y,90);FX.shake();FX.flash('#ffd76a');FX.vibe([60,40,120]);FX.haptic(m>=10?9:6,65)}
 else if(m>=3){FX.big('NICE!',`+${m}×`);FX.confetti(x,y,50);FX.vibe(60);FX.haptic(2,90)}
 else if(m<=-5){FX.big('OUCH',`${m}×`,true);FX.flash('#ff5252');FX.shake();FX.vibe([30,30,30])}};
/* squeeze-to-peel a face-down card. slot = element containing .cd(.bc,.fc). onReveal called once. */
FX.squeeze=(slot,onReveal)=>{const cd=slot.querySelector('.cd');if(!cd||slot._sq)return;slot._sq=1;cd.classList.add('sqhint');
 let sy=null,sx=0,p=0,done=false,lastTick=0;const tip={remove(){}};
 const set=v=>{p=Math.max(0,Math.min(100,v));const q=100-p;cd.style.setProperty('--py',q+'%');cd.style.setProperty('--px',q+'%');cd.style.setProperty('--fold',(100-p*0.5)+'%');if(p-lastTick>8){lastTick=p;FX.tick(300+p*6);FX.vibe(5)}};
 const finish=()=>{if(done)return;done=true;tip.remove();cd.classList.remove('sqhint');
  const end=()=>{cd.classList.remove('sq');cd.style.transition='none';cd.classList.add('up');cd.classList.remove('tap');void cd.offsetWidth;cd.style.transition='';onReveal&&onReveal()};
  if(cd.classList.contains('sq')){const st0=p;const t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/180);set(st0+(130-st0)*k);if(k<1)requestAnimationFrame(step);else end()};requestAnimationFrame(step)}
  else{cd.classList.add('up');cd.classList.remove('tap');onReveal&&onReveal()}};
 slot.addEventListener('pointerdown',e=>{if(done)return;sy=e.clientY;sx=e.clientX;slot.setPointerCapture&&slot.setPointerCapture(e.pointerId);cd.classList.remove('sqhint');cd.classList.add('sq');set(0)});
 slot.addEventListener('pointermove',e=>{if(sy==null||done)return;const d=Math.max(sy-e.clientY,sx-e.clientX,(sy-e.clientY+sx-e.clientX)/1.4);set(d/1.1)});
 const up=()=>{if(sy==null||done)return;const moved=p;sy=null;if(moved<4){cd.classList.remove('sq');finish();return}if(moved>=55)finish();else{cd.classList.remove('sq');set(0);cd.classList.add('sqhint')}};
 slot.addEventListener('pointerup',up);slot.addEventListener('pointercancel',up);
 slot._reveal=finish;return finish};
/* rules sheet */
FX.rules=(round)=>{const d=document.createElement('div');d.className='rules';d.innerHTML=`<div class="rin"><button class="x">✕ Close</button><h2>How to play</h2>
<p>One game = 5 rounds vs the banker. Your cards <b>carry over</b> from round to round. Multipliers × your bet are paid by whoever wins the round (banker or player). Ties push.</p>
<h3 id="r1">1 · High Card</h3><p>One card each. Higher rank wins (2 low → A high). Same rank: suit decides ♦ &lt; ♣ &lt; ♥ &lt; ♠. Pays 1×.</p>
<h3 id="r2">2 · Thai Baccarat</h3><ul><li>You get a 2nd card. Points = last digit (A=1, 10/J/Q/K=0).</li><li><b>8 or 9 on two cards = Pok</b> — shows and settles immediately.</li><li>Under 4 must draw; 4–7 choose to draw a 3rd card or stand.</li><li>Banker decides last: may <b>OPEN</b> a player (settles now vs banker's 2 cards) — <b>no skipping</b>. Then draws/stands — everyone left settles vs banker's final hand.</li><li><b>Banker under 4:</b> no OPEN — banker must draw and shows down with <b>everyone</b>.</li></ul>
<table><tr><td>Win on points</td><td>1×</td></tr><tr><td>Pair / 2-card flush</td><td>2×</td></tr><tr><td>3-card flush</td><td>3×</td></tr><tr><td>Auto-win: Straight or 3 Picture</td><td>3×</td></tr><tr><td>Auto-win: Trips, Straight flush, 3 Pic straight</td><td>5×</td></tr><tr><td>Auto-win: 3 Picture flush</td><td>7×</td></tr></table>
<h3 id="r3">3 · Sikipi</h3><ul><li>Top up to 4 cards. Split into <b>Bottom</b> (stronger) and <b>Top</b> two-card hands.</li><li>Rank: Pair (AA high) &gt; Gong (2+8) &gt; points 9…0. Same points → higher kicker wins (A&gt;K&gt;…&gt;2).</li><li>Win BOTH hands to win — or win one and <b>tie</b> the other (e.g. both Bottoms A8, your Top 5 beats 4 → you win). Win one, lose one = push. Payout uses the winner's <b>TOP</b> hand (e.g. Bottom QQ / Top 9 pays 2×).</li></ul>
<table><tr><th colspan=2>Winner's Top hand</th></tr><tr><td>Points 0–7</td><td>1×</td></tr><tr><td>8 / 9</td><td>2×</td></tr><tr><td>Gong (2+8)</td><td>3×</td></tr><tr><td>Pair</td><td>5×</td></tr><tr><td>Two pairs (auto-win unless opponent has a pair — then play normally)</td><td>4×</td></tr><tr><td>4 Pictures (auto-win)</td><td>7×</td></tr></table><p class='small'><b>Two pairs</b> (e.g. K K 4 4) beat any hand without two pairs — paid 4×, or 5× if you'd have won anyway. Both sides with two pairs: compared hand by hand as normal.</p>
<h3 id="r4">4 · Niu Niu</h3><p class='small'>⚙️ <b>Manual mode</b> (host setting): you arrange your own cards and <b>your arrangement is paid</b> — a missed Niu or weaker 5 counts. Timeout = best arrangement. Specials (triple, straight, flush, bomb…) count automatically — <b>unless your arrangement pays more</b> (e.g. K K K 7 3: arrange K‑7‑3 + K‑K = Pair ×4 beats Triple ×3). Hands rank by payout.</p><ul><li>+1 card (5 total). 3 cards must add to a multiple of 10 (J/Q/K=10, 3↔6 swap allowed). Last 2 cards give your score.</li><li>No Niu loses to any Niu; both No Niu = push.</li></ul>
<table><tr><td>Niu 1–6</td><td>1×</td></tr><tr><td>Niu 7 / 8</td><td>2×</td></tr><tr><td>Niu 9 / Niu Niu</td><td>3×</td></tr><tr><td>Pair (after Niu)</td><td>4×</td></tr><tr><td>Triple</td><td>3×</td></tr><tr><td>Straight · 5 cards &lt;10</td><td>5×</td></tr><tr><td>Flush</td><td>6×</td></tr><tr><td>Full house · 5 Picture</td><td>7×</td></tr><tr><td>Quads</td><td>10×</td></tr><tr><td>Straight flush / Royal</td><td>15× / 20×</td></tr></table>
<h3 id="r5">5 · Combo Poker</h3><p>2 community cards. Best 5 of your 5 + 2. <b>Pairs: no kicker</b> — same pair = push. Need at least a pair to be paid.</p>
<table><tr><td>Pair</td><td>1×</td></tr><tr><td>Two pair</td><td>2×</td></tr><tr><td>Trips</td><td>3×</td></tr><tr><td>Straight or better</td><td>5×</td></tr></table>
<p style="margin-top:12px">🔒 Cards are shuffled with a cryptographic random generator. Play chips only.</p></div>`;
 document.body.appendChild(d);d.onclick=e=>{if(e.target===d||e.target.classList.contains('x'))d.remove()};
 if(round){const t=d.querySelector('#r'+round);if(t)setTimeout(()=>t.scrollIntoView({block:'start'}),50)}};
})();

FX.fit=()=>{};

/* ---- achievements (shared by online + Quick play) ---- */
FX.ACH=[['pok','🎴 Pok!','Pok 8/9 in Thai Baccarat'],['bac3','👑 Auto hand','Win ×3+ in Thai Baccarat'],['sk3','🀄 Sikipi ×3','Win ×3+ in Sikipi'],['sk5','💎 Sikipi pair','Win ×5+ in Sikipi'],
 ['niu3','🐂 Niu Niu','Win ×3+ in Niu Niu'],['niu5','🐃 Niu special','Win ×5+ in Niu Niu'],['cmb5','🃏 Straight+','Win ×5 in Combo Poker'],['fh','🏠 Full house+','Full house or better in Combo'],
 ['sweep','🧹 Clean sweep','Win all 5 rounds as a player'],['x10','💰 10× game','Win 10× your bet in one game'],['x20','🚀 20× game','Win 20× your bet in one game'],
 ['bank1','🎩 House wins','Profit as banker'],['bankx','🏦 Bank breaker','Banker profit ≥3× total bets'],['str3','🔥 Hot streak','3 winning games in a row'],['g10','🪑 Regular','Play 10 games'],['g50','🏛 Veteran','Play 50 games']];
FX.achName=k=>{const a=FX.ACH.find(x=>x[0]===k);return a?a[1]:k};
FX.achKeys=o=>{const k=[];const r=o.r||[0,0,0,0,0];
 if(o.pok)k.push('pok');if(r[1]>=3)k.push('bac3');if(r[2]>=3)k.push('sk3');if(r[2]>=5)k.push('sk5');if(r[3]>=3)k.push('niu3');if(r[3]>=5)k.push('niu5');if(r[4]>=5)k.push('cmb5');
 if(o.ck&&o.ck[0]>=6)k.push('fh');if(!o.isB&&r.every(v=>v>0))k.push('sweep');if(!o.isB&&o.net>=10*o.bet)k.push('x10');if(!o.isB&&o.net>=20*o.bet)k.push('x20');
 if(o.isB&&o.net>0)k.push('bank1');if(o.isB&&o.tot>0&&o.net>=3*o.tot)k.push('bankx');if(o.streak>=3)k.push('str3');if(o.games>=10)k.push('g10');if(o.games>=50)k.push('g50');return k};
FX.badges=(have)=>`<div class="ach">${FX.ACH.map(([k,n,d])=>`<span class="${have&&have[k]?'got':''}" title="${d}">${have&&have[k]?'':'🔒 '}${n}${have&&have[k]>1?' ×'+have[k]:''}</span>`).join('')}</div>`;
/* season titles from a {key:{name,net,games,bG,bNet,best,poks,bestStreak,ach}} map */
FX.titles=(S)=>{const L=Object.values(S||{}).filter(x=>x.games>0);if(!L.length)return [];const top=(f,ok=()=>true)=>{const c=L.filter(ok);if(!c.length)return null;return c.reduce((a,b)=>f(b)>f(a)?b:a)};
 const out=[];const add=(e,t,x,val)=>{if(x&&val(x)>0)out.push({e,t,name:x.name,v:val(x)})};
 add('🐋','Top earner',top(x=>x.net),x=>x.net);add('🧊','Ice Cold Banker',top(x=>x.bNet,x=>x.bG>0),x=>x.bNet);add('🎴','Pok Master',top(x=>x.poks),x=>x.poks);
 add('💥','Biggest hit',top(x=>x.best),x=>x.best);add('🔥','Longest streak',top(x=>x.bestStreak),x=>x.bestStreak);add('🏆','Badge hunter',top(x=>Object.keys(x.ach||{}).length),x=>Object.keys(x.ach||{}).length);return out};
FX.seasonHTML=(S,meName,fmt)=>{const L=Object.values(S||{}).filter(x=>x.games>0).sort((a,b)=>b.net-a.net);fmt=fmt||(n=>(n>0?'+':'')+n);
 if(!L.length)return '<div class="small" style="text-align:center;margin:14px 0">No games this season yet.</div>';
 const T=FX.titles(S);const me=L.find(x=>x.name.toLowerCase()===String(meName||'').toLowerCase());
 return `<div class="titles">${T.map(t=>`<div class="ttl"><b>${t.e} ${t.t}</b><span>${t.name}</span></div>`).join('')}</div>
 <table class="t"><tr><th>#</th><th>Player</th><th>Games</th><th>Net</th><th>🏅</th></tr>${L.map((x,i)=>`<tr class="${me===x?'mine':''}"><td>${i===0?'👑':i+1}</td><td>${x.name}</td><td>${x.games}</td><td class="${x.net>0?'pos':x.net<0?'neg':''}"><b>${fmt(x.net)}</b></td><td>${Object.keys(x.ach||{}).length}/${FX.ACH.length}</td></tr>`).join('')}</table>
 ${me?`<h3 style="margin:14px 0 4px">Your badges</h3>${FX.badges(me.ach)}`:''}`};

/* ---- clean results ---- */
FX.money=v=>{v=Math.round(v||0);return (v>0?'+':v<0?'−':'')+'$'+Math.abs(v).toLocaleString()};
FX.pill=(amt,mult)=>amt>0?`<span class="rp w">${FX.money(amt)}${mult&&Math.abs(mult)>1?`<small>×${Math.abs(mult)}</small>`:''}</span>`:amt<0?`<span class="rp l">${FX.money(amt)}${mult&&Math.abs(mult)>1?`<small>×${Math.abs(mult)}</small>`:''}</span>`:'<span class="rp p">Push</span>';
/* rounds:[{n,detail,amt,mult}] */
FX.roundsHTML=(title,rounds,net)=>`<div class="rlist"><div class="rhead">${title}</div>${rounds.map(r=>`<div class="rrow"><div class="rl"><b>${r.n}</b>${r.detail?`<div class="rd">${r.detail}</div>`:''}</div>${FX.pill(r.amt,r.mult)}</div>`).join('')}<div class="rrow rtot"><div class="rl"><b>Total</b></div>${FX.pill(net)}</div></div>`;
/* people:[{name,role,bet,net,rs:[mult...],me}] */
FX.peopleHTML=people=>`<div class="plist">${people.map(p=>`<div class="prow ${p.me?'mine':''}"><div class="pn">${p.name}<div class="rd">${p.role}</div></div><div class="pdots">${(p.rs||[]).map(x=>`<i class="${x>0?'w':x<0?'l':'p'}"></i>`).join('')}</div>${FX.pill(p.net)}</div>`).join('')}</div>`;
(function(){const s=document.createElement('style');s.textContent=`
.rlist,.plist{margin:10px 0 4px;text-align:left}
.rhead{font-size:12px;color:#a89a7a;margin:0 2px 4px;text-transform:uppercase;letter-spacing:.6px}
.rrow,.prow{display:flex;align-items:center;gap:10px;padding:9px 4px;border-top:1px solid #ffffff14}
.rl,.pn{flex:1;min-width:0}.rl b{font-size:14.5px}.rd{font-size:11.5px;color:#9fb0a8;margin-top:2px;line-height:1.3;overflow:hidden;text-overflow:ellipsis}
.rtot{border-top:2px solid #ffffff30}.rtot b{font-size:15.5px}
.rp{font-weight:900;font-size:15px;padding:4px 10px;border-radius:10px;white-space:nowrap;min-width:78px;text-align:center}
.rp small{font-size:10.5px;font-weight:700;opacity:.8;margin-left:4px}
.rp.w{background:#16402a;color:#7ee2a8;border:1px solid #2b8a5a}.rp.l{background:#3d1717;color:#ff9a90;border:1px solid #8a2f2f}.rp.p{background:#232b27;color:#a9b8b0;border:1px solid #33403a;font-weight:700}
.prow.mine .pn{color:#7fd3ff;font-weight:800}.pn{font-size:14px}
.pdots{display:flex;gap:3px}.pdots i{width:9px;height:9px;border-radius:50%;display:block}.pdots i.w{background:#3ccf7a}.pdots i.l{background:#e05a4f}.pdots i.p{background:#55625c}
.float .fm{font-size:.72em;opacity:.85;margin-left:3px}`;document.head.appendChild(s)})();
FX.glance=amts=>`<div class="glance">${['HC','BAC','SKP','NIU','CMB'].map((n,i)=>{const a=amts[i]||0;return `<span class="${a>0?'w':a<0?'l':'p'}"><b>${n}</b>${a?FX.money(a):'Push'}</span>`}).join('')}</div>`;
FX.details=(inner,label)=>`<details class="rdet"><summary>${label||'Round details'}</summary>${inner}</details>`;
(function(){const s=document.createElement('style');s.textContent=`
.glance{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin:8px 0 4px}
.glance span{border-radius:9px;padding:5px 2px;text-align:center;font-size:11.5px;font-weight:800;line-height:1.25}
.glance span b{display:block;font-size:9.5px;opacity:.75;letter-spacing:.4px}
.glance .w{background:#16402a;color:#7ee2a8}.glance .l{background:#3d1717;color:#ff9a90}.glance .p{background:#232b27;color:#a9b8b0}
.rdet{margin:8px 0 2px;border:1px solid #ffffff1a;border-radius:12px;padding:0 10px}
.rdet summary{list-style:none;cursor:pointer;padding:11px 2px;font-weight:700;color:#cfdcd5;font-size:14px;display:flex;justify-content:space-between}
.rdet summary::-webkit-details-marker{display:none}.rdet summary::after{content:'▾';opacity:.7}.rdet[open] summary::after{content:'▴'}
.sfoot{position:sticky;bottom:calc(-18px - env(safe-area-inset-bottom));margin:12px -14px calc(-18px - env(safe-area-inset-bottom));padding:14px 14px calc(14px + env(safe-area-inset-bottom));background:linear-gradient(#151a1700,#151a17 22%);z-index:2}
.sfoot .play{width:100%;font-size:20px;padding:17px 16px;border-radius:16px}
.sfoot .sec{display:flex;gap:8px;margin-top:8px}.sfoot .sec button{flex:1;padding:10px 6px;font-size:13.5px}`;document.head.appendChild(s)})();
